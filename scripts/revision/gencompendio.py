"""Genera el compendio de un paquete de revisión clínica: los artefactos de su README en un solo documento.

Uso, desde la raíz del repositorio:

    python3 -I scripts/revision/gencompendio.py . docs/review/jua-16-v2/README.md docs/review/jua-16-v2/ARTEFACTOS_EN_REVISION.md

Lee la tabla de artefactos del README (# | Artefacto | Versión | Archivo | SHA-256), en su orden, y comprueba el
SHA-256 de cada archivo antes de copiar nada; termina con error si alguno no coincide. Lee también las preguntas
del formulario de la misma carpeta (FORMULARIO_REVISION.md, sección 4: ID | Artefacto | Pregunta | Respuesta).

Es una edición para revisar. Cada artefacto se presenta en este orden:

1. ficha: título y versión, estado, público y tono;
2. qué debe valorar la persona revisora: la sección del documento, si la tiene, y las preguntas del formulario
   que se refieren a ese artefacto;
3. decisiones pendientes de producto y decisiones que se piden confirmar en la revisión;
4. el texto que se muestra (secciones «Texto…» y mensajes de derivación);
5. el resto del documento, con las decisiones cerradas.

Omite las secciones de cambios e historial y la línea «Parte de», que cuentan cómo se llegó a cada texto.
Baja los encabezados, pone anclas, convierte las referencias numeradas en una lista visible y reescribe los
enlaces relativos para que funcionen desde la carpeta del compendio. Añade como anexo el índice de las tarjetas.
"""
import datetime, hashlib, os, re, sys

ROOT, README, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
ED = "docs/education"
OUTDIR = os.path.dirname(OUT)
readme = open(os.path.join(ROOT, README), encoding="utf-8").read()

OMIT = re.compile(r'^(\d+\. )?(Cambios|Historial)\b')
TEXT = re.compile(r'^(\d+\. )?(Texto|Mensajes? de derivación)\b')
VALORAR = re.compile(r'^(\d+\. )?Qué debe valorar')
DECIS = re.compile(r'^(\d+\. )?Decisiones\b')
PUBLICO = re.compile(r'^(\d+\. )?Público\b')
# Una decisión se pide confirmar si su texto la remite a la revisión clínica
CONFIRMAR = re.compile(r'a confirmar en la revisión|persona revisora|se pide (igualmente )?(confirmación|valoración)|(validar|valorar) en la revisión|revisión clínica (puede valorar|debe validar)|revisora valora|valora si|entra en la revisión clínica|se pregunta', re.I)
PENDIENTE = re.compile(r'\*\*Pendiente')

ARTS = []
for aid, desc, ver, fname, h in re.findall(r'^\| (A\d+) \| ([^|]+) \| ([\d.]+) \| \[`([^`]+)`\]\([^)]+\) \| `([0-9a-f]{64})` \|$', readme, re.M):
    real = hashlib.sha256(open(os.path.join(ROOT, ED, fname), "rb").read()).hexdigest()
    if real != h:
        sys.exit("SHA-256 distinto: " + fname)
    ARTS.append({"id": aid, "desc": desc.strip(), "ver": ver, "file": fname, "hash": h})
if not ARTS:
    sys.exit("El README no tiene tabla de artefactos")
check = re.search(r'```sh\n(shasum[^\n]+)\n```', readme)

# Preguntas del formulario: ID, a qué artefactos se refiere y texto
FORM = os.path.join(ROOT, OUTDIR, "FORMULARIO_REVISION.md")
QUESTIONS = []
if os.path.exists(FORM):
    for line in open(FORM, encoding="utf-8").read().split("\n"):
        m = re.match(r'^\| (PR-\d+) \| ([^|]+) \| ([^|]+) \|', line)
        if m:
            QUESTIONS.append((m.group(1), m.group(2).strip(), m.group(3).strip()))
def covers(spec, aid):
    """«A4 a A7», «A5 y A9», «A8» o «Todos»: ¿incluye el artefacto?"""
    n = int(aid[1:])
    for a, b in re.findall(r'A(\d+)(?: a A(\d+))?', spec):
        if int(a) <= n <= int(b or a):
            return True
    return False

def fix_links(text):
    """Reescribe los enlaces relativos de docs/education para que funcionen desde la carpeta del compendio."""
    def rel(m):
        target = m.group(2)
        if re.match(r'(https?:|mailto:|#)', target):
            return m.group(0)
        path, _, frag = target.partition("#")
        new = os.path.relpath(os.path.normpath(os.path.join(ED, path)), OUTDIR)
        if path.endswith("/") and not new.endswith("/"):
            new += "/"
        return "%s(%s%s)" % (m.group(1), new, "#" + frag if frag else "")
    return re.sub(r'(\]\s?)\(([^)\s]+)\)', rel, text)

def parse(text):
    """Título, líneas de cabecera y secciones «## » del documento (título, cuerpo), sin las omitidas."""
    lines = text.split("\n")
    title = re.sub(r'^#\s+', "", lines[0]).strip()
    head, secs, cur, fence = [], [], None, False
    for l in lines[1:]:
        if l.startswith("```"):
            fence = not fence
        if not fence and l.startswith("## "):
            cur = [l[3:].strip(), []]
            secs.append(cur)
            continue
        if cur is None:
            head.append(l)
        else:
            cur[1].append(l)
    secs = [(t, b) for t, b in secs if not OMIT.match(t)]
    return title, head, secs

def demote(body, levels):
    """Baja los encabezados y convierte las referencias «[n]: url "título"» en una lista visible."""
    out, fence = [], False
    for l in body:
        if l.startswith("```"):
            fence = not fence
        if not fence and re.match(r'^#{1,4} ', l):
            l = "#" * levels + l
        m = re.match(r'^\[(\d+)\]: (\S+) "(.*)"$', l)
        if m and not fence:
            l = "%s. %s. <%s>" % (m.group(1), m.group(3).rstrip("."), m.group(2))
        out.append(l)
    return "\n".join(out).strip("\n")

def split_decisions(body):
    """Separa la tabla de decisiones en pendientes, a confirmar y cerradas; conserva el resto del texto."""
    header, pend, conf, closed, other = None, [], [], [], []
    for l in body:
        if re.match(r'^\| ID \|', l):
            header = [l]
            continue
        if header and len(header) == 1 and re.match(r'^\|[-| ]+\|$', l):
            header.append(l)
            continue
        if re.match(r'^\| D-\d+', l):
            (pend if PENDIENTE.search(l) else conf if CONFIRMAR.search(l) and "**Cerrada" not in l else closed).append(l)
            continue
        other.append(l)
    return header or ["| ID | Decisión | Estado |", "|---|---|---|"], pend, conf, closed, other

def header_field(head, name):
    for l in head:
        m = re.match(r'^\*\*%s:\*\* (.*)$' % name, l)
        if m:
            return m.group(1).strip()
    return None

def publico(head, secs, fname):
    v = header_field(head, "Público y tono")
    if v:
        return v
    for t, b in secs:
        if PUBLICO.match(t):
            for l in b:
                m = re.match(r'^\*\*Quién lee:\*\* (.*)$', l)
                if m:
                    return m.group(1).strip()
    if fname.startswith("home-cards-"):
        return "la pareja que acompaña, en segunda persona, con alfabetización menstrual y sin paternalismo (índice de tarjetas)."
    return "la persona que acompaña, en segunda persona; mismas reglas de tono que «La menstruación» (A8)."

parts, index = [], []
for a in ARTS:
    title, head, secs = parse(open(os.path.join(ROOT, ED, a["file"]), encoding="utf-8").read())
    x = a["id"].lower()
    blocks, toc = [], []
    def add(anchor, heading, text):
        toc.append((anchor, heading))
        blocks.extend(['<a id="%s-%s"></a>' % (x, anchor), "", "### " + heading, "", text, ""])
    estado = header_field(head, "Estado") or "—"
    add("ficha", "Ficha", "\n".join([
        "- **Título:** %s · versión %s" % (re.sub(r' v[\d.]+$', "", title), a["ver"]),
        "- **Estado:** " + estado,
        "- **Público y tono:** " + publico(head, secs, a["file"])]))
    val = [b for t, b in secs if VALORAR.match(t)]
    qs = [q for q in QUESTIONS if q[1] != "Todos" and covers(q[1], a["id"])]
    vtext = demote(val[0], 2) if val else ""
    if qs:
        vtext += ("\n\n" if vtext else "") + "**Preguntas del formulario** (sección 4), para responder allí:\n\n" + "\n".join("- **%s** (%s). %s" % q for q in qs)
    add("valorar", "Qué debe valorar la persona revisora", vtext or "Sin preguntas propias: valen las generales del formulario.")
    dsec = [b for t, b in secs if DECIS.match(t)]
    hdr, pend, conf, closed, dother = split_decisions(dsec[0]) if dsec else (None, [], [], [], [])
    if pend:
        add("pendientes", "Decisiones pendientes de producto", "\n".join(hdr + pend))
    add("confirmar", "Decisiones que se te piden confirmar", "\n".join(hdr + conf) if conf else "Ninguna.")
    texts = [(t, b) for t, b in secs if TEXT.match(t)]
    add("texto", "Texto que se muestra", "\n\n".join("#### %s\n\n%s" % (t, demote(b, 3)) for t, b in texts))
    rest = []
    for t, b in secs:
        if TEXT.match(t) or VALORAR.match(t):
            continue
        if DECIS.match(t):
            body = "\n".join(dother).strip("\n")
            if closed:
                body = (body + "\n\n" if body else "") + "\n".join(hdr + closed)
            if body.strip():
                rest.append("#### %s (cerradas)\n\n%s" % (t, body))
            continue
        rest.append("#### %s\n\n%s" % (t, demote(b, 3)))
    if rest:
        add("detalle", "Más detalle: reglas, trazabilidad, exclusiones y referencias", "\n\n".join(rest))
    index.append("- [%s · %s](#%s) — v%s" % (a["id"], a["desc"], x, a["ver"]))
    index += ["  - [%s](#%s-%s)" % (h, x, k) for k, h in toc]
    parts.append("\n".join(["---", "", '<a id="%s"></a>' % x, "", "## %s · %s" % (a["id"], a["desc"]), "",
        "*Origen: `%s/%s` · versión %s · SHA-256 `%s`*" % (ED, a["file"], a["ver"], a["hash"]), "",
        fix_links("\n".join(blocks).strip("\n")), ""]))

title, head, secs = parse(open(os.path.join(ROOT, ED, "home-cards-index.md"), encoding="utf-8").read())
index.append("- [Anexo · Índice de tarjetas: qué conjunto se muestra cada día y reglas comunes](#anexo)")
parts.append("\n".join(["---", "", '<a id="anexo"></a>', "", "## Anexo · Índice de tarjetas: qué conjunto se muestra cada día y reglas comunes", "",
    "*Origen: `%s/home-cards-index.md` · reglas comunes de las tarjetas (A4 a A7); no es un artefacto revisado por separado*" % ED, "",
    fix_links("\n\n".join("### %s\n\n%s" % (t, demote(b, 2)) for t, b in secs)), ""]))

general = [q for q in QUESTIONS if q[1] == "Todos"]
ids = "%s a %s" % (ARTS[0]["id"], ARTS[-1]["id"])
head = [
    "# Consona — Artefactos sometidos a la revisión clínica de JUA-16 (paquete v2)", "",
    "**Para qué sirve:** reunir en un solo documento, para leerlo de principio a fin, los artefactos %s del paquete v2 de revisión clínica de JUA-16, en el orden en que se encuentran en la app, y el índice de reglas de las tarjetas." % ids,
    "**Qué es:** una copia generada con `scripts/revision/gencompendio.py`. Los documentos de origen, en `docs/education/`, son la fuente de verdad, y su SHA-256 se comprobó al generar esta copia. Si hay diferencias, mandan los documentos de origen. Cualquier cambio se hace allí y este documento se vuelve a generar.",
    "**Generado:** %s." % datetime.date.today().strftime("%d-%m-%Y"),
    "**Cómo responder:** con el [formulario de revisión](./FORMULARIO_REVISION.md). Explicación del paquete en el [README](./README.md). Para ver dónde va cada texto en la app, abre la [maqueta](./MAQUETA.html).", "",
    "> **Cómo leer.** Cada artefacto empieza por una ficha; después, lo que debe valorar la persona revisora, con las preguntas del formulario que le tocan; las decisiones que se le piden confirmar; y el texto que verá la persona usuaria. Al final, el resto del documento: reglas, trazabilidad, exclusiones, decisiones cerradas y referencias. Se omiten las secciones de cambios e historial, que cuentan cómo se llegó a cada texto; los documentos completos están en el repositorio.", "",
    "> **Estado de las decisiones.** *A confirmar en la revisión:* el equipo de producto la ha tomado y el texto ya la aplica, pero depende de un criterio sanitario, así que puedes confirmarla o pedir que cambie. *Cerrada:* no depende de la revisión clínica (es de producto, de datos o técnica), aunque puedes comentarla. *Pendiente de producto:* aún no está decidida y no forma parte de esta revisión. Los documentos anteriores al 07-12-2026 dicen «Resuelta» o «Aceptada»; aquí se clasifican según remitan o no a la revisión clínica.", "",
    "> Las referencias numeradas [1], [2]… remiten a la lista del final de **cada** artefacto. Los identificadores de bloque (BIE-02, SPM-03…) no se muestran en la app.", ""]
if general:
    head += ["## Preguntas generales", "", "Valen para todos los artefactos. Se responden en la sección 4 del formulario.", ""] + ["- **%s.** %s" % (q[0], q[2]) for q in general] + [""]
head += ["## Índice", ""] + index + ["", "## Integridad", "", "| # | Archivo | Versión | SHA-256 |", "|---|---|---|---|"] + [
    "| %s | `%s/%s` | %s | `%s` |" % (a["id"], ED, a["file"], a["ver"], a["hash"]) for a in ARTS]
if check:
    head += ["", "Comprobación, desde la raíz del repositorio:", "", "```sh", check.group(1), "```"]
open(OUT, "w", encoding="utf-8").write("\n".join(head) + "\n\n" + "\n".join(parts))
print("ok", OUT, os.path.getsize(OUT), "bytes,", len(ARTS), "artefactos,", len(QUESTIONS), "preguntas")
