"""Genera el compendio de un paquete de revisión clínica: los artefactos de su README en un solo documento.

Uso, desde la raíz del repositorio:

    python3 -I scripts/revision/gencompendio.py . docs/review/jua-16-v2/README.md docs/review/jua-16-v2/ARTEFACTOS_EN_REVISION.md

Lee la tabla de artefactos del README (# | Artefacto | Versión | Archivo | SHA-256), comprueba el SHA-256 de cada
archivo antes de copiar nada y termina con error si alguno no coincide. Añade como anexo el índice de las tarjetas.
En cada artefacto: baja un nivel los encabezados, pone anclas, convierte las referencias numeradas en una lista
visible y reescribe los enlaces relativos para que funcionen desde la carpeta del compendio.

Es una edición para revisar: omite las secciones de cambios e historial («Cambios», «Cambios respecto al
prototipo», «Historial») y la línea «Parte de» de la cabecera. Cuentan cómo se llegó a cada texto, no qué dice,
y los motivos que importan están también en la trazabilidad, las reglas y las decisiones. Los documentos de
origen siguen completos; se conserva la numeración de las secciones, así que salta donde falta una.
"""
import datetime, hashlib, os, re, sys

ROOT, README, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
OMIT = re.compile(r'^## (\d+\. )?(Cambios|Historial)\b')  # secciones que no van al compendio
OMIT_LINE = re.compile(r'^\*\*Parte de:\*\*')
ED = "docs/education"
OUTDIR = os.path.dirname(OUT)
readme = open(os.path.join(ROOT, README), encoding="utf-8").read()

ARTS = []
for aid, desc, ver, fname, h in re.findall(r'^\| (A\d+) \| ([^|]+) \| ([\d.]+) \| \[`([^`]+)`\]\([^)]+\) \| `([0-9a-f]{64})` \|$', readme, re.M):
    real = hashlib.sha256(open(os.path.join(ROOT, ED, fname), "rb").read()).hexdigest()
    if real != h:
        sys.exit("SHA-256 distinto: " + fname)
    ARTS.append({"id": aid, "desc": desc.strip(), "ver": ver, "file": fname, "hash": h})
if not ARTS:
    sys.exit("El README no tiene tabla de artefactos")
check = re.search(r'```sh\n(shasum[^\n]+)\n```', readme)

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

def body(aid, text):
    """Contenido del documento sin su título: encabezados un nivel más abajo, con anclas, y referencias visibles."""
    lines = text.split("\n")
    title = re.sub(r'^#\s+', "", lines[0]).strip()
    out, secs, n = [], [], 0
    fence = skip = False
    for l in lines[1:]:
        if l.startswith("```"):
            fence = not fence
        if not fence and l.startswith("## "):
            skip = bool(OMIT.match(l))
        if skip or (not fence and OMIT_LINE.match(l)):
            continue
        if not fence and re.match(r'^#{1,5} ', l):
            if l.startswith("## "):
                n += 1
                secs.append((n, l[3:].strip()))
                out += ['<a id="%s-%d"></a>' % (aid.lower(), n), ""]
            l = "#" + l
        m = re.match(r'^\[(\d+)\]: (\S+) "(.*)"$', l)
        if m and not fence:
            l = "%s. %s. <%s>" % (m.group(1), m.group(3).rstrip("."), m.group(2))
        out.append(l)
    return title, fix_links("\n".join(out).strip("\n")), secs

parts, index = [], []
for a in ARTS:
    title, text, secs = body(a["id"], open(os.path.join(ROOT, ED, a["file"]), encoding="utf-8").read())
    anchor = a["id"].lower()
    index.append("- [%s · %s](#%s) — v%s" % (a["id"], a["desc"], anchor, a["ver"]))
    index += ["  - [%s](#%s-%d)" % (s, anchor, k) for k, s in secs]
    parts.append("\n".join([
        "---", "", '<a id="%s"></a>' % anchor, "", "## %s · %s" % (a["id"], a["desc"]), "",
        "*Origen: `%s/%s` · versión %s · SHA-256 `%s`*" % (ED, a["file"], a["ver"], a["hash"]), "",
        "**Título del documento de origen:** " + title, "", text, ""]))

title, text, secs = body("anexo", open(os.path.join(ROOT, ED, "home-cards-index.md"), encoding="utf-8").read())
index.append("- [Anexo · Índice de tarjetas: qué conjunto se muestra cada día y reglas comunes](#anexo)")
index += ["  - [%s](#anexo-%d)" % (s, k) for k, s in secs]
parts.append("\n".join([
    "---", "", '<a id="anexo"></a>', "", "## Anexo · Índice de tarjetas: qué conjunto se muestra cada día y reglas comunes", "",
    "*Origen: `%s/home-cards-index.md` · reglas comunes de las tarjetas (A2 a A5); no es un artefacto revisado por separado*" % ED, "",
    "**Título del documento de origen:** " + title, "", text, ""]))

ids = "%s a %s" % (ARTS[0]["id"], ARTS[-1]["id"])
head = [
    "# Consona — Artefactos sometidos a la revisión clínica de JUA-16 (paquete v2)", "",
    "**Para qué sirve:** reunir en un solo documento, para leerlo de principio a fin, los artefactos %s del paquete v2 de revisión clínica de JUA-16 y el índice de reglas de las tarjetas." % ids,
    "**Qué es:** una copia generada con `scripts/revision/gencompendio.py`. Los documentos de origen, en `docs/education/`, son la fuente de verdad, y su SHA-256 se comprobó al generar esta copia. Si hay diferencias, mandan los documentos de origen. Cualquier cambio se hace allí y este documento se vuelve a generar.",
    "**Edición para revisar:** se omiten las secciones de cambios e historial de cada documento, que cuentan cómo se llegó a cada texto. Los motivos que importan para revisarlo están en las reglas, la trazabilidad y las decisiones. Los documentos completos están en el repositorio. Las secciones conservan su número, así que la numeración salta donde falta una.",
    "**Generado:** %s." % datetime.date.today().strftime("%d-%m-%Y"),
    "**Cómo responder:** con el [formulario de revisión](./FORMULARIO_REVISION.md). Explicación del paquete en el [README](./README.md). Para ver dónde va cada texto en la app, abre la [maqueta](./MAQUETA.html).", "",
    "> **Cómo leer.** En cada artefacto, el texto que verá la persona usuaria está en la sección «Texto de la pantalla», «Texto de las tarjetas» o «Texto», y en los mensajes de derivación. El resto (reglas, trazabilidad, exclusiones, decisiones e historial) explica de dónde sale cada frase. Las referencias numeradas [1], [2]… remiten a la lista del final de **cada** artefacto, no a una lista común. Los identificadores de bloque (SPM-03, LUT-04…) no se muestran en la app.", "",
    "## Índice", ""] + index + [
    "", "## Integridad", "", "| # | Archivo | Versión | SHA-256 |", "|---|---|---|---|"] + [
    "| %s | `%s/%s` | %s | `%s` |" % (a["id"], ED, a["file"], a["ver"], a["hash"]) for a in ARTS]
if check:
    head += ["", "Comprobación, desde la raíz del repositorio:", "", "```sh", check.group(1), "```"]
open(OUT, "w", encoding="utf-8").write("\n".join(head) + "\n\n" + "\n".join(parts))
print("ok", OUT, os.path.getsize(OUT), "bytes,", len(ARTS), "artefactos")
