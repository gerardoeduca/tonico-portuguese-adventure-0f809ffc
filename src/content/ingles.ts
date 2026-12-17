export type EnglishExercise =
  | { type: "mc"; prompt: string; options: string[]; answer: number | string; rule: string }
  | { type: "text"; prompt: string; answer: string[]; rule: string; placeholder?: string };

export type EnglishModule = {
  id: number;
  slug: string;
  short: string;
  title: string;
  summary: string;
  sections: { title: string; body?: string; formula?: string[]; table?: { head: string[]; rows: string[][] }; examples?: { aff: string[][]; neg: string[][]; int: string[][] }; alert?: string }[];
  exercises: EnglishExercise[];
};

export const englishModules: EnglishModule[] = [
  {
    "id": 1,
    "slug": "tiempos-simples",
    "short": "Tiempos Simples",
    "title": "Tiempos Simples (Presente y Pasado) & 3ª Persona",
    "summary": "DO/DOES, DID, retorno al verbo base y la matriz ortográfica de la 3ª persona.",
    "sections": [
      {
        "title": "Presente Simple con verbos de acción",
        "body": "Expresa hábitos, rutinas, hechos generales y verdades absolutas. Los auxiliares DO / DOES solo aparecen en oraciones negativas e interrogativas; en afirmativo no se escriben.",
        "formula": [
          "(+) Sujeto + Verbo (+ -s/-es/-ies con He/She/It) + Complemento",
          "(−) Sujeto + DON'T / DOESN'T + Verbo BASE + Complemento",
          "(?) DO / DOES + Sujeto + Verbo BASE + Complemento ?"
        ],
        "table": {
          "head": [
            "Pronombre",
            "Afirmativo",
            "Negativo",
            "Interrogativo"
          ],
          "rows": [
            [
              "I",
              "I work",
              "I don't work",
              "Do I work?"
            ],
            [
              "You",
              "You work",
              "You don't work",
              "Do you work?"
            ],
            [
              "He / She / It",
              "She works",
              "She doesn't work",
              "Does she work?"
            ],
            [
              "We",
              "We work",
              "We don't work",
              "Do we work?"
            ],
            [
              "They",
              "They work",
              "They don't work",
              "Do they work?"
            ]
          ]
        },
        "examples": {
          "aff": [
            [
              "She works at an international hospital.",
              "Ella trabaja en un hospital internacional."
            ],
            [
              "We live in a quiet neighborhood.",
              "Nosotros vivimos en un barrio tranquilo."
            ]
          ],
          "neg": [
            [
              "He doesn't speak French fluently.",
              "Él no habla francés con fluidez."
            ],
            [
              "They don't live near the campus.",
              "Ellos no viven cerca del campus."
            ]
          ],
          "int": [
            [
              "Does he drive to work?",
              "¿Conduce él al trabajo?"
            ],
            [
              "Do you understand the assignment rules?",
              "¿Entiendes las reglas de la tarea?"
            ]
          ]
        },
        "alert": "Regla de Oro: en negativo e interrogativo el auxiliar DOES absorbe la -s. ❌ She doesn't works → ✅ She doesn't work."
      },
      {
        "title": "Matriz ortográfica de la 3ª persona (He, She, It)",
        "table": {
          "head": [
            "Regla",
            "Condición",
            "Cambio",
            "Ejemplos"
          ],
          "rows": [
            [
              "General",
              "La mayoría de verbos",
              "+ -s",
              "work → works, read → reads"
            ],
            [
              "Terminaciones especiales",
              "-o, -sh, -ch, -s, -x, -z",
              "+ -es",
              "go → goes, watch → watches, fix → fixes, buzz → buzzes"
            ],
            [
              "Consonante + Y",
              "Consonante antes de -y",
              "y → -ies",
              "study → studies, fly → flies, cry → cries"
            ],
            [
              "Vocal + Y",
              "Vocal antes de -y",
              "+ -s",
              "play → plays, buy → buys, enjoy → enjoys"
            ],
            [
              "Irregular",
              "HAVE",
              "→ HAS",
              "He has a car. / It has four legs."
            ]
          ]
        }
      },
      {
        "title": "Pasado Simple con DID",
        "body": "Expresa acciones terminadas en el pasado. DID sirve para todas las personas. En afirmativo se usa el verbo en pasado (-ed o irregular); en negativo e interrogativo el verbo regresa a su forma base.",
        "formula": [
          "(+) Sujeto + Verbo en pasado (-ed / irregular)",
          "(−) Sujeto + DIDN'T + Verbo BASE",
          "(?) DID + Sujeto + Verbo BASE ?"
        ],
        "examples": {
          "aff": [
            [
              "I visited my grandparents last weekend.",
              "Visité a mis abuelos el fin de semana pasado."
            ],
            [
              "She went to Toronto in 2022.",
              "Ella fue a Toronto en 2022."
            ]
          ],
          "neg": [
            [
              "They didn't finish the project.",
              "Ellos no terminaron el proyecto."
            ],
            [
              "He didn't go to class yesterday.",
              "Él no fue a clase ayer."
            ]
          ],
          "int": [
            [
              "Did you study for the test?",
              "¿Estudiaste para el examen?"
            ],
            [
              "Did she call you last night?",
              "¿Te llamó ella anoche?"
            ]
          ]
        },
        "alert": "Alerta de examen: ❌ Did you went? → ✅ Did you go? DID ya marca el pasado."
      }
    ],
    "exercises": [
      {
        "type": "mc",
        "prompt": "My sister ___ in a bank.",
        "options": [
          "work",
          "works",
          "working",
          "does work"
        ],
        "answer": "works",
        "rule": "Afirmativo con He/She/It: el verbo lleva -s."
      },
      {
        "type": "mc",
        "prompt": "He ___ like coffee.",
        "options": [
          "don't",
          "doesn't",
          "didn't likes",
          "not"
        ],
        "answer": "doesn't",
        "rule": "Con He/She/It en negativo presente se usa DOESN'T + verbo base."
      },
      {
        "type": "mc",
        "prompt": "___ they play soccer on Saturdays?",
        "options": [
          "Does",
          "Do",
          "Are",
          "Is"
        ],
        "answer": "Do",
        "rule": "They usa el auxiliar DO en preguntas."
      },
      {
        "type": "mc",
        "prompt": "Did you ___ the email yesterday?",
        "options": [
          "sent",
          "send",
          "sends",
          "sending"
        ],
        "answer": "send",
        "rule": "Después de DID el verbo vuelve a su forma base."
      },
      {
        "type": "mc",
        "prompt": "She ___ English every night.",
        "options": [
          "studys",
          "studies",
          "studyes",
          "study"
        ],
        "answer": "studies",
        "rule": "Consonante + Y → cambia la y por -ies."
      },
      {
        "type": "mc",
        "prompt": "My brother ___ two cats.",
        "options": [
          "have",
          "haves",
          "has",
          "having"
        ],
        "answer": "has",
        "rule": "HAVE es irregular en 3ª persona: HAS."
      },
      {
        "type": "text",
        "prompt": "Escribe la 3ª persona de WATCH: She ___ TV.",
        "answer": [
          "watches"
        ],
        "rule": "Verbos en -ch añaden -es."
      },
      {
        "type": "text",
        "prompt": "Escribe la 3ª persona de PLAY: He ___ guitar.",
        "answer": [
          "plays"
        ],
        "rule": "Vocal + Y solo añade -s (no -ies)."
      },
      {
        "type": "text",
        "prompt": "Completa en negativo pasado: They ___ (not / go) to the party.",
        "answer": [
          "didn't go",
          "did not go"
        ],
        "rule": "Negativo pasado: DIDN'T + verbo base."
      },
      {
        "type": "text",
        "prompt": "Completa la pregunta: ___ she speak French? (presente)",
        "answer": [
          "does"
        ],
        "rule": "Pregunta con She en presente: DOES + sujeto + verbo base."
      }
    ]
  },
  {
    "id": 2,
    "slug": "pronunciacion-ed",
    "short": "Pronunciación -ED",
    "title": "Pronunciación Fonética (-ED) y Test Vocal",
    "summary": "Los tres sonidos /ɪd/, /t/ y /d/ y el test de vibración de las cuerdas vocales.",
    "sections": [
      {
        "title": "Los tres sonidos del -ED",
        "body": "La terminación -ed de los verbos regulares en pasado NO siempre suena igual. El sonido depende del último SONIDO (no letra) del verbo base.",
        "table": {
          "head": [
            "Sonido",
            "Cuándo",
            "Ejemplos"
          ],
          "rows": [
            [
              "/ɪd/ (sílaba extra)",
              "El verbo termina en sonido /t/ o /d/",
              "wanted, needed, visited, decided, started"
            ],
            [
              "/t/",
              "Termina en sonido SORDO: /p/, /k/, /f/, /s/, /ʃ/ (sh), /tʃ/ (ch), /ks/ (x)",
              "stopped, worked, laughed, missed, washed, watched, fixed"
            ],
            [
              "/d/",
              "Termina en sonido SONORO (vocales y consonantes como /b/, /g/, /l/, /m/, /n/, /v/, /z/, /r/)",
              "played, lived, called, cleaned, opened, robbed"
            ]
          ]
        }
      },
      {
        "title": "Test Físico de Vibración de las Cuerdas Vocales",
        "body": "Coloca dos dedos sobre tu garganta y pronuncia SOLO el último sonido del verbo base (sin vocal de apoyo). Si sientes vibración → el sonido es SONORO → -ed suena /d/. Si solo sale aire, sin vibración → es SORDO → -ed suena /t/. Si el verbo termina en /t/ o /d/ → se agrega una sílaba: /ɪd/.",
        "formula": [
          "¿Termina en /t/ o /d/? → /ɪd/",
          "¿No vibra la garganta? → /t/",
          "¿Vibra la garganta? → /d/"
        ],
        "examples": {
          "aff": [
            [
              "She worked /wɜːrkt/ all day.",
              "Ella trabajó todo el día."
            ],
            [
              "We wanted /ˈwɒntɪd/ a break.",
              "Queríamos un descanso."
            ]
          ],
          "neg": [
            [
              "He didn't play /pleɪ/ yesterday.",
              "Él no jugó ayer (verbo base: sin -ed)."
            ],
            [
              "They didn't need help.",
              "Ellos no necesitaron ayuda."
            ]
          ],
          "int": [
            [
              "Did you call your mom?",
              "¿Llamaste a tu mamá?"
            ],
            [
              "Did she wash the car?",
              "¿Lavó ella el carro?"
            ]
          ]
        },
        "alert": "Alerta de examen: en negativo e interrogativo NO hay -ed, por lo tanto no hay sonido que pronunciar."
      }
    ],
    "exercises": [
      {
        "type": "mc",
        "prompt": "WANTED",
        "options": [
          "/ɪd/",
          "/t/",
          "/d/"
        ],
        "answer": "/ɪd/",
        "rule": "Termina en /t/ → se añade una sílaba /ɪd/."
      },
      {
        "type": "mc",
        "prompt": "WORKED",
        "options": [
          "/ɪd/",
          "/t/",
          "/d/"
        ],
        "answer": "/t/",
        "rule": "/k/ es sordo (no vibra) → /t/."
      },
      {
        "type": "mc",
        "prompt": "PLAYED",
        "options": [
          "/ɪd/",
          "/t/",
          "/d/"
        ],
        "answer": "/d/",
        "rule": "Termina en sonido vocálico, que es sonoro → /d/."
      },
      {
        "type": "mc",
        "prompt": "NEEDED",
        "options": [
          "/ɪd/",
          "/t/",
          "/d/"
        ],
        "answer": "/ɪd/",
        "rule": "Termina en /d/ → /ɪd/."
      },
      {
        "type": "mc",
        "prompt": "WATCHED",
        "options": [
          "/ɪd/",
          "/t/",
          "/d/"
        ],
        "answer": "/t/",
        "rule": "/tʃ/ (ch) es sordo → /t/."
      },
      {
        "type": "mc",
        "prompt": "LIVED",
        "options": [
          "/ɪd/",
          "/t/",
          "/d/"
        ],
        "answer": "/d/",
        "rule": "/v/ es sonoro (vibra) → /d/."
      },
      {
        "type": "mc",
        "prompt": "STOPPED",
        "options": [
          "/ɪd/",
          "/t/",
          "/d/"
        ],
        "answer": "/t/",
        "rule": "/p/ es sordo → /t/."
      },
      {
        "type": "mc",
        "prompt": "DECIDED",
        "options": [
          "/ɪd/",
          "/t/",
          "/d/"
        ],
        "answer": "/ɪd/",
        "rule": "Termina en /d/ → /ɪd/."
      },
      {
        "type": "mc",
        "prompt": "CLEANED",
        "options": [
          "/ɪd/",
          "/t/",
          "/d/"
        ],
        "answer": "/d/",
        "rule": "/n/ es sonoro → /d/."
      },
      {
        "type": "mc",
        "prompt": "LAUGHED",
        "options": [
          "/ɪd/",
          "/t/",
          "/d/"
        ],
        "answer": "/t/",
        "rule": "'gh' suena /f/, sordo → /t/. Cuenta el SONIDO, no la letra."
      }
    ]
  },
  {
    "id": 3,
    "slug": "progresivos-ing",
    "short": "Progresivos & -ING",
    "title": "Tiempos Progresivos & Las 5 Reglas del -ING",
    "summary": "AM/IS/ARE y WAS/WERE + -ING, regla C-V-C y excepciones W, X, Y, Z.",
    "sections": [
      {
        "title": "Presente y Pasado Progresivo",
        "body": "El Presente Progresivo describe acciones en curso ahora mismo o temporales. El Pasado Progresivo describe acciones que estaban en curso en un momento del pasado.",
        "formula": [
          "Presente: Sujeto + AM / IS / ARE (+ NOT) + Verbo-ING",
          "Pasado: Sujeto + WAS / WERE (+ NOT) + Verbo-ING",
          "(?) AM/IS/ARE o WAS/WERE + Sujeto + Verbo-ING ?"
        ],
        "table": {
          "head": [
            "Pronombre",
            "Presente",
            "Pasado"
          ],
          "rows": [
            [
              "I",
              "am working",
              "was working"
            ],
            [
              "You / We / They",
              "are working",
              "were working"
            ],
            [
              "He / She / It",
              "is working",
              "was working"
            ]
          ]
        },
        "examples": {
          "aff": [
            [
              "I am studying for my exam right now.",
              "Estoy estudiando para mi examen ahora mismo."
            ],
            [
              "They were playing soccer at 5 p.m.",
              "Ellos estaban jugando fútbol a las 5 p.m."
            ]
          ],
          "neg": [
            [
              "She isn't watching TV.",
              "Ella no está viendo televisión."
            ],
            [
              "We weren't sleeping.",
              "No estábamos durmiendo."
            ]
          ],
          "int": [
            [
              "Are you listening to me?",
              "¿Me estás escuchando?"
            ],
            [
              "Was he driving fast?",
              "¿Estaba él conduciendo rápido?"
            ]
          ]
        }
      },
      {
        "title": "Las 5 reglas ortográficas del -ING",
        "table": {
          "head": [
            "#",
            "Regla",
            "Ejemplos"
          ],
          "rows": [
            [
              "1",
              "General: añadir -ing",
              "read → reading, work → working"
            ],
            [
              "2",
              "Termina en -e muda: quitar la -e",
              "make → making, write → writing (pero see → seeing)"
            ],
            [
              "3",
              "Termina en -ie: cambiar por -y",
              "lie → lying, die → dying, tie → tying"
            ],
            [
              "4",
              "C-V-C con sílaba tónica final: duplicar la última consonante",
              "run → running, stop → stopping, begin → beginning (pero visit → visiting, tónica en 1ª sílaba)"
            ],
            [
              "5",
              "Excepción W, X, Y: JAMÁS se duplican",
              "show → showing, fix → fixing, play → playing"
            ]
          ]
        },
        "alert": "La Z NO es excepción: sí se duplica tras vocal corta → quiz → quizzing, buzz → buzzing (buzz ya termina en doble z)."
      }
    ],
    "exercises": [
      {
        "type": "text",
        "prompt": "RUN → ___",
        "answer": [
          "running"
        ],
        "rule": "C-V-C monosílabo: se duplica la consonante final."
      },
      {
        "type": "text",
        "prompt": "MAKE → ___",
        "answer": [
          "making"
        ],
        "rule": "Termina en -e muda: se elimina la -e."
      },
      {
        "type": "text",
        "prompt": "LIE → ___",
        "answer": [
          "lying"
        ],
        "rule": "-ie cambia a -y antes de -ing."
      },
      {
        "type": "text",
        "prompt": "FIX → ___",
        "answer": [
          "fixing"
        ],
        "rule": "La X jamás se duplica."
      },
      {
        "type": "text",
        "prompt": "SHOW → ___",
        "answer": [
          "showing"
        ],
        "rule": "La W jamás se duplica."
      },
      {
        "type": "text",
        "prompt": "PLAY → ___",
        "answer": [
          "playing"
        ],
        "rule": "La Y jamás se duplica."
      },
      {
        "type": "text",
        "prompt": "QUIZ → ___",
        "answer": [
          "quizzing"
        ],
        "rule": "La Z sí se duplica tras vocal corta en C-V-C: quizzing."
      },
      {
        "type": "text",
        "prompt": "BEGIN → ___",
        "answer": [
          "beginning"
        ],
        "rule": "C-V-C con sílaba tónica final (be-GIN): se duplica."
      },
      {
        "type": "text",
        "prompt": "VISIT → ___",
        "answer": [
          "visiting"
        ],
        "rule": "La sílaba tónica es la primera (VIS-it): no se duplica."
      },
      {
        "type": "mc",
        "prompt": "They ___ dinner when I arrived.",
        "options": [
          "was having",
          "were having",
          "are have",
          "having"
        ],
        "answer": "were having",
        "rule": "They + WERE + -ING en pasado progresivo."
      }
    ]
  },
  {
    "id": 4,
    "slug": "estaticos-dinamicos",
    "short": "Estáticos vs Dinámicos",
    "title": "Verbos Estáticos vs. Dinámicos & Expresiones de Urgencia",
    "summary": "Estados vs. acciones, las 4 categorías estáticas y fórmulas de urgencia.",
    "sections": [
      {
        "title": "Estados vs. Acciones",
        "body": "Los verbos DINÁMICOS describen acciones con inicio y fin (run, eat, write) y pueden usarse en progresivo. Los verbos ESTÁTICOS describen estados, pensamientos, emociones o posesión y NO se usan en forma -ING.",
        "table": {
          "head": [
            "Categoría",
            "Verbos estáticos"
          ],
          "rows": [
            [
              "Cognición (mente)",
              "know, understand, believe, remember, mean"
            ],
            [
              "Emoción (sentimientos)",
              "love, hate, like, want, need, prefer"
            ],
            [
              "Posesión",
              "have (poseer), own, belong, possess"
            ],
            [
              "Percepción (sentidos)",
              "see, hear, smell, taste, seem"
            ]
          ]
        },
        "examples": {
          "aff": [
            [
              "I understand the lesson.",
              "Entiendo la lección."
            ],
            [
              "She needs a new laptop.",
              "Ella necesita una laptop nueva."
            ]
          ],
          "neg": [
            [
              "I don't know the answer.",
              "No sé la respuesta."
            ],
            [
              "He doesn't own a car.",
              "Él no tiene (posee) un carro."
            ]
          ],
          "int": [
            [
              "Do you believe me?",
              "¿Me crees?"
            ],
            [
              "Does this bag belong to you?",
              "¿Te pertenece esta bolsa?"
            ]
          ]
        },
        "alert": "Prohibido en examen: ❌ I am needing / ❌ I am understanding → ✅ I need / ✅ I understand."
      },
      {
        "title": "Expresiones de urgencia (sin progresivo)",
        "body": "Para expresar una necesidad intensa e inmediata NO se usa 'needing'. Se refuerza con adverbios o con el modal COULD.",
        "formula": [
          "I really need + sustantivo / to + verbo",
          "I could really use + sustantivo + right now"
        ],
        "examples": {
          "aff": [
            [
              "I really need a coffee.",
              "De verdad necesito un café."
            ],
            [
              "I could really use a coffee right now.",
              "Me vendría muy bien un café ahora mismo."
            ]
          ],
          "neg": [
            [
              "I don't really need help.",
              "Realmente no necesito ayuda."
            ],
            [
              "I don't need anything right now.",
              "No necesito nada ahora mismo."
            ]
          ],
          "int": [
            [
              "Do you really need it now?",
              "¿De verdad lo necesitas ahora?"
            ],
            [
              "Could you use some help?",
              "¿Te vendría bien algo de ayuda?"
            ]
          ]
        }
      }
    ],
    "exercises": [
      {
        "type": "mc",
        "prompt": "Tarjeta: KNOW",
        "options": [
          "Estático",
          "Dinámico"
        ],
        "answer": "Estático",
        "rule": "Cognición: estado mental."
      },
      {
        "type": "mc",
        "prompt": "Tarjeta: RUN",
        "options": [
          "Estático",
          "Dinámico"
        ],
        "answer": "Dinámico",
        "rule": "Acción física con inicio y fin."
      },
      {
        "type": "mc",
        "prompt": "Tarjeta: LOVE",
        "options": [
          "Estático",
          "Dinámico"
        ],
        "answer": "Estático",
        "rule": "Emoción."
      },
      {
        "type": "mc",
        "prompt": "Tarjeta: WRITE",
        "options": [
          "Estático",
          "Dinámico"
        ],
        "answer": "Dinámico",
        "rule": "Acción."
      },
      {
        "type": "mc",
        "prompt": "Tarjeta: OWN",
        "options": [
          "Estático",
          "Dinámico"
        ],
        "answer": "Estático",
        "rule": "Posesión."
      },
      {
        "type": "mc",
        "prompt": "Tarjeta: NEED",
        "options": [
          "Estático",
          "Dinámico"
        ],
        "answer": "Estático",
        "rule": "Emoción/necesidad: nunca 'needing'."
      },
      {
        "type": "mc",
        "prompt": "Tarjeta: COOK",
        "options": [
          "Estático",
          "Dinámico"
        ],
        "answer": "Dinámico",
        "rule": "Acción."
      },
      {
        "type": "mc",
        "prompt": "Tarjeta: BELONG",
        "options": [
          "Estático",
          "Dinámico"
        ],
        "answer": "Estático",
        "rule": "Posesión."
      },
      {
        "type": "mc",
        "prompt": "¿Cuál es correcta?",
        "options": [
          "I am needing a coffee.",
          "I could really use a coffee right now.",
          "I am understanding you."
        ],
        "answer": "I could really use a coffee right now.",
        "rule": "La urgencia se expresa con 'could really use' o 'really need', nunca con -ing."
      },
      {
        "type": "mc",
        "prompt": "¿Cuál es correcta?",
        "options": [
          "She is knowing the answer.",
          "She knows the answer.",
          "She know the answer."
        ],
        "answer": "She knows the answer.",
        "rule": "KNOW es estático: presente simple + -s con She."
      }
    ]
  },
  {
    "id": 5,
    "slug": "verbos-duales",
    "short": "Verbos Duales",
    "title": "Verbos Duales: HAVE, THINK, SEE, TASTE",
    "summary": "Mismo verbo, dos significados: estado (simple) vs. acción (progresivo).",
    "sections": [
      {
        "title": "Comparativa simple vs. progresivo",
        "body": "Algunos verbos son estáticos con un significado y dinámicos con otro. Si expresan una ACCIÓN, sí aceptan -ING.",
        "table": {
          "head": [
            "Verbo",
            "Estado (simple)",
            "Acción (progresivo)"
          ],
          "rows": [
            [
              "HAVE",
              "I have a car. (poseer)",
              "I'm having lunch. (comer / experimentar)"
            ],
            [
              "THINK",
              "I think it's true. (opinar)",
              "I'm thinking about you. (reflexionar)"
            ],
            [
              "SEE",
              "I see the mountain. (percibir)",
              "I'm seeing the doctor. (reunirse / salir con)"
            ],
            [
              "TASTE",
              "The soup tastes good. (tener sabor)",
              "The chef is tasting the soup. (probar)"
            ]
          ]
        },
        "examples": {
          "aff": [
            [
              "We are having a great time.",
              "La estamos pasando muy bien."
            ],
            [
              "She thinks English is easy.",
              "Ella cree que el inglés es fácil."
            ]
          ],
          "neg": [
            [
              "He isn't seeing anyone now.",
              "Él no está saliendo con nadie ahora."
            ],
            [
              "This cake doesn't taste sweet.",
              "Este pastel no sabe dulce."
            ]
          ],
          "int": [
            [
              "What are you thinking about?",
              "¿En qué estás pensando?"
            ],
            [
              "Do you have a pen?",
              "¿Tienes un bolígrafo?"
            ]
          ]
        },
        "alert": "Pregunta clave: ¿es un estado/opinión/posesión → simple; o una acción en curso → progresivo?"
      }
    ],
    "exercises": [
      {
        "type": "mc",
        "prompt": "I ___ two brothers.",
        "options": [
          "have",
          "am having"
        ],
        "answer": "have",
        "rule": "HAVE = poseer → estático."
      },
      {
        "type": "mc",
        "prompt": "Shh! We ___ dinner.",
        "options": [
          "have",
          "are having"
        ],
        "answer": "are having",
        "rule": "HAVE = comer (acción) → progresivo."
      },
      {
        "type": "mc",
        "prompt": "I ___ this movie is boring.",
        "options": [
          "think",
          "am thinking"
        ],
        "answer": "think",
        "rule": "THINK = opinión → estático."
      },
      {
        "type": "mc",
        "prompt": "She ___ about moving to Canada.",
        "options": [
          "thinks",
          "is thinking"
        ],
        "answer": "is thinking",
        "rule": "THINK = reflexionar → progresivo."
      },
      {
        "type": "mc",
        "prompt": "I ___ the doctor at 3 p.m. today.",
        "options": [
          "see",
          "am seeing"
        ],
        "answer": "am seeing",
        "rule": "SEE = reunirse con → progresivo."
      },
      {
        "type": "mc",
        "prompt": "I ___ a bird on the roof.",
        "options": [
          "see",
          "am seeing"
        ],
        "answer": "see",
        "rule": "SEE = percibir con la vista → estático."
      },
      {
        "type": "mc",
        "prompt": "This soup ___ delicious.",
        "options": [
          "tastes",
          "is tasting"
        ],
        "answer": "tastes",
        "rule": "TASTE = tener sabor → estático."
      },
      {
        "type": "mc",
        "prompt": "The chef ___ the sauce.",
        "options": [
          "tastes",
          "is tasting"
        ],
        "answer": "is tasting",
        "rule": "TASTE = probar (acción) → progresivo."
      }
    ]
  },
  {
    "id": 6,
    "slug": "when-while",
    "short": "WHEN vs WHILE",
    "title": "Conectores Gramaticales: WHEN vs. WHILE",
    "summary": "Simultaneidad e interrupciones en el pasado.",
    "sections": [
      {
        "title": "Interrupción y simultaneidad",
        "body": "WHILE (mientras) introduce la acción LARGA en curso → Pasado Progresivo. WHEN (cuando) introduce la acción CORTA que interrumpe → Pasado Simple. Dos acciones largas simultáneas se unen con WHILE + progresivo en ambas.",
        "formula": [
          "Interrupción: Pasado Progresivo + WHEN + Pasado Simple",
          "Interrupción: WHILE + Pasado Progresivo, Pasado Simple",
          "Simultaneidad: WHILE + Pasado Progresivo, Pasado Progresivo"
        ],
        "examples": {
          "aff": [
            [
              "I was cooking when the phone rang.",
              "Estaba cocinando cuando sonó el teléfono."
            ],
            [
              "While she was reading, he was cleaning.",
              "Mientras ella leía, él limpiaba."
            ]
          ],
          "neg": [
            [
              "I wasn't sleeping when you called.",
              "No estaba durmiendo cuando llamaste."
            ],
            [
              "While we were studying, they weren't helping.",
              "Mientras estudiábamos, ellos no ayudaban."
            ]
          ],
          "int": [
            [
              "What were you doing when the lights went out?",
              "¿Qué hacías cuando se fue la luz?"
            ],
            [
              "Were you driving while it was raining?",
              "¿Conducías mientras llovía?"
            ]
          ]
        },
        "alert": "Si hay coma: con la cláusula de WHEN/WHILE al inicio de la oración se escribe coma."
      }
    ],
    "exercises": [
      {
        "type": "mc",
        "prompt": "I was walking home ___ it started to rain.",
        "options": [
          "when",
          "while"
        ],
        "answer": "when",
        "rule": "Acción corta que interrumpe → WHEN + pasado simple."
      },
      {
        "type": "mc",
        "prompt": "___ I was studying, my brother was playing.",
        "options": [
          "When",
          "While"
        ],
        "answer": "While",
        "rule": "Dos acciones largas simultáneas → WHILE."
      },
      {
        "type": "mc",
        "prompt": "She ___ a shower when the doorbell rang.",
        "options": [
          "took",
          "was taking"
        ],
        "answer": "was taking",
        "rule": "La acción larga interrumpida va en pasado progresivo."
      },
      {
        "type": "mc",
        "prompt": "While they were watching TV, the power ___ out.",
        "options": [
          "went",
          "was going"
        ],
        "answer": "went",
        "rule": "La interrupción corta va en pasado simple."
      },
      {
        "type": "mc",
        "prompt": "___ he arrived, we were having dinner.",
        "options": [
          "When",
          "While"
        ],
        "answer": "When",
        "rule": "'arrived' es acción corta → WHEN."
      },
      {
        "type": "mc",
        "prompt": "While I ___, I listened to music.",
        "options": [
          "ran",
          "was running"
        ],
        "answer": "was running",
        "rule": "WHILE introduce la acción larga → progresivo."
      }
    ]
  },
  {
    "id": 7,
    "slug": "losing-my-religion",
    "short": "Análisis de Canción",
    "title": "Análisis de Canción: 'Losing My Religion' (R.E.M.)",
    "summary": "Sentido figurado vs. traducciones literales erróneas.",
    "sections": [
      {
        "title": "La expresión del título",
        "body": "'Losing my religion' es una expresión del sur de EE. UU. que significa perder la paciencia o estar al borde de perder el control. NO trata de perder la fe religiosa. Traducirla literalmente es el error más común.",
        "alert": "Trampa de examen: 'Losing my religion' ≠ 'Perdiendo mi religión' → ✅ 'Perdiendo el control / la paciencia'."
      },
      {
        "title": "Frases clave: literal vs. figurado",
        "table": {
          "head": [
            "Frase original",
            "Traducción literal (❌)",
            "Sentido real (✅)"
          ],
          "rows": [
            [
              "Losing my religion",
              "Perdiendo mi religión",
              "Perdiendo el control / la paciencia"
            ],
            [
              "That's me in the spotlight",
              "Ese soy yo en el foco de luz",
              "Ese soy yo en el centro de todas las miradas"
            ],
            [
              "The distance in your eyes",
              "La distancia en tus ojos",
              "La frialdad / indiferencia en tu mirada"
            ],
            [
              "I set it up",
              "Lo levanté / Lo armé",
              "Lo preparé todo / dejé el terreno listo"
            ],
            [
              "Trying to keep up with you",
              "Intentando mantener arriba contigo",
              "Intentando seguirte el ritmo"
            ],
            [
              "Keep an eye on you",
              "Mantener un ojo en ti",
              "No quitarte el ojo de encima / estar pendiente"
            ],
            [
              "The hint of the century",
              "La pista del siglo",
              "La indirecta del siglo"
            ],
            [
              "Brought me to my knees",
              "Me trajo a mis rodillas",
              "Me puso de rodillas / me derrotó"
            ]
          ]
        }
      },
      {
        "title": "Gramática presente en la canción",
        "body": "La canción permite repasar varios tiempos: Presente Perfecto ('I've said too much' / 'I haven't said enough'), Presente Progresivo ('I'm choosing my confessions') y Pasado Simple ('I thought that I heard you laughing').",
        "examples": {
          "aff": [
            [
              "I've said too much.",
              "He dicho demasiado."
            ],
            [
              "I thought that I heard you sing.",
              "Pensé que te había oído cantar."
            ]
          ],
          "neg": [
            [
              "I haven't said enough.",
              "No he dicho lo suficiente."
            ],
            [
              "I don't know if I can do it.",
              "No sé si podré hacerlo."
            ]
          ],
          "int": [
            [
              "What if all these fantasies come flailing around?",
              "¿Y si todas estas fantasías se vienen abajo?"
            ],
            [
              "Did I say too much?",
              "¿Dije demasiado?"
            ]
          ]
        }
      }
    ],
    "exercises": [
      {
        "type": "mc",
        "prompt": "'Losing my religion' significa:",
        "options": [
          "Perder mi fe",
          "Perder el control / la paciencia",
          "Cambiar de religión"
        ],
        "answer": "Perder el control / la paciencia",
        "rule": "Es un modismo sureño: la traducción literal es errónea."
      },
      {
        "type": "mc",
        "prompt": "'Trying to keep up with you':",
        "options": [
          "Intentando seguirte el ritmo",
          "Intentando mantenerte arriba"
        ],
        "answer": "Intentando seguirte el ritmo",
        "rule": "'Keep up with' = mantener el ritmo de alguien."
      },
      {
        "type": "mc",
        "prompt": "'The hint of the century':",
        "options": [
          "La pista del siglo",
          "La indirecta del siglo"
        ],
        "answer": "La indirecta del siglo",
        "rule": "En contexto emocional 'hint' es una insinuación o indirecta."
      },
      {
        "type": "mc",
        "prompt": "'That's me in the spotlight':",
        "options": [
          "En el centro de todas las miradas",
          "Bajo una lámpara"
        ],
        "answer": "En el centro de todas las miradas",
        "rule": "'Spotlight' figurado = ser el centro de atención."
      },
      {
        "type": "mc",
        "prompt": "'The distance in your eyes':",
        "options": [
          "La lejanía física",
          "La frialdad en tu mirada"
        ],
        "answer": "La frialdad en tu mirada",
        "rule": "'Distance' aquí es emocional: indiferencia."
      },
      {
        "type": "mc",
        "prompt": "En 'I'm choosing my confessions' el tiempo es:",
        "options": [
          "Presente Simple",
          "Presente Progresivo",
          "Pasado Simple"
        ],
        "answer": "Presente Progresivo",
        "rule": "AM + verbo-ING = Presente Progresivo."
      }
    ]
  },
  {
    "id": 8,
    "slug": "examen-final",
    "short": "Examen Final",
    "title": "Examen Final Integrado (Simulacro Global)",
    "summary": "40 preguntas que integran toda la guía: tiempos, perfectos, futuros, condicionales y modales.",
    "sections": [
      {
        "title": "Instrucciones del simulacro",
        "body": "Este examen reúne todos los temas: tiempos simples, pronunciación -ed, reglas del -ing, verbos estáticos, verbos duales, WHEN/WHILE, interpretación idiomática, tiempos perfectos, tiempos futuros, condicionales y verbos modales. Responde todas las preguntas y luego presiona 'Calificar'. Se recomienda un puntaje mínimo de 80% para considerarte listo.",
        "table": {
          "head": [
            "Bloque",
            "Preguntas",
            "Módulo"
          ],
          "rows": [
            [
              "Tiempos simples",
              "1–4",
              "M1"
            ],
            [
              "Pronunciación -ed",
              "5–7",
              "M2"
            ],
            [
              "Reglas -ing",
              "8–10",
              "M3"
            ],
            [
              "Estáticos",
              "11–13",
              "M4"
            ],
            [
              "Duales",
              "14–15",
              "M5"
            ],
            [
              "WHEN / WHILE",
              "16–17",
              "M6"
            ],
            [
              "Canción",
              "18–20",
              "M7"
            ],
            [
              "Perfectos",
              "21–22",
              "M8–M9"
            ],
            [
              "Condicionales",
              "23–26, 37–38",
              "M11"
            ],
            [
              "Modales",
              "27–30, 39–40",
              "M12"
            ],
            [
              "Futuros",
              "31–36",
              "M10"
            ]
          ]
        },
        "alert": "Simulacro: revisa la caja de retroalimentación de cada error antes de reintentar."
      }
    ],
    "exercises": [
      {
        "type": "mc",
        "prompt": "1. He ___ to the gym every day.",
        "options": [
          "go",
          "goes",
          "gos",
          "going"
        ],
        "answer": "goes",
        "rule": "Verbos en -o añaden -es con He/She/It."
      },
      {
        "type": "mc",
        "prompt": "2. ___ she like pizza?",
        "options": [
          "Do",
          "Does",
          "Is",
          "Did she likes"
        ],
        "answer": "Does",
        "rule": "She en presente → DOES + verbo base."
      },
      {
        "type": "mc",
        "prompt": "3. We didn't ___ the movie.",
        "options": [
          "watched",
          "watch",
          "watches"
        ],
        "answer": "watch",
        "rule": "DIDN'T + verbo base."
      },
      {
        "type": "mc",
        "prompt": "4. My dad ___ a big house.",
        "options": [
          "have",
          "has",
          "haves"
        ],
        "answer": "has",
        "rule": "HAVE → HAS en 3ª persona."
      },
      {
        "type": "mc",
        "prompt": "5. 'Started' se pronuncia con:",
        "options": [
          "/ɪd/",
          "/t/",
          "/d/"
        ],
        "answer": "/ɪd/",
        "rule": "Termina en /t/ → /ɪd/."
      },
      {
        "type": "mc",
        "prompt": "6. 'Kissed' se pronuncia con:",
        "options": [
          "/ɪd/",
          "/t/",
          "/d/"
        ],
        "answer": "/t/",
        "rule": "/s/ es sordo → /t/."
      },
      {
        "type": "mc",
        "prompt": "7. 'Opened' se pronuncia con:",
        "options": [
          "/ɪd/",
          "/t/",
          "/d/"
        ],
        "answer": "/d/",
        "rule": "/n/ es sonoro → /d/."
      },
      {
        "type": "mc",
        "prompt": "8. SWIM → ",
        "options": [
          "swiming",
          "swimming",
          "swimeing"
        ],
        "answer": "swimming",
        "rule": "C-V-C: se duplica la m."
      },
      {
        "type": "mc",
        "prompt": "9. FIX → ",
        "options": [
          "fixxing",
          "fixing"
        ],
        "answer": "fixing",
        "rule": "La X jamás se duplica."
      },
      {
        "type": "mc",
        "prompt": "10. QUIZ → ",
        "options": [
          "quizing",
          "quizzing"
        ],
        "answer": "quizzing",
        "rule": "La Z se duplica: quizzing."
      },
      {
        "type": "mc",
        "prompt": "11. ¿Correcta?",
        "options": [
          "I am needing help.",
          "I need help."
        ],
        "answer": "I need help.",
        "rule": "NEED es estático: no va en -ing."
      },
      {
        "type": "mc",
        "prompt": "12. ¿Correcta?",
        "options": [
          "I could really use a coffee right now.",
          "I am needing a coffee right now."
        ],
        "answer": "I could really use a coffee right now.",
        "rule": "Fórmula de urgencia sin progresivo."
      },
      {
        "type": "mc",
        "prompt": "13. UNDERSTAND es:",
        "options": [
          "Estático",
          "Dinámico"
        ],
        "answer": "Estático",
        "rule": "Cognición."
      },
      {
        "type": "mc",
        "prompt": "14. Be quiet! I ___ about the problem.",
        "options": [
          "think",
          "am thinking"
        ],
        "answer": "am thinking",
        "rule": "THINK = reflexionar → progresivo."
      },
      {
        "type": "mc",
        "prompt": "15. This coffee ___ bitter.",
        "options": [
          "tastes",
          "is tasting"
        ],
        "answer": "tastes",
        "rule": "TASTE = tener sabor → estático."
      },
      {
        "type": "mc",
        "prompt": "16. I was sleeping ___ the alarm rang.",
        "options": [
          "when",
          "while"
        ],
        "answer": "when",
        "rule": "Interrupción corta → WHEN."
      },
      {
        "type": "mc",
        "prompt": "17. ___ she was cooking, he was setting the table.",
        "options": [
          "When",
          "While"
        ],
        "answer": "While",
        "rule": "Simultaneidad → WHILE."
      },
      {
        "type": "mc",
        "prompt": "18. 'Losing my religion' =",
        "options": [
          "Perder la fe",
          "Perder el control"
        ],
        "answer": "Perder el control",
        "rule": "Modismo: sentido figurado."
      },
      {
        "type": "mc",
        "prompt": "19. 'Keep an eye on you' =",
        "options": [
          "Estar pendiente de ti",
          "Ponerte un ojo"
        ],
        "answer": "Estar pendiente de ti",
        "rule": "Expresión idiomática de vigilancia."
      },
      {
        "type": "mc",
        "prompt": "20. 'I've said too much' está en:",
        "options": [
          "Pasado Simple",
          "Presente Perfecto",
          "Presente Progresivo"
        ],
        "answer": "Presente Perfecto",
        "rule": "HAVE + participio = Presente Perfecto."
      },
      {
        "type": "mc",
        "prompt": "21. She ___ finished the report yet.",
        "options": [
          "hasn't",
          "didn't",
          "isn't"
        ],
        "answer": "hasn't",
        "rule": "Presente Perfecto negativo con YET: HASN'T + V3."
      },
      {
        "type": "mc",
        "prompt": "22. When I arrived, the film ___ already started.",
        "options": [
          "has",
          "had",
          "was"
        ],
        "answer": "had",
        "rule": "Acción anterior a otra pasada: Pasado Perfecto HAD + V3."
      },
      {
        "type": "mc",
        "prompt": "23. If it ___, we will cancel the trip.",
        "options": [
          "will rain",
          "rains",
          "rained"
        ],
        "answer": "rains",
        "rule": "First Conditional: IF + Presente Simple, WILL + V1."
      },
      {
        "type": "mc",
        "prompt": "24. If you heat water to 100 °C, it ___.",
        "options": [
          "boils",
          "will boiled",
          "would boil"
        ],
        "answer": "boils",
        "rule": "Zero Conditional: Presente Simple en ambas partes."
      },
      {
        "type": "mc",
        "prompt": "25. If I ___ you, I would study more.",
        "options": [
          "am",
          "were",
          "will be"
        ],
        "answer": "were",
        "rule": "Second Conditional: If I were you + WOULD + V1."
      },
      {
        "type": "mc",
        "prompt": "26. If she had studied, she ___ passed.",
        "options": [
          "would have",
          "will have",
          "had"
        ],
        "answer": "would have",
        "rule": "Third Conditional: WOULD HAVE + V3."
      },
      {
        "type": "mc",
        "prompt": "27. He ___ swim very well.",
        "options": [
          "can",
          "cans",
          "can to"
        ],
        "answer": "can",
        "rule": "Modal + V1, sin -s y sin TO."
      },
      {
        "type": "mc",
        "prompt": "28. You ___ use your phone during the exam. It's forbidden.",
        "options": [
          "mustn't",
          "don't have to",
          "shouldn't to"
        ],
        "answer": "mustn't",
        "rule": "Prohibición → MUSTN'T."
      },
      {
        "type": "mc",
        "prompt": "29. It's Sunday, so I ___ get up early.",
        "options": [
          "mustn't",
          "don't have to",
          "can't"
        ],
        "answer": "don't have to",
        "rule": "No es necesario → DON'T HAVE TO."
      },
      {
        "type": "mc",
        "prompt": "30. You have a fever. You ___ see a doctor.",
        "options": [
          "ought to",
          "should to",
          "ought"
        ],
        "answer": "ought to",
        "rule": "Consejo → OUGHT TO + V1 (= SHOULD, pero con TO)."
      },
      {
        "type": "mc",
        "prompt": "31. The phone is ringing. — Don't worry, I ___ it.",
        "options": [
          "'ll get",
          "'m going to get",
          "get"
        ],
        "answer": "'ll get",
        "rule": "Decisión espontánea → WILL."
      },
      {
        "type": "mc",
        "prompt": "32. Look at that car! It ___ crash!",
        "options": [
          "will",
          "is going to",
          "crashes"
        ],
        "answer": "is going to",
        "rule": "Predicción con evidencia visible → BE GOING TO."
      },
      {
        "type": "mc",
        "prompt": "33. We've booked the hotel. We ___ travel to Cartagena in July.",
        "options": [
          "will",
          "are going to",
          "would"
        ],
        "answer": "are going to",
        "rule": "Plan decidido antes → BE GOING TO."
      },
      {
        "type": "mc",
        "prompt": "34. I ___ my grandmother at 6 p.m. tomorrow; it's all arranged.",
        "options": [
          "visit",
          "am visiting",
          "would visit"
        ],
        "answer": "am visiting",
        "rule": "Cita fijada → Presente Continuo con valor de futuro."
      },
      {
        "type": "mc",
        "prompt": "35. By next June, she ___ her degree.",
        "options": [
          "will finish",
          "will be finishing",
          "will have finished"
        ],
        "answer": "will have finished",
        "rule": "BY + momento futuro, acción terminada → Future Perfect (WILL HAVE + V3)."
      },
      {
        "type": "mc",
        "prompt": "36. This time next week, I ___ on the beach.",
        "options": [
          "will lie",
          "will be lying",
          "will have lain"
        ],
        "answer": "will be lying",
        "rule": "Acción en curso en un momento futuro → Future Continuous."
      },
      {
        "type": "mc",
        "prompt": "37. If you ___ me earlier, I would have helped you.",
        "options": [
          "told",
          "had told",
          "would tell"
        ],
        "answer": "had told",
        "rule": "Third Conditional: IF + HAD + V3, WOULD HAVE + V3."
      },
      {
        "type": "mc",
        "prompt": "38. If I won the lottery, I ___ a house for my parents.",
        "options": [
          "will buy",
          "would buy",
          "bought"
        ],
        "answer": "would buy",
        "rule": "Second Conditional: IF + Pasado, WOULD + V1."
      },
      {
        "type": "mc",
        "prompt": "39. Take an umbrella. It ___ rain later; I'm not sure.",
        "options": [
          "must",
          "might",
          "can't"
        ],
        "answer": "might",
        "rule": "Posibilidad del 50 % → MIGHT / MAY."
      },
      {
        "type": "mc",
        "prompt": "40. He's been working for 12 hours. He ___ be exhausted.",
        "options": [
          "must",
          "mustn't",
          "doesn't have to"
        ],
        "answer": "must",
        "rule": "Deducción lógica casi segura (95 %) → MUST."
      }
    ]
  },
  {
    "id": 9,
    "slug": "presente-perfecto",
    "short": "Presente Perfecto",
    "title": "Presente Perfecto: HAVE / HAS + Participio Pasado",
    "summary": "Experiencias, resultados actuales y situaciones que empezaron en el pasado y continúan hoy.",
    "sections": [
      {
        "title": "Forma y usos del Presente Perfecto",
        "body": "Relaciona el pasado con el presente: experiencias sin fecha concreta, acciones terminadas con un resultado actual y estados que comenzaron antes y siguen vigentes. El participio pasado (V3) no es siempre igual al pasado simple: go → went → gone. Los regulares usan -ed en ambas formas. HAVE / HAS son auxiliares, no significan ‘tener’ en esta estructura.",
        "formula": [
          "(+) Sujeto + HAVE / HAS + participio pasado (V3) + complemento",
          "(−) Sujeto + HAVE NOT / HAS NOT + participio pasado (V3)",
          "(?) HAVE / HAS + sujeto + participio pasado (V3) + complemento ?"
        ],
        "table": {
          "head": [
            "Sujeto",
            "Afirmativo",
            "Negativo",
            "Interrogativo"
          ],
          "rows": [
            [
              "I / You / We / They",
              "They have finished.",
              "They haven't finished.",
              "Have they finished?"
            ],
            [
              "He / She / It",
              "She has finished.",
              "She hasn't finished.",
              "Has she finished?"
            ]
          ]
        },
        "examples": {
          "aff": [
            [
              "I have visited Bogotá twice.",
              "He visitado Bogotá dos veces."
            ],
            [
              "She has lost her keys.",
              "Ella ha perdido sus llaves (todavía no las encuentra)."
            ]
          ],
          "neg": [
            [
              "We haven't finished the project yet.",
              "Todavía no hemos terminado el proyecto."
            ],
            [
              "He hasn't eaten breakfast.",
              "Él no ha desayunado."
            ]
          ],
          "int": [
            [
              "Have you ever seen snow?",
              "¿Has visto nieve alguna vez?"
            ],
            [
              "Has she written the email yet?",
              "¿Ya ha escrito ella el correo?"
            ]
          ]
        },
        "alert": "HAVE / HAS exige participio, no verbo base ni pasado simple: She has went ✗ → She has gone ✓. No se usa DO / DOES / DID para negar o preguntar."
      },
      {
        "title": "EVER, NEVER, ALREADY, YET y JUST",
        "body": "EVER pregunta por experiencias; NEVER expresa que algo no ha ocurrido. ALREADY indica ‘ya’, YET ‘todavía / ya’ y JUST ‘acabar de’. NEVER ya tiene sentido negativo: no se combina con haven't / hasn't.",
        "table": {
          "head": [
            "Marcador",
            "Posición habitual",
            "Ejemplo traducido"
          ],
          "rows": [
            [
              "ever",
              "Entre sujeto y participio, después del auxiliar",
              "Have you ever flown? → ¿Has volado alguna vez?"
            ],
            [
              "never",
              "Después de have / has",
              "I have never flown. → Nunca he volado."
            ],
            [
              "already",
              "Después de have / has (también al final)",
              "She has already left. → Ella ya se ha ido."
            ],
            [
              "yet",
              "Al final de negativas y preguntas",
              "He hasn't arrived yet. → Él todavía no ha llegado."
            ],
            [
              "just",
              "Después de have / has",
              "We have just eaten. → Acabamos de comer."
            ]
          ]
        },
        "alert": "En inglés estadounidense también es habitual el pasado simple con just, already y yet. Estos ejercicios practican el patrón del presente perfecto."
      },
      {
        "title": "FOR / SINCE y contraste con Pasado Simple",
        "body": "FOR introduce duración (for three years); SINCE señala el comienzo (since 2020). Con estados que aún continúan se usa presente perfecto. Si mencionas un momento pasado terminado —yesterday, last week, in 2022— usa pasado simple. Un periodo abierto como today puede admitir presente perfecto si llega hasta ahora.",
        "table": {
          "head": [
            "Caso",
            "Tiempo",
            "Ejemplo traducido"
          ],
          "rows": [
            [
              "Experiencia sin fecha",
              "Presente Perfecto",
              "I have visited Cali. → He visitado Cali."
            ],
            [
              "Fecha pasada terminada",
              "Pasado Simple",
              "I visited Cali last year. → Visité Cali el año pasado."
            ],
            [
              "Duración hasta hoy",
              "Presente Perfecto + for",
              "I have known Ana for ten years. → Conozco a Ana desde hace diez años."
            ],
            [
              "Punto inicial hasta hoy",
              "Presente Perfecto + since",
              "She has lived here since 2020. → Ella vive aquí desde 2020."
            ],
            [
              "been vs. gone",
              "Experiencia / ausencia actual",
              "He has been to Lima. → Ha ido a Lima y ha vuelto. / He has gone to Lima. → Se ha ido a Lima y aún no ha vuelto."
            ]
          ]
        },
        "examples": {
          "aff": [
            [
              "We have lived here for five years.",
              "Vivimos aquí desde hace cinco años."
            ],
            [
              "She has known him since 2019.",
              "Ella lo conoce desde 2019."
            ]
          ],
          "neg": [
            [
              "I haven't seen her since Monday.",
              "No la he visto desde el lunes."
            ],
            [
              "They haven't visited us for two months.",
              "No nos han visitado en dos meses."
            ]
          ],
          "int": [
            [
              "Have you lived here for a long time?",
              "¿Llevas mucho tiempo viviendo aquí?"
            ],
            [
              "Has he worked here since January?",
              "¿Trabaja él aquí desde enero?"
            ]
          ]
        },
        "alert": "I have seen her yesterday ✗ → I saw her yesterday ✓. FOR = cuánto tiempo; SINCE = desde cuándo."
      }
    ],
    "exercises": [
      {
        "type": "mc",
        "prompt": "She ___ finished her homework.",
        "options": [
          "have",
          "has",
          "did",
          "is"
        ],
        "answer": "has",
        "rule": "He / She / It usa HAS + participio."
      },
      {
        "type": "mc",
        "prompt": "They have ___ to Canada twice.",
        "options": [
          "be",
          "was",
          "been",
          "being"
        ],
        "answer": "been",
        "rule": "La experiencia de visitar y volver usa BEEN, participio de BE."
      },
      {
        "type": "text",
        "prompt": "Completa: He ___ (not / eat) breakfast yet.",
        "answer": [
          "hasn't eaten",
          "has not eaten"
        ],
        "rule": "Negativo: HAS NOT + EAT → EATEN."
      },
      {
        "type": "text",
        "prompt": "Pregunta: ___ you ever seen snow?",
        "answer": [
          "have"
        ],
        "rule": "HAVE + sujeto + participio para I / you / we / they."
      },
      {
        "type": "mc",
        "prompt": "I have lived here ___ 2020.",
        "options": [
          "for",
          "since",
          "yet",
          "ever"
        ],
        "answer": "since",
        "rule": "SINCE introduce el punto inicial: 2020."
      },
      {
        "type": "mc",
        "prompt": "We have known each other ___ ten years.",
        "options": [
          "since",
          "for",
          "already",
          "just"
        ],
        "answer": "for",
        "rule": "FOR introduce una duración: diez años."
      },
      {
        "type": "mc",
        "prompt": "Elige la oración correcta con yesterday.",
        "options": [
          "I have seen him yesterday.",
          "I saw him yesterday.",
          "I have saw him yesterday."
        ],
        "answer": "I saw him yesterday.",
        "rule": "Yesterday es un momento pasado terminado: pasado simple."
      },
      {
        "type": "text",
        "prompt": "WRITE en participio: She has ___ three letters.",
        "answer": [
          "written"
        ],
        "rule": "WRITE → WROTE → WRITTEN; el perfecto requiere V3."
      },
      {
        "type": "mc",
        "prompt": "I have ___ visited Japan. (nunca)",
        "options": [
          "never",
          "yet",
          "ever",
          "not never"
        ],
        "answer": "never",
        "rule": "NEVER ya es negativo y va después del auxiliar."
      },
      {
        "type": "text",
        "prompt": "Completa con YET o ALREADY: They haven't arrived ___.",
        "answer": [
          "yet"
        ],
        "rule": "YET suele ir al final de las negativas: todavía no."
      }
    ]
  },
  {
    "id": 10,
    "slug": "pasado-perfecto",
    "short": "Pasado Perfecto",
    "title": "Pasado Perfecto: HAD + Participio Pasado",
    "summary": "La acción que ya había ocurrido antes de otra acción o de un momento del pasado.",
    "sections": [
      {
        "title": "Forma y usos del Pasado Perfecto",
        "body": "Sitúa una acción antes de otra referencia pasada: primero había ocurrido A, después ocurrió B. HAD se usa con todos los sujetos. El verbo principal siempre está en participio pasado (V3), tanto en afirmativas como en negativas y preguntas.",
        "formula": [
          "(+) Sujeto + HAD + participio pasado (V3) + complemento",
          "(−) Sujeto + HAD NOT / HADN'T + participio pasado (V3)",
          "(?) HAD + sujeto + participio pasado (V3) + complemento ?",
          "Acción anterior: HAD + V3 → Acción posterior: Pasado Simple"
        ],
        "table": {
          "head": [
            "Sujeto",
            "Afirmativo",
            "Negativo",
            "Interrogativo"
          ],
          "rows": [
            [
              "I / You / He / She / It / We / They",
              "She had left.",
              "She hadn't left.",
              "Had she left?"
            ]
          ]
        },
        "examples": {
          "aff": [
            [
              "She had left when I arrived.",
              "Ella se había ido cuando yo llegué."
            ],
            [
              "We had finished dinner before the film started.",
              "Habíamos terminado de cenar antes de que comenzara la película."
            ]
          ],
          "neg": [
            [
              "He hadn't studied before he took the test.",
              "Él no había estudiado antes de presentar el examen."
            ],
            [
              "They hadn't met before the party.",
              "Ellos no se habían conocido antes de la fiesta."
            ]
          ],
          "int": [
            [
              "Had you eaten before you left home?",
              "¿Habías comido antes de salir de casa?"
            ],
            [
              "Had she read the book before she saw the film?",
              "¿Había leído ella el libro antes de ver la película?"
            ]
          ]
        },
        "alert": "HAD no cambia con el sujeto. Had she went? ✗ → Had she gone? ✓. No se usa DID junto con HAD para construir la pregunta."
      },
      {
        "title": "Secuencia temporal: BEFORE, AFTER y BY THE TIME",
        "body": "El orden de las cláusulas no decide qué acción ocurrió primero: lo indican el sentido y los tiempos. BY THE TIME significa ‘para cuando’ y marca una referencia pasada. BEFORE y AFTER pueden hacer tan claro el orden que también sea natural usar pasado simple en ambas cláusulas; el pasado perfecto enfatiza la anterioridad.",
        "table": {
          "head": [
            "Conector",
            "Primero",
            "Después",
            "Ejemplo traducido"
          ],
          "rows": [
            [
              "before",
              "Terminar el trabajo",
              "Salir",
              "I had finished my work before I left. → Había terminado mi trabajo antes de salir."
            ],
            [
              "after",
              "Comer",
              "Salir",
              "After they had eaten, they went out. → Después de haber comido, salieron."
            ],
            [
              "by the time",
              "Salir el tren",
              "Llegar nosotros",
              "By the time we arrived, the train had left. → Para cuando llegamos, el tren ya había salido."
            ],
            [
              "already / yet",
              "Resultado hasta un momento pasado",
              "Referencia pasada",
              "She had already left at eight. → Ella ya se había ido a las ocho. / He hadn't arrived yet at eight. → Él todavía no había llegado a las ocho."
            ]
          ]
        },
        "alert": "When I arrived, she left: se fue cuando llegué. When I arrived, she had left: ya se había ido antes de mi llegada."
      },
      {
        "title": "Presente Perfecto vs. Pasado Perfecto",
        "table": {
          "head": [
            "Aspecto",
            "Presente Perfecto",
            "Pasado Perfecto"
          ],
          "rows": [
            [
              "Referencia",
              "Ahora",
              "Un momento pasado"
            ],
            [
              "Auxiliar",
              "HAVE / HAS",
              "HAD con todos los sujetos"
            ],
            [
              "Verbo",
              "Participio pasado (V3)",
              "Participio pasado (V3)"
            ],
            [
              "Resultado",
              "I have lost my keys. → He perdido mis llaves (ahora).",
              "I had lost my keys before I got home. → Había perdido mis llaves antes de llegar a casa."
            ],
            [
              "Duración",
              "She has lived here for five years. → Vive aquí desde hace cinco años.",
              "She had lived there for five years before she moved. → Había vivido allí cinco años antes de mudarse."
            ]
          ]
        },
        "examples": {
          "aff": [
            [
              "I had never flown before that trip.",
              "Nunca había volado antes de ese viaje."
            ],
            [
              "He had worked there for ten years before he retired.",
              "Él había trabajado allí diez años antes de jubilarse."
            ]
          ],
          "neg": [
            [
              "We hadn't seen the message when we left.",
              "No habíamos visto el mensaje cuando salimos."
            ],
            [
              "She hadn't finished by the time the class ended.",
              "Ella no había terminado para cuando acabó la clase."
            ]
          ],
          "int": [
            [
              "Had they visited Colombia before that holiday?",
              "¿Habían visitado Colombia antes de esas vacaciones?"
            ],
            [
              "Had he already paid when you arrived?",
              "¿Ya había pagado él cuando llegaste?"
            ]
          ]
        },
        "alert": "Contracciones: I'd / she'd puede significar I had / she had cuando va seguido de participio. She's puede significar she has ante un participio, o she is ante otras formas: fíjate en el contexto."
      }
    ],
    "exercises": [
      {
        "type": "mc",
        "prompt": "By the time I arrived, she ___ left.",
        "options": [
          "has",
          "have",
          "had",
          "did"
        ],
        "answer": "had",
        "rule": "Salir ocurrió antes de llegar: HAD + LEFT."
      },
      {
        "type": "text",
        "prompt": "Completa: They ___ (not / finish) when the teacher arrived.",
        "answer": [
          "hadn't finished",
          "had not finished"
        ],
        "rule": "Negativo pasado perfecto: HAD NOT + participio."
      },
      {
        "type": "text",
        "prompt": "Pregunta: ___ she eaten before she left?",
        "answer": [
          "had"
        ],
        "rule": "HAD + sujeto + participio con todos los sujetos."
      },
      {
        "type": "mc",
        "prompt": "He had ___ the email before the meeting.",
        "options": [
          "write",
          "wrote",
          "written",
          "writing"
        ],
        "answer": "written",
        "rule": "El participio de WRITE es WRITTEN, no WROTE."
      },
      {
        "type": "mc",
        "prompt": "After we had eaten, we ___ home.",
        "options": [
          "went",
          "have gone",
          "go",
          "going"
        ],
        "answer": "went",
        "rule": "La acción posterior en esta secuencia pasada usa pasado simple."
      },
      {
        "type": "mc",
        "prompt": "When I arrived, the train had left. ¿Qué ocurrió primero?",
        "options": [
          "El tren salió",
          "Yo llegué",
          "Ocurrieron al mismo tiempo"
        ],
        "answer": "El tren salió",
        "rule": "HAD LEFT marca la acción anterior a ARRIVED."
      },
      {
        "type": "text",
        "prompt": "SEE en participio: I had ___ the film before that class.",
        "answer": [
          "seen"
        ],
        "rule": "SEE → SAW → SEEN; HAD exige participio."
      },
      {
        "type": "mc",
        "prompt": "She ___ lost her keys, so she couldn't open the door that night.",
        "options": [
          "has",
          "had",
          "have",
          "did"
        ],
        "answer": "had",
        "rule": "La pérdida ocurrió antes de no poder abrir en aquella noche pasada."
      },
      {
        "type": "mc",
        "prompt": "Elige la pregunta correcta.",
        "options": [
          "Did you had finished?",
          "Had you finished?",
          "Had you finish?"
        ],
        "answer": "Had you finished?",
        "rule": "HAD + sujeto + participio; sin DID."
      },
      {
        "type": "text",
        "prompt": "Completa: By the time we arrived, he had ___ (go) home.",
        "answer": [
          "gone"
        ],
        "rule": "GO → WENT → GONE; el pasado perfecto usa GONE."
      }
    ]
  },
  {
    "id": 11,
    "slug": "condicionales",
    "short": "Condicionales",
    "title": "Condicionales: Zero, First, Second & Third Conditional",
    "summary": "Causa y efecto: «si pasa esto, entonces ocurre aquello», según qué tan real o probable sea la situación.",
    "sections": [
      {
        "title": "¿Qué es un condicional?",
        "body": "Una oración condicional tiene dos partes: la CONDICIÓN (la parte con IF = «si») y el RESULTADO (lo que pasa si se cumple la condición). Piensa en una cadena de causa y efecto: «Si llueve → me quedo en casa». En inglés existen 4 tipos principales. Lo que los diferencia es qué tan REAL o PROBABLE es la situación y en qué TIEMPO ocurre. Truco para recordarlos: Zero = siempre pasa; First = probablemente pasará; Second = es un sueño o algo imaginario; Third = ya pasó y no se puede cambiar.",
        "table": {
          "head": [
            "Tipo",
            "¿Qué tan real es?",
            "Condición (IF)",
            "Resultado",
            "Ejemplo traducido"
          ],
          "rows": [
            [
              "Zero",
              "100 % – siempre es verdad",
              "Presente Simple",
              "Presente Simple",
              "If you heat ice, it melts. → Si calientas hielo, se derrite."
            ],
            [
              "First",
              "Muy probable en el futuro",
              "Presente Simple",
              "WILL + V1",
              "If I study, I will pass. → Si estudio, aprobaré."
            ],
            [
              "Second",
              "Imaginario / poco probable",
              "Pasado Simple",
              "WOULD + V1",
              "If I won the lottery, I would travel. → Si ganara la lotería, viajaría."
            ],
            [
              "Third",
              "Imposible: el pasado ya pasó",
              "Pasado Perfecto (HAD + V3)",
              "WOULD HAVE + V3",
              "If I had studied, I would have passed. → Si hubiera estudiado, habría aprobado."
            ]
          ]
        },
        "alert": "REGLA DE ORO: nunca pongas WILL ni WOULD en la parte que lleva IF. If it will rain ✗ → If it rains ✓. If I would have money ✗ → If I had money ✓."
      },
      {
        "title": "Zero Conditional: verdades y hechos que siempre se cumplen",
        "body": "Se usa para leyes de la naturaleza, hechos científicos, instrucciones y hábitos: cosas que pasan SIEMPRE que se cumple la condición. Ambas partes van en Presente Simple (recuerda la -s de la 3ª persona). Aquí IF se puede cambiar por WHEN (cuando) sin cambiar el sentido, porque el resultado es seguro.",
        "formula": [
          "(+) If + Presente Simple, Presente Simple",
          "(−) If + Presente Simple, S + don't / doesn't + V1",
          "(?) What happens if + Presente Simple?  /  Does + S + V1 if…?"
        ],
        "examples": {
          "aff": [
            [
              "If you heat water to 100 °C, it boils.",
              "Si calientas agua a 100 °C, hierve."
            ],
            [
              "If people eat too much, they gain weight.",
              "Si la gente come demasiado, sube de peso."
            ]
          ],
          "neg": [
            [
              "If plants don't get water, they die.",
              "Si las plantas no reciben agua, mueren."
            ],
            [
              "If you don't water the garden, it doesn't grow.",
              "Si no riegas el jardín, no crece."
            ]
          ],
          "int": [
            [
              "What happens if you mix red and blue?",
              "¿Qué pasa si mezclas rojo y azul?"
            ],
            [
              "Does ice melt if you leave it in the sun?",
              "¿Se derrite el hielo si lo dejas al sol?"
            ]
          ]
        },
        "alert": "If you heat ice, it will melt también se oye, pero para un hecho científico el examen espera Zero: If you heat ice, it melts."
      },
      {
        "title": "First Conditional: el futuro real o probable",
        "body": "Se usa para situaciones que muy probablemente pasarán en el futuro y su consecuencia: planes, promesas, advertencias y amenazas. La condición va en Presente Simple (¡aunque hable del futuro!) y el resultado con WILL + V1 (verbo base). En español decimos «Si estudias, aprobarás»: igual que en inglés, después de «si» no usamos futuro. Contracciones: I will = I'll; will not = won't.",
        "formula": [
          "(+) If + Presente Simple, S + WILL + V1",
          "(−) If + Presente Simple, S + WON'T (will not) + V1   |   If + S + don't / doesn't + V1, S + will + V1",
          "(?) WILL + S + V1 + if + Presente Simple?   |   What will you do if…?"
        ],
        "table": {
          "head": [
            "Uso",
            "Ejemplo",
            "Traducción"
          ],
          "rows": [
            [
              "Plan / posibilidad",
              "If it rains, I will stay at home.",
              "Si llueve, me quedaré en casa."
            ],
            [
              "Promesa",
              "If you help me, I'll buy you lunch.",
              "Si me ayudas, te invitaré a almorzar."
            ],
            [
              "Advertencia",
              "If you touch that, you'll get burned.",
              "Si tocas eso, te quemarás."
            ],
            [
              "Con otro modal",
              "If you finish early, you can go home.",
              "Si terminas temprano, puedes irte a casa."
            ],
            [
              "UNLESS = if… not",
              "I won't go unless you come.",
              "No iré a menos que tú vengas."
            ]
          ]
        },
        "examples": {
          "aff": [
            [
              "If I study, I will pass the exam.",
              "Si estudio, aprobaré el examen."
            ],
            [
              "If she calls, I'll tell her the news.",
              "Si ella llama, le contaré la noticia."
            ]
          ],
          "neg": [
            [
              "If you don't hurry, you will miss the bus.",
              "Si no te apuras, perderás el bus."
            ],
            [
              "If it rains, we won't play football.",
              "Si llueve, no jugaremos fútbol."
            ]
          ],
          "int": [
            [
              "Will you come if I invite you?",
              "¿Vendrás si te invito?"
            ],
            [
              "What will you do if you lose your job?",
              "¿Qué harás si pierdes tu trabajo?"
            ]
          ]
        },
        "alert": "La coma solo va cuando IF está al inicio: If it rains, I will stay home. / I will stay home if it rains (sin coma). Errores típicos: If it will rain ✗ · If he come ✗ (falta la -s: If he comes ✓) · I will to go ✗ (will + V1: I will go ✓)."
      },
      {
        "title": "Second Conditional: situaciones imaginarias",
        "body": "Se usa para imaginar algo irreal o poco probable en el presente o el futuro: sueños, deseos, consejos. Aunque la condición va en Pasado Simple, NO habla del pasado: habla de algo imaginario ahora. El resultado usa WOULD + V1 (equivale al «-ría» en español: viajaría, compraría). Con el verbo BE se usa WERE para todos los sujetos en inglés formal: If I were you… (Si yo fuera tú…).",
        "formula": [
          "(+) If + Pasado Simple, S + WOULD + V1",
          "(−) If + Pasado Simple, S + WOULDN'T + V1",
          "(?) WOULD + S + V1 + if + Pasado Simple?   |   What would you do if…?"
        ],
        "examples": {
          "aff": [
            [
              "If I won the lottery, I would travel the world.",
              "Si ganara la lotería, viajaría por el mundo."
            ],
            [
              "If I were you, I would study more.",
              "Si yo fuera tú, estudiaría más (consejo)."
            ]
          ],
          "neg": [
            [
              "If I had more time, I wouldn't feel so stressed.",
              "Si tuviera más tiempo, no me sentiría tan estresado."
            ],
            [
              "If she didn't live so far, she would visit us more.",
              "Si ella no viviera tan lejos, nos visitaría más."
            ]
          ],
          "int": [
            [
              "What would you do if you saw a ghost?",
              "¿Qué harías si vieras un fantasma?"
            ],
            [
              "Would you buy a car if you had the money?",
              "¿Comprarías un carro si tuvieras el dinero?"
            ]
          ]
        },
        "alert": "First vs Second: If I have money, I will buy it (es posible que tenga) vs If I had money, I would buy it (no lo tengo; lo imagino). Para consejos el examen espera If I were you ✓ (no If I was you)."
      },
      {
        "title": "Third Conditional: el pasado que no se puede cambiar",
        "body": "Se usa para imaginar un pasado diferente, normalmente lamentos o críticas: algo que NO pasó y su resultado imaginario. Es el «hubiera / habría» del español. La condición va en Pasado Perfecto (HAD + V3) y el resultado con WOULD HAVE + V3. Consulta los participios (V3) en la tabla de 100 verbos.",
        "formula": [
          "(+) If + S + HAD + V3, S + WOULD HAVE + V3",
          "(−) If + S + HADN'T + V3, S + WOULDN'T HAVE + V3",
          "(?) WOULD + S + HAVE + V3 + if + S + HAD + V3?"
        ],
        "examples": {
          "aff": [
            [
              "If I had studied, I would have passed.",
              "Si hubiera estudiado, habría aprobado (pero no estudié)."
            ],
            [
              "If she had left earlier, she would have caught the train.",
              "Si ella hubiera salido antes, habría alcanzado el tren."
            ]
          ],
          "neg": [
            [
              "If I hadn't woken up late, I wouldn't have missed the flight.",
              "Si no me hubiera despertado tarde, no habría perdido el vuelo."
            ],
            [
              "If they had known, they wouldn't have come.",
              "Si lo hubieran sabido, no habrían venido."
            ]
          ],
          "int": [
            [
              "Would you have gone if they had invited you?",
              "¿Habrías ido si te hubieran invitado?"
            ],
            [
              "What would you have done if you had lost your passport?",
              "¿Qué habrías hecho si hubieras perdido tu pasaporte?"
            ]
          ]
        },
        "alert": "If I would have known ✗ → If I had known ✓. En la parte del IF va HAD + V3; WOULD HAVE va solo en el resultado. Contracción: I'd = I had / I would (lo distingue lo que sigue: I'd known = had; I'd have = would)."
      }
    ],
    "exercises": [
      {
        "type": "mc",
        "prompt": "1. If you heat ice, it ___.",
        "options": [
          "melts",
          "will melted",
          "would melt",
          "melted"
        ],
        "answer": "melts",
        "rule": "Hecho científico → Zero Conditional: Presente Simple en ambas partes."
      },
      {
        "type": "mc",
        "prompt": "2. If it ___ tomorrow, I will stay at home.",
        "options": [
          "will rain",
          "rains",
          "rained",
          "would rain"
        ],
        "answer": "rains",
        "rule": "First Conditional: después de IF va Presente Simple, nunca WILL."
      },
      {
        "type": "text",
        "prompt": "3. Completa: If you study, you ___ (pass) the exam.",
        "answer": [
          "will pass",
          "'ll pass"
        ],
        "rule": "First Conditional: resultado con WILL + V1."
      },
      {
        "type": "mc",
        "prompt": "4. If I ___ you, I would talk to her.",
        "options": [
          "am",
          "were",
          "will be",
          "be"
        ],
        "answer": "were",
        "rule": "Second Conditional para consejos: If I were you."
      },
      {
        "type": "text",
        "prompt": "5. Completa: If I won the lottery, I ___ (buy) a house.",
        "answer": [
          "would buy",
          "'d buy"
        ],
        "rule": "Second Conditional: resultado con WOULD + V1."
      },
      {
        "type": "mc",
        "prompt": "6. If she ___ earlier, she would have caught the bus.",
        "options": [
          "left",
          "had left",
          "would leave",
          "has left"
        ],
        "answer": "had left",
        "rule": "Third Conditional: IF + HAD + V3."
      },
      {
        "type": "text",
        "prompt": "7. Completa: If I had known, I ___ (tell) you.",
        "answer": [
          "would have told",
          "'d have told"
        ],
        "rule": "Third Conditional: WOULD HAVE + V3 (tell → told → told)."
      },
      {
        "type": "mc",
        "prompt": "8. If he ___ hurry, he will miss the train.",
        "options": [
          "don't",
          "doesn't",
          "won't",
          "didn't"
        ],
        "answer": "doesn't",
        "rule": "First Conditional negativo: 3ª persona → doesn't + V1."
      },
      {
        "type": "mc",
        "prompt": "9. Elige la oración correcta.",
        "options": [
          "If I will see him, I will tell him.",
          "If I see him, I will tell him.",
          "If I see him, I tell him tomorrow."
        ],
        "answer": "If I see him, I will tell him.",
        "rule": "Nunca WILL en la cláusula con IF; el resultado futuro lleva WILL."
      },
      {
        "type": "mc",
        "prompt": "10. «Si tuviera alas, volaría.» ¿Qué condicional es?",
        "options": [
          "Zero",
          "First",
          "Second",
          "Third"
        ],
        "answer": "Second",
        "rule": "Situación imaginaria en el presente → Second Conditional."
      }
    ]
  },
  {
    "id": 12,
    "slug": "verbos-modales",
    "short": "Verbos Modales",
    "title": "Verbos Modales: CAN, COULD, MAY, MIGHT, MUST, SHOULD, HAVE TO, WILL, WOULD",
    "summary": "Verbos que añaden una idea al verbo principal: poder, deber, permiso, probabilidad, obligación y consejo.",
    "sections": [
      {
        "title": "¿Qué es un verbo modal? Las 3 reglas de oro",
        "body": "Un verbo modal es un verbo «ayudante» que se pone delante del verbo principal para cambiar su sentido: no es lo mismo «I swim» (nado) que «I can swim» (sé nadar), «I should swim» (debería nadar) o «I must swim» (debo nadar). Son muy fáciles porque NUNCA cambian de forma. Regla 1: después del modal siempre va V1 (verbo base) SIN «to». Regla 2: no llevan -s en la 3ª persona. Regla 3: no usan DO / DOES / DID: para negar se añade NOT y para preguntar se pone el modal delante del sujeto.",
        "formula": [
          "(+) S + MODAL + V1 + complemento",
          "(−) S + MODAL + NOT + V1   (can't, couldn't, mustn't, shouldn't, won't, wouldn't)",
          "(?) MODAL + S + V1 + complemento ?"
        ],
        "table": {
          "head": [
            "Regla",
            "Incorrecto ✗",
            "Correcto ✓"
          ],
          "rows": [
            [
              "Modal + V1 sin TO",
              "I can to swim.",
              "I can swim. → Sé nadar."
            ],
            [
              "Sin -s en 3ª persona",
              "She cans dance. / He musts go.",
              "She can dance. / He must go."
            ],
            [
              "V1 sin -s después",
              "He can speaks English.",
              "He can speak English."
            ],
            [
              "Sin DO / DOES",
              "Does she can drive? / She doesn't can drive.",
              "Can she drive? / She can't drive."
            ]
          ]
        },
        "alert": "Excepción importante: HAVE TO y OUGHT TO sí llevan «to», y HAVE TO sí cambia (has to, had to) y usa DO / DOES / DID: Does she have to work? ✓"
      },
      {
        "title": "CAN y COULD: habilidad, permiso y peticiones",
        "body": "CAN = poder / saber hacer algo en el presente. COULD = podía / sabía (habilidad en el pasado) y también se usa para pedir algo de forma más educada (¿podrías…?). BE ABLE TO es la alternativa para otros tiempos: I will be able to come (podré venir).",
        "table": {
          "head": [
            "Modal",
            "Uso",
            "Ejemplo traducido"
          ],
          "rows": [
            [
              "CAN",
              "Habilidad presente",
              "I can speak English. → Sé / puedo hablar inglés."
            ],
            [
              "CAN",
              "Permiso informal",
              "Can I use your phone? → ¿Puedo usar tu teléfono?"
            ],
            [
              "COULD",
              "Habilidad pasada",
              "I could swim when I was five. → Sabía nadar cuando tenía cinco años."
            ],
            [
              "COULD",
              "Petición educada",
              "Could you help me, please? → ¿Podría ayudarme, por favor?"
            ],
            [
              "BE ABLE TO",
              "Habilidad en futuro / perfectos",
              "She will be able to drive next year. → Ella podrá conducir el próximo año."
            ]
          ]
        },
        "examples": {
          "aff": [
            [
              "She can play the guitar.",
              "Ella sabe tocar la guitarra."
            ],
            [
              "My grandfather could run very fast.",
              "Mi abuelo podía correr muy rápido."
            ]
          ],
          "neg": [
            [
              "I can't (cannot) swim.",
              "No sé nadar."
            ],
            [
              "We couldn't find the hotel.",
              "No pudimos encontrar el hotel."
            ]
          ],
          "int": [
            [
              "Can you cook?",
              "¿Sabes cocinar?"
            ],
            [
              "Could you open the window, please?",
              "¿Podrías abrir la ventana, por favor?"
            ]
          ]
        },
        "alert": "CANNOT se escribe junto (una palabra). Will can ✗ → will be able to ✓ (no se juntan dos modales)."
      },
      {
        "title": "MAY, MIGHT, MUST y CAN'T: ¿qué tan seguro estás?",
        "body": "Los modales también expresan probabilidad. Imagina un termómetro de seguridad: MUST = casi seguro que sí (deducción lógica, 95 %); MAY / MIGHT / COULD = tal vez, puede que sí o puede que no (50 %); CAN'T = casi seguro que no (es imposible). MAY también sirve para pedir permiso de forma formal: May I come in? (¿Puedo pasar?).",
        "table": {
          "head": [
            "Seguridad",
            "Modal",
            "Ejemplo traducido"
          ],
          "rows": [
            [
              "95 % sí",
              "MUST",
              "He has three cars. He must be rich. → Tiene tres carros. Debe ser rico."
            ],
            [
              "50 %",
              "MAY",
              "It may rain later. → Puede que llueva más tarde."
            ],
            [
              "30–50 %",
              "MIGHT / COULD",
              "She might come to the party. → Tal vez ella venga a la fiesta."
            ],
            [
              "95 % no",
              "CAN'T",
              "That can't be true! → ¡Eso no puede ser verdad!"
            ],
            [
              "Permiso formal",
              "MAY",
              "May I sit here? → ¿Puedo sentarme aquí?"
            ]
          ]
        },
        "examples": {
          "aff": [
            [
              "You must be tired after the trip.",
              "Debes de estar cansado después del viaje."
            ],
            [
              "I might go to the beach this weekend.",
              "Tal vez vaya a la playa este fin de semana."
            ]
          ],
          "neg": [
            [
              "She may not know the answer.",
              "Puede que ella no sepa la respuesta."
            ],
            [
              "He can't be at home; his car isn't there.",
              "No puede estar en casa; su carro no está."
            ]
          ],
          "int": [
            [
              "May I ask a question?",
              "¿Puedo hacer una pregunta?"
            ],
            [
              "Might they be lost?",
              "¿Será que están perdidos?"
            ]
          ]
        },
        "alert": "Lo contrario de «He must be rich» (deducción) es «He can't be rich», no «He mustn't be rich»."
      },
      {
        "title": "MUST, HAVE TO, MUSTN'T y DON'T HAVE TO: obligación y prohibición",
        "body": "MUST y HAVE TO significan «deber / tener que». MUST suele expresar una obligación que siente quien habla o una regla escrita; HAVE TO, una obligación que viene de afuera (el jefe, la ley, el horario). En afirmativo son casi iguales, pero en NEGATIVO cambian totalmente. MUSTN'T = ¡PROHIBIDO! (no lo hagas). DON'T HAVE TO = NO ES NECESARIO (puedes hacerlo si quieres, pero no es obligatorio). Para el pasado de MUST se usa HAD TO.",
        "table": {
          "head": [
            "Forma",
            "Significado",
            "Ejemplo traducido"
          ],
          "rows": [
            [
              "MUST",
              "Obligación / regla",
              "You must wear a seatbelt. → Debes usar el cinturón."
            ],
            [
              "HAVE TO / HAS TO",
              "Obligación externa",
              "She has to work on Saturdays. → Ella tiene que trabajar los sábados."
            ],
            [
              "HAD TO",
              "Obligación en pasado",
              "I had to wait two hours. → Tuve que esperar dos horas."
            ],
            [
              "MUSTN'T",
              "PROHIBICIÓN",
              "You mustn't smoke here. → No puedes / está prohibido fumar aquí."
            ],
            [
              "DON'T / DOESN'T HAVE TO",
              "NO ES NECESARIO",
              "You don't have to pay today. → No tienes que pagar hoy (es opcional)."
            ]
          ]
        },
        "examples": {
          "aff": [
            [
              "Students must arrive on time.",
              "Los estudiantes deben llegar puntuales."
            ],
            [
              "He has to take the bus every day.",
              "Él tiene que tomar el bus todos los días."
            ]
          ],
          "neg": [
            [
              "You mustn't use your phone during the exam.",
              "Está prohibido usar el teléfono durante el examen."
            ],
            [
              "It's Sunday: I don't have to get up early.",
              "Es domingo: no tengo que madrugar."
            ]
          ],
          "int": [
            [
              "Must I sign here?",
              "¿Debo firmar aquí?"
            ],
            [
              "Do we have to bring our books?",
              "¿Tenemos que traer nuestros libros?"
            ]
          ]
        },
        "alert": "LA GRAN TRAMPA DEL EXAMEN: «You mustn't come» = no vengas (prohibido). «You don't have to come» = no hace falta que vengas (si quieres, ven). HAVE TO usa DO/DOES: Does he have to…? ✓ / He doesn't have to… ✓"
      },
      {
        "title": "SHOULD, WILL y WOULD: consejo, futuro y cortesía",
        "body": "SHOULD (y OUGHT TO, más formal) = debería: sirve para dar consejos y recomendaciones, más suave que MUST. WILL expresa futuro, decisiones del momento y promesas (por eso aparece en el First Conditional). WOULD = «-ría»: cortesía, deseos (I would like = me gustaría) y el Second Conditional.",
        "table": {
          "head": [
            "Modal",
            "Uso",
            "Ejemplo traducido"
          ],
          "rows": [
            [
              "SHOULD",
              "Consejo",
              "You should see a doctor. → Deberías ver a un médico."
            ],
            [
              "SHOULDN'T",
              "Consejo negativo",
              "You shouldn't eat so much sugar. → No deberías comer tanta azúcar."
            ],
            [
              "OUGHT TO",
              "Consejo (formal)",
              "We ought to leave now. → Deberíamos irnos ya."
            ],
            [
              "WILL",
              "Futuro / promesa",
              "I will call you tonight. → Te llamaré esta noche."
            ],
            [
              "WOULD",
              "Cortesía / deseo",
              "Would you like some coffee? → ¿Le gustaría un café?"
            ]
          ]
        },
        "examples": {
          "aff": [
            [
              "You should drink more water.",
              "Deberías tomar más agua."
            ],
            [
              "You ought to see a dentist.",
              "Deberías ver a un dentista."
            ],
            [
              "I would like a sandwich, please.",
              "Me gustaría un sándwich, por favor."
            ]
          ],
          "neg": [
            [
              "He shouldn't drive so fast.",
              "Él no debería conducir tan rápido."
            ],
            [
              "You ought not to lie.",
              "No deberías mentir."
            ],
            [
              "She won't (will not) be late.",
              "Ella no llegará tarde."
            ]
          ],
          "int": [
            [
              "Should I tell her the truth?",
              "¿Debería decirle la verdad?"
            ],
            [
              "Would you help me with this box?",
              "¿Me ayudarías con esta caja?"
            ]
          ]
        },
        "alert": "Escala de fuerza: SHOULD (te lo recomiendo) < HAVE TO (te lo exigen) < MUST (es obligatorio). You should to rest ✗ → You should rest ✓. Trampa de examen: OUGHT TO sí lleva TO → You ought to rest ✓ / You ought rest ✗. Negativo: ought not to."
      }
    ],
    "exercises": [
      {
        "type": "mc",
        "prompt": "1. She ___ speak three languages.",
        "options": [
          "can",
          "cans",
          "can to",
          "is can"
        ],
        "answer": "can",
        "rule": "Los modales no llevan -s ni TO."
      },
      {
        "type": "mc",
        "prompt": "2. Elige la oración correcta.",
        "options": [
          "He can speaks English.",
          "He can speak English.",
          "He cans speak English."
        ],
        "answer": "He can speak English.",
        "rule": "Modal + V1 (sin -s)."
      },
      {
        "type": "mc",
        "prompt": "3. ___ you help me, please? (petición educada)",
        "options": [
          "Could",
          "Must",
          "Might",
          "Should"
        ],
        "answer": "Could",
        "rule": "COULD sirve para peticiones educadas."
      },
      {
        "type": "mc",
        "prompt": "4. You ___ smoke in the hospital. It's forbidden.",
        "options": [
          "don't have to",
          "mustn't",
          "shouldn't to",
          "might not"
        ],
        "answer": "mustn't",
        "rule": "Prohibición → MUSTN'T."
      },
      {
        "type": "mc",
        "prompt": "5. Tomorrow is a holiday. We ___ go to work.",
        "options": [
          "mustn't",
          "don't have to",
          "can't",
          "must"
        ],
        "answer": "don't have to",
        "rule": "Falta de obligación (no es necesario) → DON'T HAVE TO."
      },
      {
        "type": "mc",
        "prompt": "6. He has a Ferrari and a mansion. He ___ be rich.",
        "options": [
          "must",
          "can't",
          "should",
          "mustn't"
        ],
        "answer": "must",
        "rule": "Deducción lógica casi segura → MUST."
      },
      {
        "type": "text",
        "prompt": "7. Consejo: You look sick. You ___ see a doctor.",
        "answer": [
          "should",
          "ought to"
        ],
        "rule": "Consejo → SHOULD + V1."
      },
      {
        "type": "mc",
        "prompt": "8. Take an umbrella. It ___ rain later.",
        "options": [
          "might",
          "must",
          "can",
          "has to"
        ],
        "answer": "might",
        "rule": "Posibilidad (tal vez) → MIGHT / MAY."
      },
      {
        "type": "mc",
        "prompt": "9. Pregunta correcta con HAVE TO:",
        "options": [
          "Does she has to work?",
          "Does she have to work?",
          "Has she to work?"
        ],
        "answer": "Does she have to work?",
        "rule": "HAVE TO usa DOES y después HAVE en base."
      },
      {
        "type": "text",
        "prompt": "10. Pasado de MUST: Yesterday I ___ wait two hours.",
        "answer": [
          "had to"
        ],
        "rule": "El pasado de MUST / HAVE TO es HAD TO."
      },
      {
        "type": "mc",
        "prompt": "11. Consejo formal: You ___ apologize to her.",
        "options": [
          "ought",
          "ought to",
          "ought to to",
          "should to"
        ],
        "answer": "ought to",
        "rule": "OUGHT TO = SHOULD, pero siempre lleva TO + V1."
      }
    ]
  },
  {
    "id": 13,
    "slug": "tiempos-futuros",
    "short": "Tiempos Futuros",
    "title": "Tiempos Futuros: WILL, BE GOING TO, Presente Continuo, Future Continuous & Future Perfect",
    "summary": "Cómo hablar del futuro según sea una decisión del momento, un plan, una cita fija, una acción en curso o algo ya terminado.",
    "sections": [
      {
        "title": "WILL vs BE GOING TO: la diferencia clave",
        "body": "Ambos se traducen como futuro, pero no son intercambiables en un examen. WILL se usa para decisiones espontáneas (las tomas en el momento de hablar), promesas, ofrecimientos y predicciones basadas en opinión, sin evidencia. BE GOING TO se usa para planes e intenciones decididos ANTES de hablar y para predicciones con evidencia visible ahora mismo.",
        "formula": [
          "WILL: S + WILL + V1   (−) S + WON'T + V1   (?) WILL + S + V1 ?",
          "GOING TO: S + AM / IS / ARE + GOING TO + V1   (−) S + AM / IS / ARE + NOT + GOING TO + V1   (?) AM / IS / ARE + S + GOING TO + V1 ?"
        ],
        "table": {
          "head": [
            "Uso",
            "WILL",
            "BE GOING TO"
          ],
          "rows": [
            [
              "Decisión",
              "Espontánea: The phone is ringing. I'll answer it. → Suena el teléfono. Yo contesto.",
              "Planeada: I'm going to visit my aunt on Sunday. → Voy a visitar a mi tía el domingo."
            ],
            [
              "Predicción",
              "Sin evidencia (opinión): I think Colombia will win. → Creo que Colombia ganará.",
              "Con evidencia presente: Look at those clouds! It's going to rain. → ¡Mira esas nubes! Va a llover."
            ],
            [
              "Promesa / ofrecimiento",
              "I'll help you with your homework. → Te ayudaré con tu tarea.",
              "—"
            ],
            [
              "Intención",
              "—",
              "She's going to study medicine. → Ella va a estudiar medicina."
            ]
          ]
        },
        "examples": {
          "aff": [
            [
              "I'm thirsty. — I'll get you some water.",
              "Tengo sed. — Te traigo agua."
            ],
            [
              "We're going to buy a new car next month.",
              "Vamos a comprar un carro nuevo el próximo mes."
            ]
          ],
          "neg": [
            [
              "I won't tell anyone, I promise.",
              "No le diré a nadie, lo prometo."
            ],
            [
              "He isn't going to come to the party.",
              "Él no va a venir a la fiesta."
            ]
          ],
          "int": [
            [
              "Will you marry me?",
              "¿Te casarás conmigo?"
            ],
            [
              "Are you going to watch the match tonight?",
              "¿Vas a ver el partido esta noche?"
            ]
          ]
        },
        "alert": "Pistas del examen: «I think / probably / I promise / I'm sure» → WILL. «Look! / Be careful! / ya lo decidí / evidencia visible» → GOING TO. WON'T = will not."
      },
      {
        "title": "Presente Continuo con valor de futuro: citas ya fijadas",
        "body": "Cuando algo está organizado con fecha, hora, lugar u otras personas (una cita médica, un vuelo, una reunión), los nativos usan el Presente Continuo aunque hablen del futuro. Siempre lleva una expresión de tiempo futuro (tomorrow, at 8, next Friday) para que no se confunda con el presente.",
        "formula": [
          "(+) S + AM / IS / ARE + V-ing + expresión de futuro",
          "(−) S + AM / IS / ARE + NOT + V-ing + expresión de futuro",
          "(?) AM / IS / ARE + S + V-ing + expresión de futuro ?"
        ],
        "table": {
          "head": [
            "Forma",
            "Grado de organización",
            "Ejemplo traducido"
          ],
          "rows": [
            [
              "WILL",
              "Ninguno: se decide ahora",
              "I'll call the doctor. → Llamaré al médico."
            ],
            [
              "BE GOING TO",
              "Intención o plan",
              "I'm going to see the doctor. → Voy a ir al médico."
            ],
            [
              "Presente Continuo",
              "Cita fijada (fecha / hora)",
              "I'm seeing the doctor at 10 tomorrow. → Mañana a las 10 veo al médico."
            ]
          ]
        },
        "examples": {
          "aff": [
            [
              "I'm flying to Madrid tomorrow morning.",
              "Mañana por la mañana vuelo a Madrid."
            ],
            [
              "We're meeting the director at 3 p.m.",
              "Nos reunimos con el director a las 3 p. m."
            ]
          ],
          "neg": [
            [
              "She isn't working next Saturday.",
              "Ella no trabaja el próximo sábado."
            ],
            [
              "They aren't coming to dinner tonight.",
              "Ellos no vienen a cenar esta noche."
            ]
          ],
          "int": [
            [
              "What are you doing this weekend?",
              "¿Qué vas a hacer este fin de semana?"
            ],
            [
              "Is he leaving on Friday?",
              "¿Él se va el viernes?"
            ]
          ]
        },
        "alert": "Los verbos estáticos (know, like, want) no usan esta forma: I'm knowing tomorrow ✗. Después de WHEN / AS SOON AS / BEFORE / AFTER / UNTIL se usa Presente Simple, no WILL: When I arrive, I'll call you ✓ (When I will arrive ✗)."
      },
      {
        "title": "Future Continuous (WILL BE + -ING): una acción en curso en el futuro",
        "body": "Describe algo que estará pasando (en progreso) en un momento concreto del futuro. Equivale a «estaré + -ando / -iendo». También sirve para preguntar planes de forma cortés.",
        "formula": [
          "(+) S + WILL BE + V-ing",
          "(−) S + WON'T BE + V-ing",
          "(?) WILL + S + BE + V-ing ?"
        ],
        "examples": {
          "aff": [
            [
              "This time tomorrow, I will be lying on the beach.",
              "Mañana a esta hora estaré acostado en la playa."
            ],
            [
              "At 9 p.m. we'll be watching the final.",
              "A las 9 p. m. estaremos viendo la final."
            ]
          ],
          "neg": [
            [
              "Don't call at 8; I won't be working then.",
              "No llames a las 8; a esa hora no estaré trabajando."
            ],
            [
              "She won't be sleeping at midnight.",
              "Ella no estará durmiendo a medianoche."
            ]
          ],
          "int": [
            [
              "Will you be using the car tonight?",
              "¿Vas a estar usando el carro esta noche?"
            ],
            [
              "What will you be doing at 6?",
              "¿Qué estarás haciendo a las 6?"
            ]
          ]
        },
        "alert": "Expresiones típicas: this time tomorrow / next week, at + hora + tomorrow. No olvides BE: I will working ✗ → I will be working ✓."
      },
      {
        "title": "Future Perfect (WILL HAVE + V3): algo que ya habrá terminado",
        "body": "Indica que una acción estará TERMINADA antes de un momento del futuro. Equivale a «habré + participio». La pista casi siempre es BY (para / antes de): by 2030, by Friday, by the time you arrive.",
        "formula": [
          "(+) S + WILL HAVE + V3",
          "(−) S + WON'T HAVE + V3",
          "(?) WILL + S + HAVE + V3 ?"
        ],
        "table": {
          "head": [
            "Tiempo",
            "Idea",
            "Ejemplo traducido"
          ],
          "rows": [
            [
              "Future Continuous",
              "En curso en ese momento",
              "At 8 I'll be cooking. → A las 8 estaré cocinando."
            ],
            [
              "Future Perfect",
              "Ya terminado antes de ese momento",
              "By 8 I'll have cooked dinner. → Para las 8 ya habré preparado la cena."
            ]
          ]
        },
        "examples": {
          "aff": [
            [
              "By 2030, she will have finished university.",
              "Para 2030, ella habrá terminado la universidad."
            ],
            [
              "The film will have started by the time we arrive.",
              "La película ya habrá empezado cuando lleguemos."
            ]
          ],
          "neg": [
            [
              "I won't have finished the report by Monday.",
              "No habré terminado el informe para el lunes."
            ],
            [
              "They won't have left yet.",
              "Ellos todavía no se habrán ido."
            ]
          ],
          "int": [
            [
              "Will you have read the book by Friday?",
              "¿Habrás leído el libro para el viernes?"
            ],
            [
              "How much will we have saved by December?",
              "¿Cuánto habremos ahorrado para diciembre?"
            ]
          ]
        },
        "alert": "WILL HAVE + participio (V3), nunca pasado simple: will have went ✗ → will have gone ✓."
      }
    ],
    "exercises": [
      {
        "type": "mc",
        "prompt": "Look at those black clouds! It ___ rain.",
        "options": [
          "will",
          "is going to",
          "rains"
        ],
        "answer": "is going to",
        "rule": "Predicción con evidencia visible ahora → BE GOING TO."
      },
      {
        "type": "mc",
        "prompt": "The phone is ringing. — OK, I ___ it.",
        "options": [
          "'ll answer",
          "'m going to answer",
          "answer"
        ],
        "answer": "'ll answer",
        "rule": "Decisión espontánea en el momento de hablar → WILL."
      },
      {
        "type": "mc",
        "prompt": "I've already bought the tickets. We ___ see the concert on Saturday.",
        "options": [
          "will",
          "are going to"
        ],
        "answer": "are going to",
        "rule": "Plan decidido antes de hablar → BE GOING TO."
      },
      {
        "type": "mc",
        "prompt": "I think Brazil ___ the next World Cup.",
        "options": [
          "will win",
          "is winning",
          "wins"
        ],
        "answer": "will win",
        "rule": "Predicción basada en opinión (I think) → WILL."
      },
      {
        "type": "mc",
        "prompt": "I ___ the dentist at 4 p.m. tomorrow. It's in my calendar.",
        "options": [
          "see",
          "am seeing",
          "will have seen"
        ],
        "answer": "am seeing",
        "rule": "Cita fijada con hora → Presente Continuo con valor de futuro."
      },
      {
        "type": "mc",
        "prompt": "When she ___, we will start dinner.",
        "options": [
          "arrives",
          "will arrive",
          "is going to arrive"
        ],
        "answer": "arrives",
        "rule": "Después de WHEN (futuro) va Presente Simple, nunca WILL."
      },
      {
        "type": "mc",
        "prompt": "This time tomorrow I ___ on a plane to Lima.",
        "options": [
          "will fly",
          "will be flying",
          "will have flown"
        ],
        "answer": "will be flying",
        "rule": "Acción en curso en un momento futuro → WILL BE + -ing."
      },
      {
        "type": "mc",
        "prompt": "By 2030 they ___ the new metro line.",
        "options": [
          "will build",
          "will be building",
          "will have built"
        ],
        "answer": "will have built",
        "rule": "Terminado antes de un momento futuro (BY) → WILL HAVE + V3."
      },
      {
        "type": "text",
        "prompt": "Promesa: I ___ (not / tell) anyone your secret. (Escribe la contracción)",
        "answer": [
          "won't tell"
        ],
        "rule": "Promesa negativa → WON'T + V1."
      },
      {
        "type": "text",
        "prompt": "By Friday, I ___ (finish) the project. (Future Perfect)",
        "answer": [
          "will have finished",
          "'ll have finished"
        ],
        "rule": "Future Perfect: WILL HAVE + participio (finished)."
      }
    ]
  }
];

export const englishVerbs: { base: string; past: string; participle: string; meaning: string }[] = [
  {
    "base": "be",
    "past": "was / were",
    "participle": "been",
    "meaning": "ser / estar"
  },
  {
    "base": "have",
    "past": "had",
    "participle": "had",
    "meaning": "tener / haber"
  },
  {
    "base": "do",
    "past": "did",
    "participle": "done",
    "meaning": "hacer"
  },
  {
    "base": "say",
    "past": "said",
    "participle": "said",
    "meaning": "decir"
  },
  {
    "base": "go",
    "past": "went",
    "participle": "gone",
    "meaning": "ir"
  },
  {
    "base": "get",
    "past": "got",
    "participle": "got / gotten",
    "meaning": "obtener / conseguir / llegar"
  },
  {
    "base": "make",
    "past": "made",
    "participle": "made",
    "meaning": "hacer / fabricar"
  },
  {
    "base": "know",
    "past": "knew",
    "participle": "known",
    "meaning": "saber / conocer"
  },
  {
    "base": "think",
    "past": "thought",
    "participle": "thought",
    "meaning": "pensar / creer"
  },
  {
    "base": "take",
    "past": "took",
    "participle": "taken",
    "meaning": "tomar / llevar"
  },
  {
    "base": "see",
    "past": "saw",
    "participle": "seen",
    "meaning": "ver"
  },
  {
    "base": "come",
    "past": "came",
    "participle": "come",
    "meaning": "venir"
  },
  {
    "base": "want",
    "past": "wanted",
    "participle": "wanted",
    "meaning": "querer"
  },
  {
    "base": "use",
    "past": "used",
    "participle": "used",
    "meaning": "usar"
  },
  {
    "base": "find",
    "past": "found",
    "participle": "found",
    "meaning": "encontrar"
  },
  {
    "base": "give",
    "past": "gave",
    "participle": "given",
    "meaning": "dar"
  },
  {
    "base": "tell",
    "past": "told",
    "participle": "told",
    "meaning": "decir / contar"
  },
  {
    "base": "work",
    "past": "worked",
    "participle": "worked",
    "meaning": "trabajar"
  },
  {
    "base": "call",
    "past": "called",
    "participle": "called",
    "meaning": "llamar"
  },
  {
    "base": "try",
    "past": "tried",
    "participle": "tried",
    "meaning": "intentar / probar"
  },
  {
    "base": "ask",
    "past": "asked",
    "participle": "asked",
    "meaning": "preguntar / pedir"
  },
  {
    "base": "need",
    "past": "needed",
    "participle": "needed",
    "meaning": "necesitar"
  },
  {
    "base": "feel",
    "past": "felt",
    "participle": "felt",
    "meaning": "sentir"
  },
  {
    "base": "become",
    "past": "became",
    "participle": "become",
    "meaning": "convertirse en / llegar a ser"
  },
  {
    "base": "leave",
    "past": "left",
    "participle": "left",
    "meaning": "salir / dejar"
  },
  {
    "base": "put",
    "past": "put",
    "participle": "put",
    "meaning": "poner"
  },
  {
    "base": "mean",
    "past": "meant",
    "participle": "meant",
    "meaning": "significar / querer decir"
  },
  {
    "base": "keep",
    "past": "kept",
    "participle": "kept",
    "meaning": "mantener / guardar"
  },
  {
    "base": "let",
    "past": "let",
    "participle": "let",
    "meaning": "dejar / permitir"
  },
  {
    "base": "begin",
    "past": "began",
    "participle": "begun",
    "meaning": "comenzar"
  },
  {
    "base": "seem",
    "past": "seemed",
    "participle": "seemed",
    "meaning": "parecer"
  },
  {
    "base": "help",
    "past": "helped",
    "participle": "helped",
    "meaning": "ayudar"
  },
  {
    "base": "talk",
    "past": "talked",
    "participle": "talked",
    "meaning": "hablar / conversar"
  },
  {
    "base": "turn",
    "past": "turned",
    "participle": "turned",
    "meaning": "girar / convertir"
  },
  {
    "base": "start",
    "past": "started",
    "participle": "started",
    "meaning": "empezar"
  },
  {
    "base": "show",
    "past": "showed",
    "participle": "shown",
    "meaning": "mostrar"
  },
  {
    "base": "hear",
    "past": "heard",
    "participle": "heard",
    "meaning": "oír"
  },
  {
    "base": "play",
    "past": "played",
    "participle": "played",
    "meaning": "jugar / tocar un instrumento"
  },
  {
    "base": "run",
    "past": "ran",
    "participle": "run",
    "meaning": "correr"
  },
  {
    "base": "move",
    "past": "moved",
    "participle": "moved",
    "meaning": "mover / mudarse"
  },
  {
    "base": "like",
    "past": "liked",
    "participle": "liked",
    "meaning": "gustar"
  },
  {
    "base": "live",
    "past": "lived",
    "participle": "lived",
    "meaning": "vivir"
  },
  {
    "base": "believe",
    "past": "believed",
    "participle": "believed",
    "meaning": "creer"
  },
  {
    "base": "hold",
    "past": "held",
    "participle": "held",
    "meaning": "sostener / sujetar"
  },
  {
    "base": "bring",
    "past": "brought",
    "participle": "brought",
    "meaning": "traer"
  },
  {
    "base": "happen",
    "past": "happened",
    "participle": "happened",
    "meaning": "ocurrir / suceder"
  },
  {
    "base": "write",
    "past": "wrote",
    "participle": "written",
    "meaning": "escribir"
  },
  {
    "base": "provide",
    "past": "provided",
    "participle": "provided",
    "meaning": "proporcionar"
  },
  {
    "base": "sit",
    "past": "sat",
    "participle": "sat",
    "meaning": "sentarse"
  },
  {
    "base": "stand",
    "past": "stood",
    "participle": "stood",
    "meaning": "estar de pie"
  },
  {
    "base": "lose",
    "past": "lost",
    "participle": "lost",
    "meaning": "perder"
  },
  {
    "base": "pay",
    "past": "paid",
    "participle": "paid",
    "meaning": "pagar"
  },
  {
    "base": "meet",
    "past": "met",
    "participle": "met",
    "meaning": "conocer / reunirse con"
  },
  {
    "base": "include",
    "past": "included",
    "participle": "included",
    "meaning": "incluir"
  },
  {
    "base": "continue",
    "past": "continued",
    "participle": "continued",
    "meaning": "continuar"
  },
  {
    "base": "set",
    "past": "set",
    "participle": "set",
    "meaning": "poner / establecer"
  },
  {
    "base": "learn",
    "past": "learned / learnt",
    "participle": "learned / learnt",
    "meaning": "aprender"
  },
  {
    "base": "change",
    "past": "changed",
    "participle": "changed",
    "meaning": "cambiar"
  },
  {
    "base": "lead",
    "past": "led",
    "participle": "led",
    "meaning": "liderar / guiar"
  },
  {
    "base": "understand",
    "past": "understood",
    "participle": "understood",
    "meaning": "entender"
  },
  {
    "base": "watch",
    "past": "watched",
    "participle": "watched",
    "meaning": "mirar / observar"
  },
  {
    "base": "follow",
    "past": "followed",
    "participle": "followed",
    "meaning": "seguir"
  },
  {
    "base": "stop",
    "past": "stopped",
    "participle": "stopped",
    "meaning": "parar / detener"
  },
  {
    "base": "create",
    "past": "created",
    "participle": "created",
    "meaning": "crear"
  },
  {
    "base": "speak",
    "past": "spoke",
    "participle": "spoken",
    "meaning": "hablar"
  },
  {
    "base": "read",
    "past": "read",
    "participle": "read",
    "meaning": "leer"
  },
  {
    "base": "allow",
    "past": "allowed",
    "participle": "allowed",
    "meaning": "permitir"
  },
  {
    "base": "add",
    "past": "added",
    "participle": "added",
    "meaning": "añadir"
  },
  {
    "base": "spend",
    "past": "spent",
    "participle": "spent",
    "meaning": "gastar / pasar tiempo"
  },
  {
    "base": "grow",
    "past": "grew",
    "participle": "grown",
    "meaning": "crecer / cultivar"
  },
  {
    "base": "open",
    "past": "opened",
    "participle": "opened",
    "meaning": "abrir"
  },
  {
    "base": "walk",
    "past": "walked",
    "participle": "walked",
    "meaning": "caminar"
  },
  {
    "base": "win",
    "past": "won",
    "participle": "won",
    "meaning": "ganar"
  },
  {
    "base": "offer",
    "past": "offered",
    "participle": "offered",
    "meaning": "ofrecer"
  },
  {
    "base": "remember",
    "past": "remembered",
    "participle": "remembered",
    "meaning": "recordar"
  },
  {
    "base": "love",
    "past": "loved",
    "participle": "loved",
    "meaning": "amar / encantar"
  },
  {
    "base": "consider",
    "past": "considered",
    "participle": "considered",
    "meaning": "considerar"
  },
  {
    "base": "buy",
    "past": "bought",
    "participle": "bought",
    "meaning": "comprar"
  },
  {
    "base": "wait",
    "past": "waited",
    "participle": "waited",
    "meaning": "esperar"
  },
  {
    "base": "serve",
    "past": "served",
    "participle": "served",
    "meaning": "servir"
  },
  {
    "base": "die",
    "past": "died",
    "participle": "died",
    "meaning": "morir"
  },
  {
    "base": "send",
    "past": "sent",
    "participle": "sent",
    "meaning": "enviar"
  },
  {
    "base": "expect",
    "past": "expected",
    "participle": "expected",
    "meaning": "esperar / prever"
  },
  {
    "base": "build",
    "past": "built",
    "participle": "built",
    "meaning": "construir"
  },
  {
    "base": "stay",
    "past": "stayed",
    "participle": "stayed",
    "meaning": "quedarse / permanecer"
  },
  {
    "base": "fall",
    "past": "fell",
    "participle": "fallen",
    "meaning": "caer"
  },
  {
    "base": "cut",
    "past": "cut",
    "participle": "cut",
    "meaning": "cortar"
  },
  {
    "base": "reach",
    "past": "reached",
    "participle": "reached",
    "meaning": "alcanzar / llegar a"
  },
  {
    "base": "kill",
    "past": "killed",
    "participle": "killed",
    "meaning": "matar"
  },
  {
    "base": "raise",
    "past": "raised",
    "participle": "raised",
    "meaning": "levantar / criar"
  },
  {
    "base": "eat",
    "past": "ate",
    "participle": "eaten",
    "meaning": "comer"
  },
  {
    "base": "drink",
    "past": "drank",
    "participle": "drunk",
    "meaning": "beber"
  },
  {
    "base": "drive",
    "past": "drove",
    "participle": "driven",
    "meaning": "conducir"
  },
  {
    "base": "sleep",
    "past": "slept",
    "participle": "slept",
    "meaning": "dormir"
  },
  {
    "base": "choose",
    "past": "chose",
    "participle": "chosen",
    "meaning": "elegir"
  },
  {
    "base": "break",
    "past": "broke",
    "participle": "broken",
    "meaning": "romper"
  },
  {
    "base": "teach",
    "past": "taught",
    "participle": "taught",
    "meaning": "enseñar"
  },
  {
    "base": "study",
    "past": "studied",
    "participle": "studied",
    "meaning": "estudiar"
  },
  {
    "base": "finish",
    "past": "finished",
    "participle": "finished",
    "meaning": "terminar"
  },
  {
    "base": "visit",
    "past": "visited",
    "participle": "visited",
    "meaning": "visitar"
  }
];
