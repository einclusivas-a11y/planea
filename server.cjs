var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_dotenv = __toESM(require("dotenv"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
import_dotenv.default.config();
var app = (0, import_express.default)();
app.use(import_express.default.json());
var PORT = 3e3;
var apiKey = process.env.GEMINI_API_KEY;
var ai = null;
if (apiKey) {
  ai = new import_genai.GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build"
      }
    }
  });
  console.log("PLANEA: Gemini API client initialized successfully.");
} else {
  console.warn("PLANEA: GEMINI_API_KEY environment variable not found. Fallback offline-simulated AI mode will be active.");
}
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    aiConfigured: !!ai,
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  });
});
app.post("/api/generate-plan", async (req, res) => {
  const { subject, grade, topic } = req.body;
  if (!subject || !grade || !topic) {
    return res.status(400).json({ error: "Missing required fields: subject, grade, topic" });
  }
  if (!ai) {
    console.log(`PLANEA [Offline Fallback]: Simulating generation for ${topic} (${subject} - ${grade})`);
    return res.json(generateFallbackPlan(subject, grade, topic));
  }
  try {
    const prompt = `Crea una propuesta de planificaci\xF3n curricular pedag\xF3gica altamente profesional y detallada para la asignatura de "${subject}" enfocado en el nivel de "${grade}", espec\xEDficamente para la unidad/tema: "${topic}".
Proporciona los datos acad\xE9micos estruturados exactamente de acuerdo al esquema solicitado en castellano educativo. Aseg\xFArate de redactar en tono formal institucional y de alta precisi\xF3n pedag\xF3gica.`;
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Eres un asesor pedag\xF3gico experto en dise\xF1o curricular del programa PLANEA. Dise\xF1as planificaciones de clase rigurosas, interactivas, estructuradas en Inicio, Desarrollo y Cierre, alineadas con metodolog\xEDas activas y r\xFAbricas de evaluaci\xF3n modernas.",
        responseMimeType: "application/json",
        responseSchema: {
          type: import_genai.Type.OBJECT,
          required: ["title", "objectiveGeneral", "objectivesSpecific", "conceptualDescription", "conceptual", "procedural", "actitudinal", "activities", "evaluationIndicators"],
          properties: {
            title: {
              type: import_genai.Type.STRING,
              description: "Un t\xEDtulo oficial y elegante para la clase o unidad basado en el tema. Ej: 'Comprensi\xF3n Integral de los Enlaces Qu\xEDmicos y Moleculares'"
            },
            objectiveGeneral: {
              type: import_genai.Type.STRING,
              description: "Un objetivo general redactado en infinitivo que indique qu\xE9 aprender\xE1n, c\xF3mo y para qu\xE9."
            },
            objectivesSpecific: {
              type: import_genai.Type.ARRAY,
              items: { type: import_genai.Type.STRING },
              description: "Tres objetivos espec\xEDficos rigurosos de aprendizaje medibles en infinitivo."
            },
            conceptual: {
              type: import_genai.Type.BOOLEAN,
              description: "Indicar si aborda contenidos conceptuales conceptuales (verdadero)."
            },
            procedural: {
              type: import_genai.Type.BOOLEAN,
              description: "Indicar si aborda contenidos procedimentales (verdadero)."
            },
            actitudinal: {
              type: import_genai.Type.BOOLEAN,
              description: "Indicar si aborda contenidos actitudinales (verdadero)."
            },
            conceptualDescription: {
              type: import_genai.Type.STRING,
              description: "Descripci\xF3n tem\xE1tica detallada de la sesi\xF3n que incluye los conceptos y saberes fundamentales organizados de manera clara."
            },
            activities: {
              type: import_genai.Type.ARRAY,
              description: "La secuencia de actividades detalladas para la sesi\xF3n conteniendo exactamente 3 actividades (una por cada fase: Inicio, Desarrollo y Cierre).",
              items: {
                type: import_genai.Type.OBJECT,
                required: ["phase", "title", "duration", "description", "resources"],
                properties: {
                  phase: {
                    type: import_genai.Type.STRING,
                    description: "Debe ser estrictamente uno de: 'inicio', 'desarrollo', 'cierre'."
                  },
                  title: {
                    type: import_genai.Type.STRING,
                    description: "Nombre interactivo de la actividad. Ej: 'Lluvia de Ideas y Modelado Conceptual'"
                  },
                  duration: {
                    type: import_genai.Type.STRING,
                    description: "Duraci\xF3n en minutos o formato texto. Ej: '25 min'"
                  },
                  description: {
                    type: import_genai.Type.STRING,
                    description: "Explicaci\xF3n paso a paso de lo que realizar\xE1 el docente y los estudiantes con detalle pedag\xF3gico."
                  },
                  resources: {
                    type: import_genai.Type.ARRAY,
                    items: { type: import_genai.Type.STRING },
                    description: "Materiales o enlaces educativos. Ej: ['Plataforma Interactiva PLANEA', 'PDF_Estructura_Atomica.pdf']"
                  }
                }
              }
            },
            evaluationIndicators: {
              type: import_genai.Type.STRING,
              description: "Indicadores clave de logro o desempe\xF1o espec\xEDficos para evaluar el aprendizaje de esta sesi\xF3n de manera cuantitativa y cualitativa."
            }
          }
        }
      }
    });
    const text = response.text;
    if (!text) {
      throw new Error("No text response from Gemini API");
    }
    const planData = JSON.parse(text.trim());
    return res.json(planData);
  } catch (error) {
    console.error("PLANEA: Error generating lesson plan with Gemini:", error);
    return res.json(generateFallbackPlan(subject, grade, topic));
  }
});
function generateFallbackPlan(subject, grade, topic) {
  const lowerTopic = topic.toLowerCase();
  const isQuimica = lowerTopic.includes("atom") || lowerTopic.includes("quim") || lowerTopic.includes("enlace") || lowerTopic.includes("materia");
  const isPensamiento = lowerTopic.includes("pens") || lowerTopic.includes("critic") || lowerTopic.includes("filosof");
  if (isQuimica) {
    return {
      title: `Unidad did\xE1ctica: An\xE1lisis de ${topic}`,
      objectiveGeneral: `Comprender los principios y teor\xEDas de ${topic} mediante la investigaci\xF3n conceptual y experimentaci\xF3n interactiva para aplicar estos saberes en situaciones cotidianas y tecnol\xF3gicas.`,
      objectivesSpecific: [
        `Identificar las caracter\xEDsticas del concepto de ${topic} relacion\xE1ndolas con su contexto hist\xF3rico y cient\xEDfico.`,
        `Desarrollar soluciones o explicaciones a problem\xE1ticas asociadas con ${topic} en equipos colaborativos de trabajo.`,
        `Valorar la importancia de la investigaci\xF3n y el rigor cient\xEDfico en el entendimiento de los fen\xF3menos qu\xEDmicos contempor\xE1neos.`
      ],
      conceptual: true,
      procedural: true,
      actitudinal: true,
      conceptualDescription: `1. Marco Te\xF3rico: Definici\xF3n y postulados esenciales del tema de ${topic}.
2. Aplicaciones Pr\xE1cticas: Los modelos representativos y su utilidad en la qu\xEDmica avanzada.
3. Enfoque Ambiental: Implicaciones de los experimentos en el cuidado de recursos y la sostenibilidad industrial.
4. Ejercicios Resueltos: Ejemplos pr\xE1cticos y modelado termodin\xE1mico.`,
      activities: [
        {
          phase: "inicio",
          title: `Lluvia de Ideas: Exploraci\xF3n de saberes previos acerca de ${topic}`,
          duration: "15 min",
          description: "El docente inicia planteando una pregunta gatillante sobre c\xF3mo interact\xFAa este fen\xF3meno en la vida diaria. Los estudiantes participan voluntariamente usando paneles virtuales interactivos o tarjetas f\xEDsicas, mapeando ideas clave en la pizarra compartida.",
          resources: ["Plataforma Digital PLANEA", "Proyector \xC1ulico", "Gu\xEDa de Lectura R\xE1pida"]
        },
        {
          phase: "desarrollo",
          title: `Simulador Virtual de Laboratorio y An\xE1lisis de Estructuras`,
          duration: "45 min",
          description: "Los estudiantes de agrupan en equipos de 4 integrantes para correr el simulador educativo virtual de PLANEA en tabletas o equipos personales. Manipular\xE1n variables y observar\xE1n la composici\xF3n e interacciones moleculares, documentando sus conclusiones en su reporte pedag\xF3gico.",
          resources: ["Simulador Cient\xEDfico PLANEA", "Tabletas del Nivel", "Cuadernillo de Pr\xE1cticas de Laboratorio"]
        },
        {
          phase: "cierre",
          title: `Ticket de Salida y Feedback Colaborativo`,
          duration: "20 min",
          description: "Cierre metacognitivo donde los estudiantes responden de forma individual a tres preguntas clave impresas en el Ticket de Salida: \xBFQu\xE9 entend\xED hoy? \xBFQu\xE9 duda persiste? \xBFC\xF3mo lo aplico? El docente revisa al azar y ofrece retroalimentaci\xF3n orientadora.",
          resources: ["Ticket de Salida Impreso", "R\xFAbrica de Logros Educativos"]
        }
      ],
      evaluationIndicators: `- Explica el principio detr\xE1s de ${topic} con vocabulario claro, t\xE9cnico e ideas precisas de dise\xF1o.
- Colabora activamente en su equipo cient\xEDfico, demostrando participaci\xF3n solidaria.
- Elabora un reporte cient\xEDfico preciso donde sustenta la hip\xF3tesis planteada empleando datos del simulador.`
    };
  } else if (isPensamiento) {
    return {
      title: `Seminario de ${topic}`,
      objectiveGeneral: `Fomentar las habilidades l\xF3gicas y cr\xEDticas ligadas a ${topic} mediante el debate estructurado y el an\xE1lisis de dilemas \xE9ticos actuales para incentivar una toma de decisiones responsable y reflexiva.`,
      objectivesSpecific: [
        `Reconocer sesgos cognitivos y falacias en textos argumentativos y discursos cotidianos del entorno.`,
        `Evaluar argumentos formales utilizando matrices de validaci\xF3n pedag\xF3gica proporcionadas.`,
        `Argumentar posiciones racionales frente a contradicciones complejas con asertividad y fundamentos s\xF3lidos.`
      ],
      conceptual: true,
      procedural: true,
      actitudinal: true,
      conceptualDescription: `1. Introducci\xF3n al Razonamiento: Los argumentos inductivos y deductivos.
2. Los Criterios de Validez: Estructuras v\xE1lidas vs. falsas.
3. Los Sesgos de Confirmaci\xF3n en la era digital y manipulaci\xF3n de medios de comunicaci\xF3n.
4. \xC9tica de la Comunicaci\xF3n y debate constructivo social.`,
      activities: [
        {
          phase: "inicio",
          title: "El Dilema del Puente: Toma de Decisiones Complejas",
          duration: "20 min",
          description: "Se entrega a los alumnos un caso pr\xE1ctico donde deben decidir salvar recursos o vidas bajo una premisa racionalizada. Se debaten libremente las primeras posturas para dar entrada conceptual a los criterios l\xF3gicos.",
          resources: ["Ficha de Caso \xC9tico 4A", "Plataforma Educativa PLANEA"]
        },
        {
          phase: "desarrollo",
          title: "Debate Crucial: Taller Pr\xE1ctico de Discurso de Opini\xF3n",
          duration: "50 min",
          description: "La secci\xF3n de debate se divide en dos posturas sorteadas. Cada una debe aplicar herramientas l\xF3gicas rigurosas para refutar el argumento contrario, guardando el decoro y evitando falacias personales.",
          resources: ["Gu\xEDa de Falacias y Argumentos", "Cron\xF3metro de Tiempos de Debate"]
        },
        {
          phase: "cierre",
          title: "Bit\xE1cora de Pensamiento Cr\xEDtico Metacognitivo",
          duration: "15 min",
          description: "El estudiante escribe en su portafolio personal una reflexi\xF3n aut\xF3noma contrastando lo que pensaba antes del debate frente a su mentalidad actual, reconociendo aprendizajes clave.",
          resources: ["Bit\xE1cora Interactiva del Educ\xE1ndome", "R\xFAbrica General de Metacognici\xF3n"]
        }
      ],
      evaluationIndicators: `- Demuestra coherencia l\xF3gica interna al momento de formular refutaciones de argumentos.
- Utiliza fuentes confiables y detecta falacias estructurales con audacia acad\xE9mica.
- Escribe una autoevaluaci\xF3n sincera y cr\xEDtica sobre sus procesos reflexivos.`
    };
  } else {
    return {
      title: `Unidad de Aprendizaje: ${topic}`,
      objectiveGeneral: `Analizar en forma profunda y metodol\xF3gica el concepto representativo de ${topic} para integrar estas competencias acad\xE9micas en la resoluci\xF3n de desaf\xEDos complejos del mundo global.`,
      objectivesSpecific: [
        `Identificar las nociones basales conceptuales que componen las tem\xE1ticas de ${topic}.`,
        `Aplicar metodolog\xEDas estructuradas de PLANEA para resolver casos referenciales del tema.`,
        `Demostrar compromiso \xE9tico y cooperativo a lo largo de las din\xE1micas del aula escolar.`
      ],
      conceptual: true,
      procedural: true,
      actitudinal: true,
      conceptualDescription: `1. Marco Introductorio al tema de ${topic}.
2. An\xE1lisis sist\xE9mico de los componentes curriculares asociados.
3. Integraci\xF3n pr\xE1ctica multidisciplinaria de saberes.
4. Propuesta anal\xEDtica y conclusiones generales del aula.`,
      activities: [
        {
          phase: "inicio",
          title: `Presentaci\xF3n Tem\xE1tica Interactiva y Enfoque en ${topic}`,
          duration: "15 min",
          description: "El profesor presenta las metas de la clase en un organizador visual adaptado. Los estudiantes exponen de manera informal qu\xE9 conceptos clave conocen para tejer un mapa conceptual en la pizarra.",
          resources: ["Presentaci\xF3n Visual PLANEA", "Pizarra \xC1ulica", "Tarjetas de Colores"]
        },
        {
          phase: "desarrollo",
          title: `Taller Colaborativo de Aplicaci\xF3n de ${topic}`,
          duration: "45 min",
          description: "Los estudiantes en parejas trabajan analizando gu\xEDas de ejercicio o de lectura basadas en el software educativo PLANEA. Desarrollan una propuesta constructiva estructurada resolviendo el desaf\xEDo planteado.",
          resources: ["Gu\xEDa Metodol\xF3gica de Trabajo", "Bibliograf\xEDa Base de PLANEA", "Ficha T\xE9cnica Resumida"]
        },
        {
          phase: "cierre",
          title: `Reflexi\xF3n Unificada en Plenaria Estudiantil`,
          duration: "20 min",
          description: "Cada grupo entrega o expone su respuesta principal en formato s\xEDntesis verbal. El docente unifica criterios y aclara vocabulario fundamental para dejar sentados los conceptos del d\xEDa.",
          resources: ["M\xE9trica de Desempe\xF1o Escolar", "Ticket Evaluativo"]
        }
      ],
      evaluationIndicators: `- Organiza ideas con asertividad respondiendo al problema planteado de manera proactiva.
- Propone soluciones congruentes empleando el marco te\xF3rico de ${topic}.
- Participa activamente en din\xE1micas de equipo, respetando liderazgos y roles compartidos.`
    };
  }
}
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
    console.log("PLANEA [Development Mode]: Mounting Vite Express middleware.");
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
    console.log("PLANEA [Production Mode]: Serving statics from /dist folder.");
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PLANEA Application successfully listening and hosting at: http://0.0.0.0:${PORT}`);
  });
}
startServer();
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
//# sourceMappingURL=server.cjs.map
