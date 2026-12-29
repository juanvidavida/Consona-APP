// Generado por scripts/contenido/generar.mjs a partir de docs/education/. No editar a mano:
// cambiar el documento, su versión en el generador y volver a ejecutarlo.

/** Documento y versión de los que sale cada parte. */
export const DOCUMENTOS = {
  "bienvenida": "bienvenida-v0.1.3.md",
  "comoFunciona": "rueda-ciclo-v0.1.3.md",
  "antes": "spm-tdpm-v0.8.4.md",
  "menstruacion": "menstruacion-v0.3.4.md",
  "folicular": "folicular-v0.3.3.md",
  "ovulatoria": "ovulatoria-v0.2.4.md",
  "lutea": "lutea-v0.4.4.md",
  "tarjetasMenstruacion": "home-cards-menstruation-v0.7.0.md",
  "tarjetasFolicular": "home-cards-follicular-v0.7.0.md",
  "tarjetasOvulatoria": "home-cards-ovulatory-v0.7.0.md",
  "tarjetasLutea": "home-cards-luteal-v0.6.0.md"
}

/** Bienvenida de él (BIE-01 a BIE-05) y el bloque de la app de ella (BIE-06). */
export const BIENVENIDA = {
  "pasos": [
    {
      "id": "BIE-01",
      "titulo": "Qué es Consona",
      "piezas": [
        {
          "p": "Consona te ayuda a entender el ciclo menstrual de tu pareja para acompañarla mejor, preguntando en lugar de suponer."
        },
        {
          "t": "Qué hace"
        },
        {
          "ul": [
            "Explica qué pasa en el cuerpo en cada fase del ciclo.",
            "Estima en qué fase del ciclo está, a partir de las fechas de sus reglas. El cálculo se hace en el móvil de ella, y tú solo ves lo que decide compartir. Es una estimación: puede no corresponder a la fase real.",
            "Te da ideas para conversar y para hacer tu parte."
          ]
        },
        {
          "t": "Qué no hace"
        },
        {
          "ul": [
            "No diagnostica.",
            "No es un método anticonceptivo.",
            "No te dice cómo se siente ella, qué le pasa ni qué quiere."
          ]
        }
      ]
    },
    {
      "id": "BIE-02",
      "titulo": "Antes de empezar",
      "piezas": [
        {
          "ul": [
            "La fase describe lo que pasa en general en el cuerpo, no lo que le pasa a tu pareja. No te dice qué siente ni qué necesita.",
            "El ánimo y los síntomas varían de una mujer a otra y de un ciclo a otro: no se pueden deducir de una fecha.",
            "Atribuir un enfado o un mal día al ciclo es un estereotipo muy extendido, y resta valor a lo que ella siente.",
            "Ella es quien mejor sabe cómo vive su ciclo. Lo que te cuente vale más que cualquier fecha.",
            "En «Comprender» y en «Antes de la regla» encontrarás cuándo conviene buscar ayuda profesional o urgente."
          ]
        }
      ],
      "enlace": "Leer «Antes de la regla»"
    },
    {
      "id": "BIE-03",
      "titulo": "Cómo calcula Consona",
      "piezas": [
        {
          "ul": [
            "El cálculo se hace en el móvil de ella, a partir de las fechas de inicio de sus reglas. A tu móvil solo llega lo que ella decide compartir.",
            "El día del ciclo se cuenta desde el inicio de la última regla registrada. La fase es una estimación a partir de esas fechas.",
            "Muestra intervalos, nunca un día exacto: los ciclos cambian de una mujer a otra y de un mes a otro.",
            "La estimación se recalcula cuando ella registra una regla nueva, así que puede cambiar.",
            "Si pasa la fecha prevista sin una fecha nueva, Consona deja de estimar hasta que haya una.",
            "Algunos anticonceptivos hormonales impiden la ovulación. Con ellos, el sangrado no es una menstruación y las fases que muestra Consona no corresponden a lo que pasa en su cuerpo.",
            "No sirve para evitar ni para buscar un embarazo."
          ]
        }
      ]
    },
    {
      "id": "BIE-04",
      "titulo": "Una conversación para empezar",
      "piezas": [
        {
          "p": "Si los dos queréis, podéis hablar antes de empezar. No hace falta hablarlo todo de una vez, y ella decide qué te cuenta y cuándo; también puede preferir no hablar de ello. Algunas preguntas que pueden servir:"
        },
        {
          "ul": [
            "«¿Hay algo de tu ciclo que te gustaría que yo supiera?»",
            "«¿Hay días en que te viene bien que cambiemos algo, o prefieres que todo siga igual?»",
            "«Si algún día lo pasas mal, ¿cómo te gustaría que te lo preguntara?»",
            "«¿Hay algo que preferirías que no diera por hecho?»"
          ]
        },
        {
          "p": "Consona no guarda lo que habléis. Lo que ella te cuente lo recuerdas tú, y puede cambiar con el tiempo."
        }
      ]
    }
  ],
  "confirmacion": {
    "casillas": [
      "Tengo 18 años o más.",
      "He leído cómo calcula Consona y lo que la fase no me dice."
    ],
    "nota": "Esto no sustituye el consentimiento de tu pareja: ella decide desde su propia app qué compartir."
  },
  "paraElla": {
    "titulo": "Lo que lee tu pareja",
    "piezas": [
      {
        "p": "Antes de empezar, Consona le explica a tu pareja que la fase no dice cómo te sientes ni qué necesitas, que el ánimo no se deduce de una fecha, que atribuir un mal día al ciclo es un estereotipo y que lo que tú cuentes vale más que cualquier fecha. También le propone hablar contigo sobre cómo vives tu ciclo, si los dos queréis."
      }
    ],
    "enlace": "Ver todo lo que lee tu pareja"
  }
}

/** «Cómo funciona» (RUE-04 a RUE-09). */
export const COMO_FUNCIONA = [
  {
    "id": "RUE-04",
    "tipo": "texto",
    "titulo": "De dónde salen los datos",
    "piezas": [
      {
        "p": "El cálculo se hace en el móvil de tu pareja, con las fechas de inicio de sus reglas y, si lo ha indicado, cuánto le suelen durar el ciclo y la regla. A tu móvil solo llega lo que ella decide compartir. Tú no puedes introducir ni confirmar fechas por ella."
      }
    ]
  },
  {
    "id": "RUE-05",
    "tipo": "texto",
    "titulo": "Qué es una estimación",
    "piezas": [
      {
        "p": "Con esas fechas, Consona estima un posible momento del ciclo y cuándo es probable la próxima regla. Lo muestra como un intervalo, porque la duración del ciclo cambia de una mujer a otra y de un ciclo a otro. Cuando ella registra una regla nueva, la estimación se recalcula y puede cambiar."
      }
    ]
  },
  {
    "id": "RUE-06",
    "tipo": "texto",
    "titulo": "La rueda del ciclo",
    "piezas": [
      {
        "p": "La rueda reparte el ciclo en cuatro partes para que sea fácil de leer. Es una simplificación: la menstruación forma parte de la fase folicular y la ovulación es un momento, no una fase. El tamaño de cada parte es una estimación. Si ella no ha indicado cuánto le duran el ciclo y la regla, Consona usa duraciones de referencia, que no describen su caso. Las cifras con las que se dibuja (29 días de ciclo, 5 de regla, 12 de fase lútea) son un ejemplo general. Los límites entre las partes no son los de tu pareja."
      }
    ]
  },
  {
    "id": "RUE-07",
    "tipo": "texto",
    "titulo": "La ventana ovulatoria estimada",
    "piezas": [
      {
        "p": "La ventana ovulatoria es un cálculo hacia atrás desde la próxima regla prevista. No detecta la ovulación, no sabe si la ha habido y no sirve para evitar ni para buscar un embarazo. Tampoco es una fase ni la ventana fértil."
      }
    ]
  },
  {
    "id": "RUE-08",
    "tipo": "texto",
    "titulo": "Lo que no te dice",
    "piezas": [
      {
        "p": "La fase no te dice cómo está tu pareja, qué siente ni qué necesita. Para eso, pregúntale."
      }
    ]
  },
  {
    "id": "RUE-09",
    "tipo": "texto",
    "titulo": "Sin una fecha reciente",
    "piezas": [
      {
        "p": "Si pasan la fecha prevista y su margen sin una fecha nueva, Consona deja de estimar: no muestra la rueda, la fase ni la cuenta atrás hasta que haya una fecha nueva. Con cada ciclo sin fecha, la variación se acumula y ya no permite saber en qué fase está."
      }
    ]
  }
]

/** Las cuatro pantallas de «Comprender» y «Antes de la regla», con sus referencias. */
export const PANTALLAS = {
  "menstruacion": {
    "titulo": "La menstruación",
    "subtitulo": null,
    "bloques": [
      {
        "id": "MEN-01",
        "tipo": "nota",
        "titulo": null,
        "piezas": [
          {
            "p": "Consona ofrece educación general. No diagnostica ni sustituye la atención profesional."
          }
        ]
      },
      {
        "id": "DER-02",
        "tipo": "urgente",
        "titulo": "Si hay un sangrado muy abundante o un malestar grave",
        "piezas": [
          {
            "p": "Si hay un desmayo o sensación de desmayo, falta de aire, dolor en el pecho o un malestar muy intenso, llama al **112**, sin esperar."
          },
          {
            "p": "Si el sangrado empapa una o más compresas o tampones cada hora durante más de dos horas seguidas, aunque no haya otros síntomas, hace falta una valoración urgente: acude a urgencias."
          }
        ]
      },
      {
        "id": "MEN-02",
        "tipo": "texto",
        "titulo": "Qué es",
        "piezas": [
          {
            "p": "El útero tiene un revestimiento interno que, en cada ciclo, se prepara por si hubiera un embarazo. Si no lo hay, bajan las hormonas que lo mantenían y se desprende su capa más superficial: eso es la menstruación. La capa más profunda se queda y regenera el revestimiento en pocos días, sin dejar cicatriz. Esto describe un ciclo típico, con ovulación. También hay sangrado en ciclos sin ovulación."
          },
          {
            "p": "Es un proceso que el cuerpo repite ciclo tras ciclo. Su primer día marca el inicio de un nuevo ciclo, y por eso Consona cuenta los días a partir de él."
          }
        ]
      },
      {
        "id": "MEN-03",
        "tipo": "texto",
        "titulo": "Cuánto dura",
        "piezas": [
          {
            "p": "Suele durar unos 5 días, aunque cambia de una mujer a otra y de un ciclo a otro. En los primeros días, el flujo suele ser mayor."
          }
        ]
      },
      {
        "id": "MEN-03b",
        "tipo": "texto",
        "titulo": "Lo que ves en Consona",
        "piezas": [
          {
            "p": "En la rueda del ciclo, la menstruación empieza el día en que tu pareja registra que le ha venido la regla; una fecha prevista no basta. Dura lo que ella haya indicado o, si no lo ha indicado, 5 días como referencia general. Es la duración con la que se dibuja, no la de su sangrado en este ciclo. Ese día empieza también un ciclo nuevo y la rueda vuelve al principio."
          },
          {
            "p": "Los días en que la rueda pasa de una fase a otra los calcula Consona a partir de las fechas. Son una estimación, no el momento en que cambia el cuerpo."
          }
        ]
      },
      {
        "id": "MEN-04",
        "tipo": "texto",
        "titulo": "El dolor",
        "piezas": [
          {
            "p": "El dolor menstrual es muy frecuente: en España, según la Encuesta de Anticoncepción de 2024 de la Sociedad Española de Contracepción, más de siete de cada diez mujeres de 15 a 49 años dicen tener dolor con la regla, y casi la mitad necesita medicación para aliviarlo. Se debe sobre todo a unas sustancias, las prostaglandinas, que hacen que el útero se contraiga con fuerza, y suele ser mayor los primeros días. Algunas mujeres notan además cansancio u otras molestias; otras no notan nada."
          },
          {
            "p": "Que sea frecuente no significa que haya que aguantarlo. Un dolor que impide hacer vida normal, que cambia o que va a más merece consultarse, porque puede tener causas que se pueden tratar, como la endometriosis. Durante mucho tiempo este dolor se ha tratado como algo normal, también en las consultas, y eso ha retrasado diagnósticos durante años."
          }
        ]
      },
      {
        "id": "MEN-05",
        "tipo": "texto",
        "titulo": "Lo que la menstruación no dice",
        "piezas": [
          {
            "p": "No se han demostrado cambios consistentes en la concentración o el razonamiento durante la menstruación que permitan predecir cómo rendirá una mujer concreta."
          },
          {
            "p": "El ánimo puede variar a lo largo del ciclo, pero en promedio varía poco. En los estudios, el ánimo se relacionaba más con la salud, el estrés y el apoyo que con la fase, aunque cada mujer es distinta. Una media no dice cómo está tu pareja hoy. Atribuir un enfado o un mal día a la regla es un estereotipo, y resta valor a lo que ella dice o siente. Lo explicamos en «Antes de la regla»."
          }
        ]
      },
      {
        "id": "MEN-06",
        "tipo": "texto",
        "titulo": "Lo que no se suele contar",
        "piezas": [
          {
            "p": "Muchas mujeres siguen con su día a día con dolor sin decir por qué. Según la misma encuesta, en España una de cada cuatro mujeres de 15 a 49 años ha sentido alguna vez que necesitaba faltar al trabajo, a clase o a otra actividad por el dolor o el sangrado de la regla, pero solo una de cada siete lo ha hecho. La mitad cree que faltar por ese motivo puede traerle consecuencias en el trabajo."
          },
          {
            "p": "En España, la ley reconoce desde 2023 la salud menstrual como parte de la salud sexual y reproductiva y prevé una baja cuando la menstruación es incapacitante por una enfermedad diagnosticada."
          }
        ]
      },
      {
        "id": "MEN-07",
        "tipo": "texto",
        "titulo": "Acompañar en consonancia",
        "piezas": [
          {
            "p": "Tu pareja es quien sabe cómo está. Tu papel no es interpretar su ciclo, sino preguntar, escuchar y hacer tu parte."
          },
          {
            "p": "Algunas preguntas que dejan espacio:"
          },
          {
            "ul": [
              "«¿Hay algo que te venga bien hoy?»",
              "«¿Prefieres que todo siga como siempre?»"
            ]
          },
          {
            "p": "Hay cosas que dependen de ti: hacer tu parte en lo que compartís sin esperar a que te lo pidan y ajustar los planes según lo que te diga. Hablar de la regla con la misma naturalidad que de cualquier otra cosa, sin bromas ni comentarios, también es hacer tu parte. Si a tu pareja le preocupa su dolor, tomárselo en serio también es acompañar."
          }
        ]
      },
      {
        "id": "DER-01",
        "tipo": "profesional",
        "titulo": "Cuándo puede ayudar un profesional",
        "piezas": [
          {
            "p": "Si el dolor le impide hacer vida normal, si cambia o va a más, si el sangrado dura más de una semana, es tan abundante que dificulta el día a día o aparece entre reglas, un profesional sanitario puede valorarlo. El centro de salud es un buen punto de partida."
          },
          {
            "p": "La decisión de consultar es suya. Lo que puedes hacer es ofrecerle tu apoyo o tu compañía, si los quiere."
          },
          {
            "p": "Si aparece algo grave y repentino, como un dolor muy fuerte, un desmayo o falta de aire, no esperes a la consulta: urgencias o el **112**, sea cual sea el momento del ciclo."
          }
        ]
      },
      {
        "id": "MEN-08",
        "tipo": "fuentes",
        "titulo": "Fuentes",
        "piezas": [
          {
            "p": "Esta información se basa en revisiones científicas sobre la fisiología del endometrio (2020 y 2022), metaanálisis sobre el dolor menstrual (2019) y sobre el ciclo y las capacidades cognitivas (2025), la Encuesta de Anticoncepción en España de la Sociedad Española de Contracepción (2024), estudios españoles con estudiantes universitarias (2018 y 2020), un estudio cualitativo realizado en Barcelona (2022), guías del Colegio Americano de Obstetras y Ginecólogos y de la Sociedad de Obstetras y Ginecólogos de Canadá, y la Ley Orgánica 1/2023. Las referencias completas están disponibles en «Fuentes»."
          }
        ]
      }
    ],
    "referencias": [
      {
        "texto": "Jain V, Chodankar RR, Maybin JA, Critchley HOD. Uterine bleeding: how understanding endometrial physiology underpins menstrual health. Nat Rev Endocrinol 2022;18(5):290–308. DOI 10.1038/s41574-021-00629-4 · PMC9098793.",
        "url": "https://doi.org/10.1038/s41574-021-00629-4"
      },
      {
        "texto": "Critchley HOD, Maybin JA, Armstrong GM, Williams ARW. Physiology of the endometrium and regulation of menstruation. Physiol Rev 2020;100(3):1149–79. DOI 10.1152/physrev.00031.2019 · PMID 32031903.",
        "url": "https://doi.org/10.1152/physrev.00031.2019"
      },
      {
        "texto": "Munro MG, Critchley HOD, Fraser IS; FIGO Menstrual Disorders Committee. The two FIGO systems for normal and abnormal uterine bleeding symptoms… Int J Gynaecol Obstet 2018;143(3):393–408. DOI 10.1002/ijgo.12666.",
        "url": "https://doi.org/10.1002/ijgo.12666"
      },
      {
        "texto": "Bull JR, Rowland SP, Scherwitzl EB, et al. Real-world menstrual cycle characteristics of more than 600,000 menstrual cycles. npj Digit Med 2019;2:83. DOI 10.1038/s41746-019-0152-7.",
        "url": "https://doi.org/10.1038/s41746-019-0152-7"
      },
      {
        "texto": "Najmabadi S, Schliep KC, Simonsen SE, et al. Menstrual bleeding, cycle length, and follicular and luteal phase lengths in women without known subfertility: a pooled analysis of three cohorts. Paediatr Perinat Epidemiol 2020;34(3):318–27. DOI 10.1111/ppe.12644 · PMC8495765.",
        "url": "https://doi.org/10.1111/ppe.12644"
      },
      {
        "texto": "Haynes PJ, Hodgson H, Anderson AB, Turnbull AC. Measurement of menstrual blood loss in patients complaining of menorrhagia. Br J Obstet Gynaecol 1977;84(10):763–8. DOI 10.1111/j.1471-0528.1977.tb12490.x.",
        "url": "https://doi.org/10.1111/j.1471-0528.1977.tb12490.x"
      },
      {
        "texto": "Guimarães I, Póvoa AM. Primary dysmenorrhea: assessment and treatment. Rev Bras Ginecol Obstet 2020;42(8):501–7. DOI 10.1055/s-0040-1712131 · PMC10309238.",
        "url": "https://doi.org/10.1055/s-0040-1712131"
      },
      {
        "texto": "Armour M, Parry K, Manohar N, Holmes K, Ferfolja T, Curry C, MacMillan F, Smith CA. The prevalence and academic impact of dysmenorrhea in 21,573 young women: a systematic review and meta-analysis. J Womens Health 2019;28(8):1161–71. DOI 10.1089/jwh.2018.7615 · PMID 31170024.",
        "url": "https://doi.org/10.1089/jwh.2018.7615"
      },
      {
        "texto": "Fernández-Martínez E, Onieva-Zafra MD, Parra-Fernández ML. Lifestyle and prevalence of dysmenorrhea among Spanish female university students. PLoS One 2018;13(8):e0201894 · PMC6086430.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6086430/"
      },
      {
        "texto": "Abreu-Sánchez A, Ruiz-Castillo J, Onieva-Zafra MD, Parra-Fernández ML, Fernández-Martínez E. Interference and impact of dysmenorrhea on the life of Spanish nursing students. Int J Environ Res Public Health 2020;17(18):6473 · PMC7559731.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7559731/"
      },
      {
        "texto": "Schoep ME, Adang EMM, Maas JWM, De Bie B, Aarts JWM, Nieboer TE. Productivity loss due to menstruation-related symptoms: a nationwide cross-sectional survey among 32 748 women. BMJ Open 2019;9(6):e026186 · PMC6597634.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6597634/"
      },
      {
        "texto": "Holst AS, Jacques-Aviñó C, Berenguera A, et al., Medina-Perucha L. Experiences of menstrual inequity and menstrual health among women and people who menstruate in the Barcelona area (Spain): a qualitative study. Reprod Health 2022;19(1):45. DOI 10.1186/s12978-022-01354-5 · PMC8857732.",
        "url": "https://doi.org/10.1186/s12978-022-01354-5"
      },
      {
        "texto": "Jang D, Zhang J, Elfenbein HA. Menstrual cycle effects on cognitive performance: a meta-analysis. PLoS One 2025;20(3):e0318576 · PMC11913300.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11913300/"
      },
      {
        "texto": "Pierson E, Althoff T, Thomas D, Hillard P, Leskovec J. Daily, weekly, seasonal and menstrual cycles in women's mood, behaviour and vital signs. Nat Hum Behav 2021;5:716–25. DOI 10.1038/s41562-020-01046-9.",
        "url": "https://doi.org/10.1038/s41562-020-01046-9"
      },
      {
        "texto": "Samulowitz A, Gremyr I, Eriksson E, Hensing G. «Brave men» and «emotional women»: a theory-guided literature review on gender bias in health care and gendered norms towards patients with chronic pain. Pain Res Manag 2018;2018:6358624 · PMC5845507.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5845507/"
      },
      {
        "texto": "Schick M, Germeyer A, Böttcher B, et al. Partners matter: the psychosocial well-being of couples when dealing with endometriosis. Health Qual Life Outcomes 2022;20(1):86 · PMC9148469.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9148469/"
      },
      {
        "texto": "Peranovic T, Bentley B. Men and menstruation: a qualitative exploration of beliefs, attitudes and experiences. Sex Roles 2017;77:113–24. DOI 10.1007/s11199-016-0701-3.",
        "url": "https://doi.org/10.1007/s11199-016-0701-3"
      },
      {
        "texto": "Johnston-Robledo I, Chrisler JC. The menstrual mark: menstruation as social stigma. En: Bobel C, et al., eds. The Palgrave Handbook of Critical Menstruation Studies. Palgrave Macmillan; 2020. cap. 17. DOI 10.1007/978-981-15-0614-7_17.",
        "url": "https://doi.org/10.1007/978-981-15-0614-7_17"
      },
      {
        "texto": "Gresle AS, Martínez-Zamora MA, Flo E, Escarrabill J, Carmona F; grupo ENDOMWAY. Reconociendo la necesidad de abordar las causas subyacentes de la regla incapacitante: una crítica constructiva a la nueva ley de derechos sexuales y reproductivos en España. Clín Invest Ginecol Obstet 2023;50:100905. DOI 10.1016/j.gine.2023.100905.",
        "url": "https://doi.org/10.1016/j.gine.2023.100905"
      },
      {
        "texto": "Ley Orgánica 1/2023, de 28 de febrero, por la que se modifica la Ley Orgánica 2/2010. BOE-A-2023-5364.",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2023-5364"
      },
      {
        "texto": "Nnoaham KE, Hummelshoj L, Webster P, et al.; WERF Global Study of Women's Health consortium. Impact of endometriosis on quality of life and work productivity: a multicenter study across ten countries. Fertil Steril 2011;96(2):366–73. DOI 10.1016/j.fertnstert.2011.05.090.",
        "url": "https://doi.org/10.1016/j.fertnstert.2011.05.090"
      },
      {
        "texto": "Sociedad Española de Contracepción (SEC) y Fundación Española de Contracepción. Encuesta de Anticoncepción en España 2024. Hábitos de la población femenina en relación al uso de métodos anticonceptivos. Observatorio de Salud Sexual y Reproductiva de la SEC; 2024. Trabajo de campo: Sigmados.",
        "url": "https://hosting.sec.es/encuesta/Encuesta_Anticoncepcion_2024.pdf"
      },
      {
        "texto": "Sánchez-López S, Barrington DJ, Poveda-Bautista R, Moll-López S. A mixed method study of menstrual health in Spain: pain, disorders, and the journey for health. Front Public Health 2025;13:1517302. DOI 10.3389/fpubh.2025.1517302 · PMID 40071118 · PMC11893987.",
        "url": "https://doi.org/10.3389/fpubh.2025.1517302"
      },
      {
        "texto": "Burnett M. Guideline No. 345: Primary Dysmenorrhea. J Obstet Gynaecol Can (SOGC), 2025.",
        "url": "https://www.jogc.com/article/S1701-2163(25)00080-5/fulltext"
      },
      {
        "texto": "American College of Obstetricians and Gynecologists. Diagnosis of Endometriosis. Clinical Practice Guideline No. 11, 2026.",
        "url": "https://www.acog.org/clinical/clinical-guidance/clinical-practice-guideline/articles/2026/03/diagnosis-of-endometriosis"
      },
      {
        "texto": "American College of Obstetricians and Gynecologists. Painful Periods (FAQ para pacientes).",
        "url": "https://www.acog.org/womens-health/faqs/painful-periods"
      },
      {
        "texto": "American College of Obstetricians and Gynecologists. Abnormal Uterine Bleeding (FAQ para pacientes).",
        "url": "https://www.acog.org/womens-health/faqs/abnormal-uterine-bleeding"
      },
      {
        "texto": "NHS. Heavy periods.",
        "url": "https://www.nhs.uk/conditions/heavy-periods/"
      },
      {
        "texto": "National Institute for Health and Care Excellence. Endometriosis: diagnosis and management (NG73), actualizada en 11-2024.",
        "url": "https://www.nice.org.uk/guidance/ng73"
      }
    ]
  },
  "folicular": {
    "titulo": "La fase folicular",
    "subtitulo": null,
    "bloques": [
      {
        "id": "FOL-01",
        "tipo": "nota",
        "titulo": null,
        "piezas": [
          {
            "p": "Consona ofrece educación general. No diagnostica ni sustituye la atención profesional."
          }
        ]
      },
      {
        "id": "FOL-02",
        "tipo": "texto",
        "titulo": "Qué es",
        "piezas": [
          {
            "p": "La fase folicular empieza con la menstruación y llega hasta la ovulación. Durante los primeros días, por tanto, coincide con el sangrado."
          },
          {
            "p": "En ella maduran varios folículos en los ovarios: pequeñas estructuras que contienen un óvulo inmaduro. Normalmente uno se impone a los demás. Ese folículo produce hormonas, entre ellas los estrógenos, que van aumentando y vuelven a engrosar el revestimiento del útero que se desprendió con la regla. Cuando los estrógenos se mantienen altos, provocan la subida de otra hormona, la LH, que desencadena la ovulación."
          }
        ]
      },
      {
        "id": "FOL-03",
        "tipo": "texto",
        "titulo": "Cuánto dura",
        "piezas": [
          {
            "p": "Es la parte del ciclo que más cambia: de una mujer a otra, de un ciclo a otro en la misma mujer y con la edad, porque tiende a acortarse con los años. Por eso unos ciclos son más largos que otros."
          },
          {
            "p": "La idea de que va «del día 1 al 14» es una simplificación de manual. No hay un calendario fijo."
          }
        ]
      },
      {
        "id": "FOL-03b",
        "tipo": "texto",
        "titulo": "Lo que ves en Consona",
        "piezas": [
          {
            "p": "En el cuerpo, la fase folicular empieza con la menstruación. En la rueda del ciclo se dibujan por separado, para que veas cuándo hay sangrado: la fase folicular ocupa los días entre el final de la menstruación y la ventana ovulatoria estimada. Como es la parte del ciclo que más cambia, es también la que se alarga o se acorta cuando un ciclo dura más o menos. Es una estimación: Consona no sabe cuándo termina de verdad, porque no sabe cuándo hay ovulación."
          },
          {
            "p": "Los días en que la rueda pasa de una fase a otra los calcula Consona a partir de las fechas. Son una estimación, no el momento en que cambia el cuerpo."
          }
        ]
      },
      {
        "id": "FOL-04",
        "tipo": "texto",
        "titulo": "El mito de la «fase de energía»",
        "piezas": [
          {
            "p": "Circula mucho la idea de que en esta fase hay más energía, mejor ánimo o más ganas de hacer cosas, y de que conviene organizar el ejercicio, la dieta o la agenda según la fase, como si la fase marcara cuánta energía hay. La evidencia científica no lo respalda."
          },
          {
            "p": "Incluso en deportistas, con la fase comprobada en análisis de sangre, no se han encontrado cambios en el esfuerzo que perciben ni en lo preparadas que se sienten. Uno de esos estudios se hizo en Madrid con deportistas de resistencia entrenadas. Las revisiones recientes consideran prematuro planificar el entrenamiento según la fase. Tampoco se han demostrado cambios consistentes en la concentración o el razonamiento que permitan predecir cómo rendirá una mujer concreta."
          },
          {
            "p": "Eso es lo que muestra la investigación en general. Si tu pareja nota cambios en su caso, lo que ella cuente es lo que vale."
          }
        ]
      },
      {
        "id": "FOL-05",
        "tipo": "texto",
        "titulo": "Lo que la fase no dice",
        "piezas": [
          {
            "p": "No hay evidencia de que en esta fase el ánimo mejore de forma predecible. En estudios con mujeres que registraron cada día cómo se sentían, el ánimo se relacionaba más con su salud, el estrés y el apoyo que tenían que con la fase, aunque cada mujer es distinta. Y no hay un patrón que valga para todas: algunas mujeres notan cambios en un momento del ciclo, otras en otro y muchas en ninguno."
          },
          {
            "p": "Un estereotipo que suena positivo funciona igual que uno negativo: da por hecho cómo está alguien y qué puede hacer. Durante mucho tiempo, además, se dejó a las mujeres fuera de muchos estudios con el argumento de que el ciclo complicaba los resultados, y esos huecos se han llenado con mitos."
          }
        ]
      },
      {
        "id": "FOL-06",
        "tipo": "texto",
        "titulo": "Acompañar en consonancia",
        "piezas": [
          {
            "p": "Que el calendario marque esta fase no te dice nada de cómo está tu pareja ni de lo que le apetece. Para saberlo, basta con preguntar."
          },
          {
            "p": "Algunas preguntas que dejan espacio:"
          },
          {
            "ul": [
              "«¿Cómo te va esta semana?»",
              "«¿Hay algo que te apetezca hacer o que prefieras dejar para otro momento?»"
            ]
          },
          {
            "p": "Y hay una parte que es tuya: contar tus planes, preguntar por los suyos y dar tú el primer paso en lo que os toque organizar juntos. Si ella te lo propone, podéis mirar juntos el intervalo previsto de la próxima regla antes de cerrar un viaje o una excursión."
          }
        ]
      },
      {
        "id": "DER-01",
        "tipo": "profesional",
        "titulo": "Cuándo puede ayudar un profesional",
        "piezas": [
          {
            "p": "Que los ciclos varíen es habitual. Si son muy cortos o muy largos, cambian mucho de un mes a otro o la regla deja de venir durante meses, un profesional sanitario puede valorarlo. El centro de salud es un buen punto de partida."
          },
          {
            "p": "La decisión de consultar es suya. Lo que puedes hacer es ofrecerle tu apoyo o tu compañía, si los quiere."
          },
          {
            "p": "Si aparece algo grave y repentino, como un dolor muy fuerte, un desmayo o falta de aire, no esperes a la consulta: urgencias o el **112**, sea cual sea el momento del ciclo."
          }
        ]
      },
      {
        "id": "FOL-07",
        "tipo": "fuentes",
        "titulo": "Fuentes",
        "piezas": [
          {
            "p": "Esta información se basa en revisiones científicas sobre la fisiología del ciclo (2018 a 2023), un estudio con más de 600.000 ciclos registrados en una app (2019), un análisis de tres cohortes de seguimiento (2020), revisiones sobre ciclo y ejercicio (2020 y 2023), un estudio de la Universidad Politécnica de Madrid con deportistas (2021) y un metaanálisis sobre ciclo y capacidades cognitivas (2025). Las referencias completas están disponibles en «Fuentes»."
          }
        ]
      }
    ],
    "referencias": [
      {
        "texto": "Reed BG, Carr BR. The normal menstrual cycle and the control of ovulation. En: Feingold KR, et al., eds. Endotext. MDText.com; actualizado el 05-08-2018.",
        "url": null
      },
      {
        "texto": "Critchley HOD, Maybin JA, Armstrong GM, Williams ARW. Physiology of the endometrium and regulation of menstruation. Physiol Rev 2020;100(3):1149–79. DOI 10.1152/physrev.00031.2019 · PMID 32031903.",
        "url": "https://doi.org/10.1152/physrev.00031.2019"
      },
      {
        "texto": "Jain V, Chodankar RR, Maybin JA, Critchley HOD. Uterine bleeding: how understanding endometrial physiology underpins menstrual health. Nat Rev Endocrinol 2022;18(5):290–308. DOI 10.1038/s41574-021-00629-4 · PMC9098793.",
        "url": "https://doi.org/10.1038/s41574-021-00629-4"
      },
      {
        "texto": "Orisaka M, Miyazaki Y, Shirafuji A, et al. The role of pituitary gonadotropins and intraovarian regulators in follicle development: a mini-review. Reprod Med Biol 2021;20(2):169–75. DOI 10.1002/rmb2.12371 · PMC8022101.",
        "url": "https://doi.org/10.1002/rmb2.12371"
      },
      {
        "texto": "Najmabadi S, Schliep KC, Simonsen SE, et al. Menstrual bleeding, cycle length, and follicular and luteal phase lengths in women without known subfertility: a pooled analysis of three cohorts. Paediatr Perinat Epidemiol 2020;34(3):318–27. DOI 10.1111/ppe.12644 · PMC8495765.",
        "url": "https://doi.org/10.1111/ppe.12644"
      },
      {
        "texto": "Bull JR, Rowland SP, Scherwitzl EB, et al. Real-world menstrual cycle characteristics of more than 600,000 menstrual cycles. npj Digit Med 2019;2:83. DOI 10.1038/s41746-019-0152-7.",
        "url": "https://doi.org/10.1038/s41746-019-0152-7"
      },
      {
        "texto": "Colenso-Semple LM, D'Souza AC, Elliott-Sale KJ, Phillips SM. Current evidence shows no influence of women's menstrual cycle phase on acute strength performance or adaptations to resistance exercise training. Front Sports Act Living 2023;5:1054542 · PMC10076834.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10076834/"
      },
      {
        "texto": "D'Souza AC, Wageh M, Williams JS, Colenso-Semple LM, et al. Menstrual cycle hormones and oral contraceptives: a multimethod systems physiology-based review of their impact on key aspects of female physiology. J Appl Physiol 2023;135(6):1284–99. DOI 10.1152/japplphysiol.00346.2023 · PMC10979803.",
        "url": "https://doi.org/10.1152/japplphysiol.00346.2023"
      },
      {
        "texto": "McNulty KL, Elliott-Sale KJ, Dolan E, et al. The effects of menstrual cycle phase on exercise performance in eumenorrheic women: a systematic review and meta-analysis. Sports Med 2020;50(10):1813–27 · PMC7497427.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7497427/"
      },
      {
        "texto": "Rael B, Alfaro-Magallanes VM, Romero-Parra N, Castro EA, Cupeiro R, Janse de Jonge XAK, Wehrwein EA, Peinado AB. Menstrual cycle phases influence on cardiorespiratory response to exercise in endurance-trained females. Int J Environ Res Public Health 2021;18(3):860 · PMC7908534.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7908534/"
      },
      {
        "texto": "Taylor MY, Osborne JO, Topranin VM, et al. Menstrual cycle phase has no influence on performance-determining variables in endurance-trained athletes: the FENDURA project. Med Sci Sports Exerc 2024;56(9):1595–605. DOI 10.1249/MSS.0000000000003447.",
        "url": "https://doi.org/10.1249/MSS.0000000000003447"
      },
      {
        "texto": "Elliott-Sale KJ, Minahan CL, de Jonge XAKJ, et al. Methodological considerations for studies in sport and exercise science with women as participants: a working guide for standards of practice for research on women. Sports Med 2021;51(5):843–61 · PMC8053180.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8053180/"
      },
      {
        "texto": "Jang D, Zhang J, Elfenbein HA. Menstrual cycle effects on cognitive performance: a meta-analysis. PLoS One 2025;20(3):e0318576 · PMC11913300.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11913300/"
      },
      {
        "texto": "Pierson E, Althoff T, Thomas D, Hillard P, Leskovec J. Daily, weekly, seasonal and menstrual cycles in women's mood, behaviour and vital signs. Nat Hum Behav 2021;5:716–25. DOI 10.1038/s41562-020-01046-9.",
        "url": "https://doi.org/10.1038/s41562-020-01046-9"
      },
      {
        "texto": "Romans SE, Kreindler D, Asllani E, Einstein G, et al. Mood and the menstrual cycle. Psychother Psychosom 2013;82(1):53–60. DOI 10.1159/000339370.",
        "url": "https://doi.org/10.1159/000339370"
      },
      {
        "texto": "Kiesner J, Mendle J, Eisenlohr-Moul TA, Pastore M. Cyclical symptom change across the menstrual cycle. Clin Psychol Sci 2016;4(5):882–94. DOI 10.1177/2167702616635031.",
        "url": "https://doi.org/10.1177/2167702616635031"
      },
      {
        "texto": "Kiesner J, Eisenlohr-Moul T, Vidotto G. Affective risk associated with menstrual cycle symptom change. Front Glob Womens Health 2022;3:896924 · PMC9353132.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9353132/"
      },
      {
        "texto": "Doornweerd AM, Gerritsen L. 28 days later: a prospective daily study on psychological well-being across the menstrual cycle and the effects of hormones and oral contraceptives. Psychol Med 2025;55:e107 · PMC12017372.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12017372/"
      },
      {
        "texto": "American College of Obstetricians and Gynecologists. Abnormal Uterine Bleeding (FAQ para pacientes).",
        "url": "https://www.acog.org/womens-health/faqs/abnormal-uterine-bleeding"
      }
    ]
  },
  "ovulatoria": {
    "titulo": "La ventana ovulatoria",
    "subtitulo": null,
    "bloques": [
      {
        "id": "OVU-01",
        "tipo": "nota",
        "titulo": null,
        "piezas": [
          {
            "p": "Consona ofrece educación general. No diagnostica, no detecta la ovulación y no sirve como método anticonceptivo."
          }
        ]
      },
      {
        "id": "OVU-02",
        "tipo": "texto",
        "titulo": "Qué es la ovulación",
        "piezas": [
          {
            "p": "La ovulación es el momento en que un ovario libera un óvulo. No es una fase de varios días, sino un hecho puntual."
          },
          {
            "p": "Ocurre al final de la fase folicular: cuando los estrógenos llegan a un nivel alto, provocan la subida de otra hormona que, en un día o dos, desencadena la ovulación. Después empieza la fase lútea."
          },
          {
            "p": "Algunas mujeres notan una molestia leve en un lado del bajo vientre hacia la mitad del ciclo. No sirve para saber si ha habido ovulación, y si el dolor es fuerte o no se pasa, merece consultarse."
          }
        ]
      },
      {
        "id": "OVU-03",
        "tipo": "texto",
        "titulo": "Lo que ves en Consona",
        "piezas": [
          {
            "p": "Consona no sabe cuándo ovula nadie. Lo que ves en la rueda del ciclo es una ventana calculada hacia atrás desde la fecha prevista de la siguiente regla, y por eso tiene los bordes difusos. No es una fase ni la ventana fértil, y no marca días seguros."
          },
          {
            "p": "Es un momento aproximado. El día de la ovulación cambia mucho de una mujer a otra y de un ciclo a otro, y en bastantes ciclos ocurre antes o después de la ventana. La idea de que la ovulación ocurre el día 14 es un mito: solo una minoría, en torno a una de cada siete, tiene ciclos exactos de 28 días."
          },
          {
            "p": "Los días en que la rueda pasa de una fase a otra los calcula Consona a partir de las fechas. Son una estimación, no el momento en que cambia el cuerpo."
          }
        ]
      },
      {
        "id": "OVU-04",
        "tipo": "texto",
        "titulo": "No todos los ciclos tienen ovulación",
        "piezas": [
          {
            "p": "Que la regla llegue con regularidad no confirma que haya habido ovulación. Los ciclos sin ovulación son frecuentes, y cuántos hay cambia con la edad y según cómo se midan. La app no puede saber si ha ocurrido."
          }
        ]
      },
      {
        "id": "OVU-05",
        "tipo": "texto",
        "titulo": "Ovulación y embarazo",
        "piezas": [
          {
            "p": "Un embarazo solo es posible en unos pocos días de cada ciclo: los cinco anteriores a la ovulación y el propio día de la ovulación. Es lo que a veces se llama «ventana fértil». Dura eso porque los espermatozoides pueden seguir siendo capaces de fecundar durante varios días: por eso puede haber un embarazo aunque la ovulación llegue días después. Tras la ovulación, en cambio, la posibilidad de embarazo baja muy deprisa."
          },
          {
            "p": "Pero como el momento de la ovulación no se puede saber por calendario, esos días tampoco. Por eso la ventana que ves en Consona no es una ventana fértil ni sirve para calcularla."
          }
        ]
      },
      {
        "id": "OVU-05b",
        "tipo": "texto",
        "titulo": "No sirve para buscar ni para evitar un embarazo",
        "piezas": [
          {
            "p": "Ninguna ventana de calendario, tampoco la de Consona, sirve para saber cuándo es posible un embarazo. Como la ovulación puede adelantarse o retrasarse mucho, hay muy pocos días del ciclo en los que un embarazo sea imposible, incluso el día en que se espera la regla. Hay quien usa los «días fértiles» de su app para decidir cuándo tomar precauciones, y es un riesgo: el calendario no puede saber cuándo ha habido ovulación."
          },
          {
            "p": "Para evitar un embarazo hace falta un método fiable. Para buscarlo, también ayuda el consejo profesional."
          }
        ]
      },
      {
        "id": "OVU-06",
        "tipo": "texto",
        "titulo": "Lo que la ventana no dice",
        "piezas": [
          {
            "p": "Que la app marque esta ventana no dice nada de cómo se siente tu pareja, de lo que quiere ni de cómo está vuestra relación. No hay evidencia de que en este momento el ánimo o las capacidades mejoren; de hecho, algunas mujeres se encuentran peor a mitad de ciclo y la mayoría no nota cambios en este momento."
          },
          {
            "p": "Es una fecha calculada, no algo que le esté pasando ni una señal para actuar."
          }
        ]
      },
      {
        "id": "OVU-07",
        "tipo": "texto",
        "titulo": "Acompañar en consonancia",
        "piezas": [
          {
            "p": "Como cualquier otro día, lo que sirve es preguntar y hacer tu parte."
          },
          {
            "p": "Algunas preguntas que dejan espacio:"
          },
          {
            "ul": [
              "«¿Cómo te encuentras hoy?»",
              "«¿Hay algo en lo que te pueda echar una mano?»"
            ]
          },
          {
            "p": "Si en algún momento habláis de anticoncepción o de buscar un embarazo, es una conversación a dos que merece información fiable, no el cálculo de una app."
          }
        ]
      },
      {
        "id": "DER-01",
        "tipo": "profesional",
        "titulo": "Anticoncepción y búsqueda de embarazo",
        "piezas": [
          {
            "p": "Si queréis evitar un embarazo o buscarlo, un profesional sanitario puede orientaros sobre métodos fiables y sobre cómo funciona el ciclo de cada mujer. El centro de salud (medicina de familia o matrona) o un centro de atención a la salud sexual y reproductiva son buenos puntos de partida."
          },
          {
            "p": "Si aparece algo grave y repentino, como un dolor muy fuerte, un desmayo o falta de aire, no esperes a la consulta: urgencias o el **112**, sea cual sea el momento del ciclo."
          }
        ]
      },
      {
        "id": "OVU-08",
        "tipo": "fuentes",
        "titulo": "Fuentes",
        "piezas": [
          {
            "p": "Esta información se basa en la fisiología del ciclo (2018), una opinión de comité de la Sociedad Americana de Medicina Reproductiva sobre la ventana fértil (2022), estudios sobre el momento de la ovulación y la fecundación con miles de ciclos (1995 a 2020), un estudio con población general noruega (2015), una revisión sistemática sobre métodos basados en el conocimiento de la fertilidad (2018), un estudio de la Universidad de Granada sobre el uso de apps menstruales (2019) y la Encuesta de Anticoncepción en España de la Sociedad Española de Contracepción (2024). Las referencias completas están disponibles en «Fuentes»."
          }
        ]
      }
    ],
    "referencias": [
      {
        "texto": "Reed BG, Carr BR. The normal menstrual cycle and the control of ovulation. En: Feingold KR, et al., eds. Endotext. MDText.com; actualizado el 05-08-2018.",
        "url": null
      },
      {
        "texto": "Johnson S, Marriott L, Zinaman M. Can apps and calendar methods predict ovulation with accuracy? Curr Med Res Opin 2018;34(9):1587–94. DOI 10.1080/03007995.2018.1475348 · PMID 29749274.",
        "url": "https://doi.org/10.1080/03007995.2018.1475348"
      },
      {
        "texto": "Soumpasis I, Grace B, Johnson S. Real-life insights on menstrual cycles and ovulation using big data. Hum Reprod Open 2020;2020(2):hoaa011 · PMC7164578.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164578/"
      },
      {
        "texto": "Wilcox AJ, Dunson D, Baird DD. The timing of the «fertile window» in the menstrual cycle: day specific estimates from a prospective study. BMJ 2000;321(7271):1259–62 · PMC27529.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC27529/"
      },
      {
        "texto": "Prior JC, Naess M, Langhammer A, Forsmo S. Ovulation prevalence in women with spontaneous normal-length menstrual cycles: a population-based cohort from HUNT3, Norway. PLoS One 2015;10(8):e0134473 · PMC4546331.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4546331/"
      },
      {
        "texto": "Peragallo Urrutia R, Polis CB, Jensen ET, Greene ME, Kennedy E, Stanford JB. Effectiveness of fertility awareness-based methods for pregnancy prevention: a systematic review. Obstet Gynecol 2018;132(3):591–604. DOI 10.1097/AOG.0000000000002784 · PMID 30095777.",
        "url": "https://doi.org/10.1097/AOG.0000000000002784"
      },
      {
        "texto": "Levy J, Romo-Avilés N. «A good little tool to get to know yourself a bit better»: a qualitative study on users' experiences of app-supported menstrual tracking in Europe. BMC Public Health 2019;19(1):1213 · PMC6724299.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6724299/"
      },
      {
        "texto": "Kiesner J, Eisenlohr-Moul T, Vidotto G. Affective risk associated with menstrual cycle symptom change. Front Glob Womens Health 2022;3:896924 · PMC9353132.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9353132/"
      },
      {
        "texto": "Jang D, Zhang J, Elfenbein HA. Menstrual cycle effects on cognitive performance: a meta-analysis. PLoS One 2025;20(3):e0318576 · PMC11913300.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11913300/"
      },
      {
        "texto": "Practice Committee of the American Society for Reproductive Medicine; Practice Committee of the Society for Reproductive Endocrinology and Infertility. Optimizing natural fertility: a committee opinion. Fertil Steril 2022;117(1):53–63.",
        "url": "https://doi.org/10.1016/j.fertnstert.2021.10.007"
      },
      {
        "texto": "Wilcox AJ, Weinberg CR, Baird DD. Timing of sexual intercourse in relation to ovulation: effects on the probability of conception, survival of the pregnancy, and sex of the baby. N Engl J Med 1995;333(23):1517–21. DOI 10.1056/NEJM199512073332301 · PMID 7477165.",
        "url": "https://doi.org/10.1056/NEJM199512073332301"
      },
      {
        "texto": "Sociedad Española de Contracepción (SEC) y Fundación Española de Contracepción. Encuesta de Anticoncepción en España 2024. Hábitos de la población femenina en relación al uso de métodos anticonceptivos. Observatorio de Salud Sexual y Reproductiva de la SEC; 2024. Trabajo de campo: Sigmados.",
        "url": "https://hosting.sec.es/encuesta/Encuesta_Anticoncepcion_2024.pdf"
      },
      {
        "texto": "Brott NR, Le JK. Mittelschmerz. En: StatPearls. StatPearls Publishing; actualizado el 01-05-2023 · PMID 31747229.",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31747229/"
      },
      {
        "texto": "Bata MS. Age at menarche, menstrual patterns, and menstrual characteristics in Jordanian adolescent girls. Int J Gynaecol Obstet 2012;119(3):281–3. DOI 10.1016/j.ijgo.2012.07.009 · PMID 22981340.",
        "url": "https://doi.org/10.1016/j.ijgo.2012.07.009"
      },
      {
        "texto": "Zannoni L, et al. Dysmenorrhea, absenteeism from school, and symptoms suspicious for endometriosis in adolescents. J Pediatr Adolesc Gynecol 2014;27(5):258–65. DOI 10.1016/j.jpag.2013.11.008 · PMID 24746919.",
        "url": "https://doi.org/10.1016/j.jpag.2013.11.008"
      },
      {
        "texto": "Rojas HE, Prior JC, Noga H, et al. Mid-cycle pain in endometriosis: clinical correlations and potential etiological factors. J Womens Health 2026;35(8):790–9. DOI 10.1177/15409996261443813 · PMID 42026880.",
        "url": "https://doi.org/10.1177/15409996261443813"
      },
      {
        "texto": "NHS. Ovulation pain. Revisado el 17-07-2026.",
        "url": "https://www.nhs.uk/conditions/ovulation-pain/"
      },
      {
        "texto": "Volpi L, König LM. Symptoms and distress across the menstrual cycle in a representative sample of Austrian and German people who menstruate: a cross-sectional study. Womens Health (Lond) 2026 · PMC13376483.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13376483/"
      },
      {
        "texto": "Li K, et al. Characterizing physiological and symptomatic variation in menstrual cycles using self-tracked mobile-health data. npj Digit Med 2020 · PMC7250828.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7250828/"
      },
      {
        "texto": "O'Herlihy C, Robinson HP, de Crespigny LJ. Mittelschmerz is a preovulatory symptom. Br Med J 1980;280(6219):986. DOI 10.1136/bmj.280.6219.986 · PMC1601114.",
        "url": "https://doi.org/10.1136/bmj.280.6219.986"
      },
      {
        "texto": "Marinho AO, Sallam HN, Goessens L, Collins WP, Campbell S. Ovulation side and occurrence of mittelschmerz in spontaneous and induced ovarian cycles. Br Med J (Clin Res Ed) 1982;284(6316):632. DOI 10.1136/bmj.284.6316.632 · PMC1496249.",
        "url": "https://doi.org/10.1136/bmj.284.6316.632"
      },
      {
        "texto": "Redmond JJ, Jensen ET, Stanford JB, Greene ME, Kennedy E, Peragallo Urrutia R. Effectiveness of fertility awareness-based methods for pregnancy prevention during the postpartum period. Contraception 2022;114:32–40. DOI 10.1016/j.contraception.2022.06.007.",
        "url": "https://doi.org/10.1016/j.contraception.2022.06.007"
      }
    ]
  },
  "lutea": {
    "titulo": "La fase lútea",
    "subtitulo": null,
    "bloques": [
      {
        "id": "LUT-01",
        "tipo": "nota",
        "titulo": null,
        "piezas": [
          {
            "p": "Consona ofrece educación general. No diagnostica ni sustituye la atención profesional."
          }
        ]
      },
      {
        "id": "DER-02",
        "tipo": "urgente",
        "titulo": "Si hace falta ayuda ahora",
        "piezas": [
          {
            "p": "Si alguien, sea tu pareja, tú u otra persona, tiene pensamientos de hacerse daño o de suicidio, o no está a salvo, busca ayuda ya. No esperes a otro momento del ciclo."
          },
          {
            "t": "En España:"
          },
          {
            "ul": [
              "**112** · si hay un peligro inmediato para la vida o la salud.",
              "**024** · atención a la conducta suicida: apoyo y orientación, también para familiares y personas allegadas; gratuito, 24 horas. En una emergencia, el 112.",
              "**016** · violencia contra las mujeres; gratuito, confidencial, 24 horas; también por WhatsApp en el 600 000 016. Ante un peligro inmediato, el 112."
            ]
          }
        ]
      },
      {
        "id": "LUT-02",
        "tipo": "texto",
        "titulo": "Qué es",
        "piezas": [
          {
            "p": "La fase lútea va desde la ovulación hasta la siguiente menstruación. Después de liberar el óvulo, el folículo que lo contenía se transforma en el cuerpo lúteo, una estructura temporal que produce hormonas, sobre todo progesterona. La progesterona prepara el revestimiento del útero por si hubiera un embarazo."
          },
          {
            "p": "Si no lo hay, el cuerpo lúteo deja de funcionar al cabo de unos días, bajan las hormonas y el revestimiento se desprende: empieza la menstruación y, con ella, un nuevo ciclo."
          }
        ]
      },
      {
        "id": "LUT-03",
        "tipo": "texto",
        "titulo": "Cuánto dura",
        "piezas": [
          {
            "p": "En los estudios suele durar unos 12 días, pero no es una norma: cambia de una mujer a otra y de un ciclo a otro. Varía menos que la fase folicular: cuando un ciclo es más largo o más corto, suele ser porque la fase folicular ha durado más o menos."
          },
          {
            "p": "La idea de que dura siempre 14 días es una simplificación que los estudios actuales no confirman."
          }
        ]
      },
      {
        "id": "LUT-04",
        "tipo": "texto",
        "titulo": "Lo que ves en Consona",
        "piezas": [
          {
            "p": "En la rueda del ciclo, Consona dibuja la fase lútea con 12 días, contados hacia atrás desde la fecha prevista de la siguiente regla. Es una estimación: con las fechas de la regla no se puede saber cuándo hubo ovulación, así que tampoco cuándo empezó de verdad esta fase."
          },
          {
            "p": "Además, en algunos ciclos no hay ovulación, y entonces tampoco hay fase lútea, aunque la rueda la siga dibujando como estimación. Un ciclo sin ovulación de vez en cuando es frecuente."
          },
          {
            "p": "Los días en que la rueda pasa de una fase a otra los calcula Consona a partir de las fechas. Son una estimación, no el momento en que cambia el cuerpo."
          }
        ]
      },
      {
        "id": "LUT-05",
        "tipo": "texto",
        "titulo": "Antes de la regla",
        "piezas": [
          {
            "p": "Hacia el final de esta fase, algunas mujeres notan cambios en el cuerpo o en el ánimo: por ejemplo, dolor, hinchazón o cansancio; irritabilidad, tristeza o tensión; o cambios en el sueño o el apetito. Otras no notan ninguno, y en una misma mujer puede cambiar de un ciclo a otro. No son una lista para observar a tu pareja: si no te cuenta nada, no busques señales."
          },
          {
            "p": "Cuando los cambios se repiten ciclo tras ciclo y afectan de forma importante al día a día, se habla de síndrome premenstrual o, cuando predominan los cambios emocionales y se cumplen criterios propios, de trastorno disfórico premenstrual. Son términos clínicos que solo puede valorar un profesional. Los explicamos en [«Antes de la regla»](antes)."
          }
        ]
      },
      {
        "id": "LUT-06",
        "tipo": "texto",
        "titulo": "Lo que la fase lútea no dice",
        "piezas": [
          {
            "p": "No se han demostrado cambios consistentes en la concentración o el razonamiento en esta fase que permitan predecir cómo rendirá una mujer concreta."
          },
          {
            "p": "En promedio, el ánimo varía poco a lo largo del ciclo y muchas mujeres no notan ningún cambio ligado a él. En los estudios, el ánimo se relacionaba más con la salud, el estrés y el apoyo que con la fase, aunque cada mujer es distinta."
          },
          {
            "p": "Atribuir un enfado o una tensión a que se acerca la regla es un estereotipo, y hace daño: lleva a quitar valor a lo que una mujer dice o siente, y también a no tomarse en serio un malestar real. Explicamos de dónde viene en «Antes de la regla»."
          }
        ]
      },
      {
        "id": "LUT-07",
        "tipo": "texto",
        "titulo": "Acompañar en consonancia",
        "piezas": [
          {
            "p": "Que en la rueda aparezca la fase lútea no te dice cómo está tu pareja. Como cualquier otro día, si quieres saber cómo está, pregúntale en lugar de suponer, sin atribuirlo al ciclo: lo que siente tiene sus razones, y tu pareja es quien mejor puede contarlas. Tú puedes ayudar escuchando, preguntando y, si ella quiere, pensando juntos qué le vendría bien. Puedes preguntarle si en ese momento prefiere compañía, espacio o ayuda con algo concreto, sin forzar la conversación: también puede preferir no hablar."
          },
          {
            "p": "Algunas preguntas que dejan espacio:"
          },
          {
            "ul": [
              "«¿Cómo estás hoy?»",
              "«¿Te apetece compañía, prefieres estar a tu aire o te echo una mano con algo?»"
            ]
          },
          {
            "p": "Y hay una parte que es tuya: cómo respondes, cómo os repartís lo que compartís, sean tareas, planes o tiempo, y no hacer comentarios ni bromas sobre el ciclo."
          }
        ]
      },
      {
        "id": "DER-01",
        "tipo": "profesional",
        "titulo": "Cuándo puede ayudar un profesional",
        "piezas": [
          {
            "p": "Si los cambios preocupan a tu pareja, se repiten, son intensos o le dificultan el día a día —trabajo, estudios, relaciones o descanso—, un profesional sanitario puede valorarlos en contexto. El centro de salud es un buen punto de partida."
          },
          {
            "p": "La decisión de consultar es suya. Lo que puedes hacer es ofrecerle tu apoyo o tu compañía, si los quiere."
          },
          {
            "p": "Si aparece algo grave y repentino, como un dolor muy fuerte, un desmayo o falta de aire, no esperes a la consulta: urgencias o el **112**, sea cual sea el momento del ciclo."
          }
        ]
      },
      {
        "id": "LUT-08",
        "tipo": "fuentes",
        "titulo": "Fuentes",
        "piezas": [
          {
            "p": "Esta información se basa en revisiones sobre la fisiología del ciclo y del endometrio (2018 a 2022), estudios sobre la duración de las fases con miles de ciclos (2018 a 2024), una opinión de comité de la Sociedad Americana de Medicina Reproductiva (2026), guías del NICE (2024) y del Colegio Americano de Obstetras y Ginecólogos (2023 y 2025), estudios de registro diario del ánimo (2013 a 2025), metaanálisis sobre el ciclo y las capacidades cognitivas (2025), un estudio español con deportistas (2021), un estudio cualitativo realizado en Barcelona (2022) y un ensayo clínico que incluyó a la pareja en la atención a los síntomas premenstruales intensos (2017). Las referencias completas están disponibles en «Fuentes»."
          }
        ]
      }
    ],
    "referencias": [
      {
        "texto": "Rael B, Alfaro-Magallanes VM, Romero-Parra N, Castro EA, Cupeiro R, Janse de Jonge XAK, Wehrwein EA, Peinado AB. Menstrual cycle phases influence on cardiorespiratory response to exercise in endurance-trained females. Int J Environ Res Public Health 2021;18(3):860 · PMC7908534.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7908534/"
      },
      {
        "texto": "Taylor MY, Osborne JO, Topranin VM, et al. Menstrual cycle phase has no influence on performance-determining variables in endurance-trained athletes: the FENDURA project. Med Sci Sports Exerc 2024;56(9):1595–605. DOI 10.1249/MSS.0000000000003447.",
        "url": "https://doi.org/10.1249/MSS.0000000000003447"
      },
      {
        "texto": "Reed BG, Carr BR. The normal menstrual cycle and the control of ovulation. En: Feingold KR, et al., eds. Endotext. MDText.com; actualizado el 05-08-2018.",
        "url": null
      },
      {
        "texto": "Jain V, Chodankar RR, Maybin JA, Critchley HOD. Uterine bleeding: how understanding endometrial physiology underpins menstrual health. Nat Rev Endocrinol 2022;18(5):290–308. DOI 10.1038/s41574-021-00629-4 · PMC9098793.",
        "url": "https://doi.org/10.1038/s41574-021-00629-4"
      },
      {
        "texto": "Critchley HOD, Maybin JA, Armstrong GM, Williams ARW. Physiology of the endometrium and regulation of menstruation. Physiol Rev 2020;100(3):1149–79. DOI 10.1152/physrev.00031.2019 · PMID 32031903.",
        "url": "https://doi.org/10.1152/physrev.00031.2019"
      },
      {
        "texto": "Najmabadi S, Schliep KC, Simonsen SE, et al. Menstrual bleeding, cycle length, and follicular and luteal phase lengths in women without known subfertility: a pooled analysis of three cohorts. Paediatr Perinat Epidemiol 2020;34(3):318–27. DOI 10.1111/ppe.12644 · PMC8495765.",
        "url": "https://doi.org/10.1111/ppe.12644"
      },
      {
        "texto": "Bull JR, Rowland SP, Scherwitzl EB, et al. Real-world menstrual cycle characteristics of more than 600,000 menstrual cycles. npj Digit Med 2019;2:83. DOI 10.1038/s41746-019-0152-7.",
        "url": "https://doi.org/10.1038/s41746-019-0152-7"
      },
      {
        "texto": "Soumpasis I, Grace B, Johnson S. Real-life insights on menstrual cycles and ovulation using big data. Hum Reprod Open 2020;2020(2):hoaa011 · PMC7164578.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7164578/"
      },
      {
        "texto": "Henry S, et al. Hum Reprod 2024;39(11):2565–74. DOI 10.1093/humrep/deae215 · PMC11532606.",
        "url": "https://doi.org/10.1093/humrep/deae215"
      },
      {
        "texto": "Practice Committees of ASRM and SREI. Diagnosis and treatment of luteal phase deficiency: a Committee Opinion. Fertil Steril 2026. DOI 10.1016/j.fertnstert.2026.06.014.",
        "url": "https://doi.org/10.1016/j.fertnstert.2026.06.014"
      },
      {
        "texto": "Johnson S, Marriott L, Zinaman M. Can apps and calendar methods predict ovulation with accuracy? Curr Med Res Opin 2018;34(9):1587–94. DOI 10.1080/03007995.2018.1475348 · PMID 29749274.",
        "url": "https://doi.org/10.1080/03007995.2018.1475348"
      },
      {
        "texto": "Prior JC, Naess M, Langhammer A, Forsmo S. Ovulation prevalence in women with spontaneous normal-length menstrual cycles: a population-based cohort from HUNT3, Norway. PLoS One 2015;10(8):e0134473 · PMC4546331.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4546331/"
      },
      {
        "texto": "Pierson E, Althoff T, Thomas D, Hillard P, Leskovec J. Daily, weekly, seasonal and menstrual cycles in women's mood, behaviour and vital signs. Nat Hum Behav 2021;5:716–25. DOI 10.1038/s41562-020-01046-9.",
        "url": "https://doi.org/10.1038/s41562-020-01046-9"
      },
      {
        "texto": "Romans SE, Kreindler D, Asllani E, Einstein G, et al. Mood and the menstrual cycle. Psychother Psychosom 2013;82(1):53–60. DOI 10.1159/000339370.",
        "url": "https://doi.org/10.1159/000339370"
      },
      {
        "texto": "Kiesner J, Mendle J, Eisenlohr-Moul TA, Pastore M. Cyclical symptom change across the menstrual cycle. Clin Psychol Sci 2016;4(5):882–94. DOI 10.1177/2167702616635031.",
        "url": "https://doi.org/10.1177/2167702616635031"
      },
      {
        "texto": "Kiesner J, Eisenlohr-Moul T, Vidotto G. Affective risk associated with menstrual cycle symptom change. Front Glob Womens Health 2022;3:896924 · PMC9353132.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9353132/"
      },
      {
        "texto": "Doornweerd AM, Gerritsen L. 28 days later: a prospective daily study on psychological well-being across the menstrual cycle and the effects of hormones and oral contraceptives. Psychol Med 2025;55:e107 · PMC12017372.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12017372/"
      },
      {
        "texto": "Jang D, Zhang J, Elfenbein HA. Menstrual cycle effects on cognitive performance: a meta-analysis. PLoS One 2025;20(3):e0318576 · PMC11913300.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11913300/"
      },
      {
        "texto": "Johnston-Robledo I, Chrisler JC. The menstrual mark: menstruation as social stigma. En: Bobel C, et al., eds. The Palgrave Handbook of Critical Menstruation Studies. Palgrave Macmillan; 2020. cap. 17. DOI 10.1007/978-981-15-0614-7_17.",
        "url": "https://doi.org/10.1007/978-981-15-0614-7_17"
      },
      {
        "texto": "Holst AS, Jacques-Aviñó C, Berenguera A, et al., Medina-Perucha L. Experiences of menstrual inequity and menstrual health among women and people who menstruate in the Barcelona area (Spain): a qualitative study. Reprod Health 2022;19(1):45. DOI 10.1186/s12978-022-01354-5 · PMC8857732.",
        "url": "https://doi.org/10.1186/s12978-022-01354-5"
      },
      {
        "texto": "Ussher JM, Perz J. Evaluation of the relative efficacy of a couple cognitive-behaviour therapy (CBT) for Premenstrual Disorders (PMDs), in comparison to one-to-one CBT and a wait list control: a randomized controlled trial. PLoS One 2017;12(4):e0175068. DOI 10.1371/journal.pone.0175068 · PMC5395168.",
        "url": "https://doi.org/10.1371/journal.pone.0175068"
      },
      {
        "texto": "McNulty KL, Elliott-Sale KJ, Dolan E, et al. The effects of menstrual cycle phase on exercise performance in eumenorrheic women: a systematic review and meta-analysis. Sports Med 2020;50(10):1813–27 · PMC7497427.",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7497427/"
      },
      {
        "texto": "NICE Clinical Knowledge Summaries. Premenstrual syndrome, revisado en 09-2024.",
        "url": "https://cks.nice.org.uk/topics/premenstrual-syndrome/"
      },
      {
        "texto": "American College of Obstetricians and Gynecologists. Management of Premenstrual Disorders. Clinical Practice Guideline No. 7, 12-2023.",
        "url": "https://www.acog.org/clinical/clinical-guidance/clinical-practice-guideline/articles/2023/12/management-of-premenstrual-disorders"
      },
      {
        "texto": "American College of Obstetricians and Gynecologists. Premenstrual Syndrome (PMS), FAQ057, revisado en 11-2025.",
        "url": "https://www.acog.org/womens-health/faqs/premenstrual-syndrome"
      },
      {
        "texto": "Ministerio de Sanidad. 024. Línea de atención a la conducta suicida.",
        "url": "https://www.sanidad.gob.es/linea024/home.htm"
      },
      {
        "texto": "Resolución de 4 de junio de 2026 que modifica la atribución del número 024. BOE-A-2026-13201.",
        "url": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-13201"
      },
      {
        "texto": "Comisión Europea. 112 — the EU's emergency phone number.",
        "url": "https://digital-strategy.ec.europa.eu/en/policies/112"
      },
      {
        "texto": "Ministerio de Igualdad. Teléfono 016, 016 online y WhatsApp.",
        "url": "https://violenciagenero.igualdad.gob.es/informacion-3/recursos/telefono016/"
      },
      {
        "texto": "La Moncloa. Teléfono 016: ¿qué es y cómo funciona?, 2026.",
        "url": "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/igualdad/paginas/2026/telefono-016-que-es.aspx"
      }
    ]
  },
  "antes": {
    "titulo": "Antes de la regla",
    "subtitulo": "Síndrome premenstrual y trastorno disfórico premenstrual",
    "bloques": [
      {
        "id": "SPM-01",
        "tipo": "nota",
        "titulo": null,
        "piezas": [
          {
            "p": "Consona ofrece educación general. No diagnostica ni sustituye la atención profesional."
          }
        ]
      },
      {
        "id": "DER-02",
        "tipo": "urgente",
        "titulo": "Si hace falta ayuda ahora",
        "piezas": [
          {
            "p": "Si alguien, sea tu pareja, tú u otra persona, tiene pensamientos de hacerse daño o de suicidio, o no está a salvo, busca ayuda ya. No esperes a otro momento del ciclo."
          },
          {
            "t": "En España:"
          },
          {
            "ul": [
              "**112** · si hay un peligro inmediato para la vida o la salud.",
              "**024** · atención a la conducta suicida: apoyo y orientación, también para familiares y personas allegadas; gratuito, 24 horas. En una emergencia, el 112.",
              "**016** · violencia contra las mujeres; gratuito, confidencial, 24 horas; también por WhatsApp en el 600 000 016. Ante un peligro inmediato, el 112."
            ]
          }
        ]
      },
      {
        "id": "SPM-02",
        "tipo": "texto",
        "titulo": "Introducción",
        "piezas": [
          {
            "p": "En los días previos a la menstruación, algunas mujeres notan cambios en el cuerpo o en el ánimo. Otras no notan ninguno, o los viven de otra manera. Y en una misma mujer pueden variar de un ciclo a otro."
          },
          {
            "p": "Conocer esta variabilidad ayuda a acompañar sin dar nada por supuesto."
          }
        ]
      },
      {
        "id": "SPM-03",
        "tipo": "texto",
        "titulo": "Tres ideas distintas",
        "piezas": [
          {
            "t": "Variabilidad premenstrual"
          },
          {
            "p": "Cambios que algunas mujeres notan antes de la menstruación: por ejemplo, dolor, hinchazón o cansancio; irritabilidad, tristeza o tensión; o cambios en el sueño o el apetito. Pueden ser leves, ir y venir, o no aparecer. Por sí solos no indican una condición clínica."
          },
          {
            "t": "SPM (síndrome premenstrual)"
          },
          {
            "p": "Es un término clínico. Se usa cuando los cambios se repiten ciclo tras ciclo antes de la menstruación, mejoran cuando esta empieza o poco después, desaparecen o casi en los días siguientes y afectan de forma importante a la vida diaria. Solo un profesional sanitario puede valorarlo, y también comprueba que no sea otro problema de salud que empeora antes de la regla."
          },
          {
            "t": "TDPM (trastorno disfórico premenstrual)"
          },
          {
            "p": "Es un término clínico para un trastorno con criterios propios, no solo un síndrome premenstrual más intenso: predominan los cambios emocionales, siguen el mismo patrón y afectan de forma importante al trabajo, los estudios o las relaciones. Es menos frecuente. Para confirmarlo, los profesionales piden un registro diario durante al menos dos ciclos."
          },
          {
            "p": "En inglés se usan las siglas PMS y PMDD. Consona no asigna estos términos a nadie, no muestra criterios clínicos y no convierte ningún dato en una clasificación."
          }
        ]
      },
      {
        "id": "SPM-04",
        "tipo": "texto",
        "titulo": "Lo que el día del ciclo puede y no puede decirte",
        "piezas": [
          {
            "p": "En la pantalla de inicio ves el día del ciclo, contado desde la última regla registrada, y la fase, que es una estimación, junto con información general sobre lo que puede ocurrir en el cuerpo durante esa fase."
          },
          {
            "p": "Esa información sirve para entender mejor el ciclo y tener contexto para conversar. Describe lo que se sabe en general, no lo que le está pasando a tu pareja: no te dice qué siente, qué le pasa ni qué necesita, y no confirma síntomas, su causa ni un diagnóstico."
          },
          {
            "p": "Que se acerque la menstruación tampoco significa síndrome premenstrual. En promedio, el ánimo varía poco a lo largo del ciclo, y muchas mujeres no notan ningún cambio ligado a él. Eso no quita importancia a los cambios que una mujer sí nota. La evidencia científica no permite predecir el ánimo, la concentración o el comportamiento de una mujer a partir de la fase del ciclo menstrual en la que está."
          }
        ]
      },
      {
        "id": "SPM-05",
        "tipo": "texto",
        "titulo": "Antes de atribuirlo al ciclo",
        "piezas": [
          {
            "p": "La imagen de la mujer «premenstrual» irritable o fuera de control es un estereotipo. Se repite en bromas, anuncios y conversaciones, también entre hombres, y por eso parece cierto. Pero cuando se ha estudiado el ánimo día a día sin que las participantes supieran que el estudio trataba del ciclo, ese patrón apenas aparece. Y hace daño: frases como «son las hormonas» quitan valor a lo que una mujer dice o siente, y también llevan a no tomarse en serio un malestar real."
          },
          {
            "p": "Los cambios de ánimo, sueño, energía o concentración pueden tener muchas causas, también ajenas al ciclo: el trabajo, el cansancio, la salud, la propia relación. En los estudios, el ánimo se relacionaba más con la salud, el estrés y el apoyo que con la fase, aunque cada mujer es distinta."
          },
          {
            "p": "Lo que le pasa a tu pareja tiene sus razones, y ella es quien mejor puede contarlas. Tú puedes ayudar escuchando, preguntando y, si ella quiere, pensando juntos qué le vendría bien."
          }
        ]
      },
      {
        "id": "SPM-06",
        "tipo": "texto",
        "titulo": "Sobre las cifras",
        "piezas": [
          {
            "p": "Las cifras publicadas sobre el síndrome premenstrual y el trastorno disfórico premenstrual cambian mucho según el grupo estudiado y el método. Un metaanálisis de 2024 encontró que, en población general y con el diagnóstico confirmado por un registro diario de dos ciclos, el trastorno disfórico premenstrual aparecía en torno al 1,6 % de las mujeres (entre el 1 % y el 2,5 %). Los estudios con diagnóstico provisional dan cifras bastante más altas, y ninguna de estas cifras se puede aplicar a otros grupos."
          },
          {
            "p": "Una media de grupo no dice nada sobre tu pareja."
          }
        ]
      },
      {
        "id": "SPM-07",
        "tipo": "texto",
        "titulo": "Acompañar en consonancia",
        "piezas": [
          {
            "p": "Acompañar no es interpretar. Es preguntar, escuchar la respuesta y respetarla. Puedes preguntarle si en ese momento prefiere compañía, espacio o ayuda con algo concreto, sin forzar la conversación: también puede preferir no hablar."
          },
          {
            "p": "Algunas preguntas que dejan espacio:"
          },
          {
            "ul": [
              "«¿Cómo estás hoy?»",
              "«¿Te apetece compañía, prefieres estar a tu aire o te echo una mano con algo?»",
              "«¿Prefieres que lo hablemos en otro momento?»"
            ]
          },
          {
            "p": "Lo que necesite puede cambiar de un ciclo a otro, o no tener nada que ver con el ciclo. Y también hay una parte que es tuya: cómo respondes, cómo os repartís lo que compartís, sean tareas, planes o tiempo, y cómo cuidas el ambiente cuando estáis juntos."
          }
        ]
      },
      {
        "id": "DER-01",
        "tipo": "profesional",
        "titulo": "Cuándo puede ayudar un profesional",
        "piezas": [
          {
            "p": "Si los cambios preocupan a tu pareja, se repiten, son intensos o le dificultan el día a día —trabajo, estudios, relaciones o descanso—, un profesional sanitario puede valorarlos en contexto. El centro de salud es un buen punto de partida."
          },
          {
            "p": "La decisión de consultar es suya. Lo que puedes hacer es ofrecerle tu apoyo o tu compañía, si los quiere."
          },
          {
            "p": "Si aparece algo grave y repentino, como un dolor muy fuerte, un desmayo o falta de aire, no esperes a la consulta: urgencias o el **112**, sea cual sea el momento del ciclo."
          }
        ]
      },
      {
        "id": "SPM-08",
        "tipo": "fuentes",
        "titulo": "Fuentes",
        "piezas": [
          {
            "p": "Esta información se basa en un estudio realizado en Barcelona sobre el estigma de la menstruación (2022), guías del NICE (Reino Unido, 2024), del Colegio Americano de Obstetras y Ginecólogos (2023 y 2025) y del NHS (2024), un metaanálisis sobre la frecuencia del trastorno disfórico premenstrual (2024), estudios de registro diario del ánimo (2012 a 2021), un metaanálisis sobre el ciclo y las capacidades cognitivas (2025), un estudio sobre lo que piensan los hombres de la menstruación (2017) y un ensayo clínico que incluyó a la pareja en la atención a los síntomas premenstruales intensos (2017). Las referencias completas están disponibles en «Fuentes»."
          }
        ]
      }
    ],
    "referencias": [
      {
        "texto": "Premenstrual syndrome — NICE Clinical Knowledge Summaries (revisado 09-2024)",
        "url": "https://cks.nice.org.uk/topics/premenstrual-syndrome/"
      },
      {
        "texto": "Premenstrual syndrome: How should I diagnose premenstrual syndrome? — NICE CKS (revisado 09-2024)",
        "url": "https://cks.nice.org.uk/topics/premenstrual-syndrome/diagnosis/diagnosis-of-premenstrual-syndrome/"
      },
      {
        "texto": "Management of Premenstrual Disorders, Clinical Practice Guideline No. 7 — ACOG (12-2023)",
        "url": "https://www.acog.org/clinical/clinical-guidance/clinical-practice-guideline/articles/2023/12/management-of-premenstrual-disorders"
      },
      {
        "texto": "What I Wish Everyone Knew About Premenstrual Dysphoric Disorder — ACOG",
        "url": "https://www.acog.org/womens-health/experts-and-stories/the-latest/what-i-wish-everyone-knew-about-premenstrual-dysphoric-disorder"
      },
      {
        "texto": "Premenstrual Syndrome (PMS), FAQ057 — ACOG (revisado 11-2025)",
        "url": "https://www.acog.org/womens-health/faqs/premenstrual-syndrome"
      },
      {
        "texto": "Reilly TJ, et al. The prevalence of premenstrual dysphoric disorder: systematic review and meta-analysis. J Affect Disord 2024;349:534–40 (PMID 38199397)",
        "url": "https://doi.org/10.1016/j.jad.2024.01.066"
      },
      {
        "texto": "PMS (premenstrual syndrome) — NHS (revisado 18-06-2024)",
        "url": "https://www.nhs.uk/conditions/pre-menstrual-syndrome/"
      },
      {
        "texto": "Menstrual cycle effects on cognitive performance: A meta-analysis (2025)",
        "url": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0318576"
      },
      {
        "texto": "Mood and the Menstrual Cycle: A Review of Prospective Data Studies (2012)",
        "url": "https://www.sciencedirect.com/science/article/pii/S1550857912001349"
      },
      {
        "texto": "024. Línea de atención a la conducta suicida — Ministerio de Sanidad (consultado 07-10-2026)",
        "url": "https://www.sanidad.gob.es/linea024/home.htm"
      },
      {
        "texto": "La Línea 024 para la atención a la conducta suicida ha recibido más de 260.000 llamadas en dos años — La Moncloa (10-05-2024)",
        "url": "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/sanidad14/paginas/2024/100524-linea-024.aspx"
      },
      {
        "texto": "BOE-A-2026-13201, Resolución de 4 de junio de 2026 que modifica la atribución del número 024 (consultado 07-10-2026)",
        "url": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-13201"
      },
      {
        "texto": "112 — the EU's emergency phone number — Comisión Europea (consultado 07-10-2026)",
        "url": "https://digital-strategy.ec.europa.eu/en/policies/112"
      },
      {
        "texto": "Teléfono 016, 016 online y WhatsApp — Ministerio de Igualdad (consultado 07-10-2026)",
        "url": "https://violenciagenero.igualdad.gob.es/informacion-3/recursos/telefono016/"
      },
      {
        "texto": "Teléfono 016: ¿qué es y cómo funciona? — La Moncloa (2026)",
        "url": "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/igualdad/paginas/2026/telefono-016-que-es.aspx"
      },
      {
        "texto": "Romans SE, et al. Mood and the menstrual cycle. Psychother Psychosom 2013;82(1):53–60",
        "url": "https://doi.org/10.1159/000339370"
      },
      {
        "texto": "Pierson E, et al. Daily, weekly, seasonal and menstrual cycles in women's mood, behaviour and vital signs. Nat Hum Behav 2021;5:716–25",
        "url": "https://doi.org/10.1038/s41562-020-01046-9"
      },
      {
        "texto": "Kiesner J, et al. Cyclical symptom change across the menstrual cycle. Clin Psychol Sci 2016;4(5):882–94",
        "url": "https://doi.org/10.1177/2167702616635031"
      },
      {
        "texto": "Johnston-Robledo I, Chrisler JC. The menstrual mark: menstruation as social stigma. Palgrave Handbook of Critical Menstruation Studies, 2020",
        "url": "https://doi.org/10.1007/978-981-15-0614-7_17"
      },
      {
        "texto": "Peranovic T, Bentley B. Men and menstruation: a qualitative exploration of beliefs, attitudes and experiences. Sex Roles 2017;77:113–24",
        "url": "https://doi.org/10.1007/s11199-016-0701-3"
      },
      {
        "texto": "Holst AS, et al. Experiences of menstrual inequity and menstrual health among women and people who menstruate in the Barcelona area (Spain): a qualitative study. Reprod Health 2022;19(1):45",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8857732/"
      },
      {
        "texto": "Ussher JM, Perz J. Evaluation of the relative efficacy of a couple cognitive-behaviour therapy (CBT) for Premenstrual Disorders (PMDs), in comparison to one-to-one CBT and a wait list control: a randomized controlled trial. PLoS One 2017;12(4):e0175068",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5395168/"
      }
    ]
  }
}

/** Tarjetas de orientación por fase: [antetítulo, título, párrafos]. */
export const TARJETAS = {
  "menstruacion": [
    [
      "Conocimiento general",
      "Qué pasa en su cuerpo",
      [
        "La menstruación es el sangrado con el que el útero desprende su revestimiento, y su primer día marca el inicio de un nuevo ciclo. Suele durar unos 5 días, aunque cambia de una mujer a otra; en los primeros días, el flujo suele ser mayor.",
        "Puede tener asociados dolor o calambres en algunas mujeres. Saber que tiene la regla no te dice cómo lo está viviendo tu pareja."
      ]
    ],
    [
      "Antiestereotipo",
      "Qué no asumir",
      [
        "Tener la regla no significa estar de mal humor, tener dolor ni necesitar cuidados especiales. Tampoco que todo vaya bien porque no diga nada. Lo que te cuente vale más que cualquier idea previa sobre la regla."
      ]
    ],
    [
      "Comunicación y tu parte",
      "Cómo acompañar",
      [
        "«¿Hay algo que te venga bien hoy, o prefieres que todo siga como siempre?»",
        "Preguntar sin dar por hecho que algo va mal le deja decidir qué contarte.",
        "Si te ha contado que la regla le duele o la cansa, pregúntale qué le ayuda y encárgate tú de algo que suela hacer ella. Si no te ha contado nada, no des por hecho que le pasa algo.",
        "Haz tu parte sin esperar a que te lo pidan y habla de la regla con naturalidad. Los planes siguen en pie, y se mueven si ella lo prefiere."
      ]
    ]
  ],
  "folicular": [
    [
      "Conocimiento general",
      "Qué pasa en su cuerpo",
      [
        "En general, la fase folicular empieza con la menstruación y llega hasta la ovulación. En ella maduran folículos en los ovarios hasta que normalmente uno libera un óvulo. Esos folículos producen hormonas, entre ellas los estrógenos, que vuelven a engrosar el revestimiento del útero. Es la parte del ciclo que más cambia: puede ser bastante más corta o más larga, incluso en la misma mujer.",
        "Una fecha calculada no te dice en qué punto está su ciclo ni cómo se encuentra tu pareja."
      ]
    ],
    [
      "Antiestereotipo",
      "Qué no asumir",
      [
        "Esta parte del ciclo no significa que tu pareja tenga más energía, mejor ánimo o más ganas de hacer planes. Es una idea muy extendida que conviene revisar: la evidencia científica no la respalda, y cada mujer y cada ciclo son distintos."
      ]
    ],
    [
      "Comunicación y tu parte",
      "Cómo acompañar",
      [
        "«¿Cómo te va esta semana? ¿Hay algo que te apetezca que hagamos o que prefieras dejar para otro momento?»",
        "Preguntar por sus planes, y no por su ciclo, abre una conversación sin etiquetas.",
        "Si te ha contado que en algunos momentos del ciclo le van mejor ciertos planes, podéis tenerlo en cuenta al organizaros. Si no, la fecha no te dice nada de sus ganas.",
        "Cuenta tus planes y da tú el primer paso en lo que os toque organizar. Si ella te lo propone, podéis mirar juntos el intervalo previsto de la próxima regla antes de cerrar un plan."
      ]
    ]
  ],
  "ovulatoria": [
    [
      "Conocimiento general",
      "Qué pasa en su cuerpo",
      [
        "La ovulación es el momento en que un ovario libera un óvulo. No es una fase de varios días, sino un hecho puntual cuyo momento cambia de un ciclo a otro. Esta ventana marca un momento aproximado, calculado hacia atrás desde la fecha prevista de la siguiente regla.",
        "Es solo un cálculo: no detecta si la ovulación ha ocurrido ni cuándo, y no sirve para buscar ni para evitar un embarazo."
      ]
    ],
    [
      "Antiestereotipo",
      "Qué no asumir",
      [
        "Que la app marque esta ventana no dice nada de cómo se siente tu pareja, de lo que quiere ni de cómo está vuestra relación. Es una fecha calculada, no algo que le esté pasando ni una señal para actuar."
      ]
    ],
    [
      "Comunicación y tu parte",
      "Cómo acompañar",
      [
        "«¿Cómo te encuentras hoy? ¿Hay algo en lo que te pueda echar una mano?»",
        "Lo que te cuente dice mucho más que cualquier fecha del calendario.",
        "Si te ha contado que a mitad de ciclo a veces se encuentra peor, pregúntale si quiere cambiar algo de lo que teníais previsto. Si no, la ventana no te dice cómo está.",
        "Mantén tus compromisos y tu parte de las tareas, como cualquier otra semana."
      ]
    ]
  ],
  "lutea": [
    [
      "Conocimiento general",
      "Qué pasa en su cuerpo",
      [
        "En general, la fase lútea va desde la ovulación hasta la siguiente menstruación. El folículo que liberó el óvulo se transforma en el cuerpo lúteo, que produce sobre todo progesterona: prepara el revestimiento del útero por si hubiera un embarazo. Si no lo hay, bajan las hormonas y empieza la menstruación. Es la parte del ciclo cuya duración menos cambia, aunque también varía.",
        "Hacia el final de esta fase, algunas mujeres notan cambios físicos o de ánimo, y otras no. Una fecha calculada no confirma que haya habido ovulación ni te dice cómo se encuentra tu pareja."
      ]
    ],
    [
      "Antiestereotipo",
      "Qué no asumir",
      [
        "Que se acerque la regla no explica cómo se siente tu pareja, qué necesita ni cómo quiere que actúes. Atribuir un enfado o una tensión al ciclo resta valor a lo que te dice: preguntar funciona mejor que suponer."
      ]
    ],
    [
      "Comunicación y tu parte",
      "Cómo acompañar",
      [
        "«¿Cómo estás hoy? ¿Hay algo que prefieras que tenga en cuenta?»",
        "Una pregunta abierta deja espacio para escuchar sin dar nada por hecho. Si prefiere no hablar, también es una respuesta.",
        "Si te ha contado que los días antes de la regla nota cambios, del cuerpo o del ánimo, pregúntale qué le viene bien esos días en lugar de suponerlo. Si no te ha contado nada, la cercanía de la regla no te dice cómo está.",
        "Por lo demás, como cualquier otra semana: organiza tus propias responsabilidades, comunica tus planes con claridad y deja margen para ajustar la logística si tu pareja lo pide."
      ]
    ]
  ]
}
