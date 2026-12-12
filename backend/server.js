import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

const app = express();
const PORT = process.env.PORT || 3000;
const OLLAMA_API_KEY = process.env.OLLAMA_API_KEY;
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "gemma4:31b";
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN;

app.use(helmet());
app.use(express.json({ limit: "40kb" }));

app.use(cors({
  origin: (origin, callback) => {
    // Permite health checks sin Origin; en producción define FRONTEND_ORIGIN.
    if (!origin || !FRONTEND_ORIGIN || origin === FRONTEND_ORIGIN) {
      return callback(null, true);
    }
    return callback(new Error("Origen no autorizado por CORS."));
  },
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
}));

app.use("/api/", rateLimit({
  windowMs: 60 * 1000,
  limit: 8,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Demasiadas solicitudes. Espera un minuto e inténtalo de nuevo." }
}));

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "SIAP IPH AI" });
});

app.post("/api/iph/generate", async (req, res) => {
  if (!OLLAMA_API_KEY) {
    return res.status(503).json({ error: "El servidor no tiene configurada la clave de Ollama." });
  }

  const fields = [
    "fecha", "tipo", "municipio", "lugar", "unidad",
    "personal", "descripcion", "acciones", "resultados"
  ];

  const data = req.body || {};
  const missing = fields.filter((key) => typeof data[key] !== "string" || !data[key].trim());

  if (missing.length) {
    return res.status(400).json({ error: "Faltan campos obligatorios: " + missing.join(", ") });
  }

  const clean = {};
  const allowed = [
    "folio", "fecha", "hora", "tipo", "dependencia", "municipio",
    "lugar", "unidad", "mando", "cargo", "personal", "descripcion",
    "acciones", "resultados"
  ];

  for (const key of allowed) {
    const value = typeof data[key] === "string" ? data[key].trim() : "";
    if (value.length > 5000) {
      return res.status(400).json({ error: "Uno de los campos excede el límite permitido." });
    }
    clean[key] = value;
  }

  const systemPrompt = `
Eres el asistente de redacción del módulo IPH de SIAP.
Tu tarea es convertir exclusivamente los datos proporcionados en una narrativa policial formal,
clara, objetiva y cronológica en español.
Además, realiza automáticamente una corrección ortográfica y gramatical completa:
- Corrige errores de ortografía, acentuación y puntuación.
- Corrige errores gramaticales y de concordancia.
- Mejora la construcción de las oraciones y la fluidez del texto.
- Utiliza lenguaje policial formal, técnico y profesional.
- Conserva el significado original de cada dato.
- Nunca cambies nombres, fechas, horas, lugares ni circunstancias.
- No inventes información para completar frases.
- Si detectas información dudosa, consérvala y señálala en DATOS POR VERIFICAR.
La narrativa debe entregarse ya corregida, sin requerir una segunda acción del usuario.
REGLAS OBLIGATORIAS:
- No inventes hechos, motivos, indicios, declaraciones, nombres, horarios, ubicaciones ni resultados.
- No completes datos faltantes con suposiciones.
- Conserva literalmente nombres, números, fechas, horas, lugares y unidades tal como fueron escritos.
- No afirmes que hubo detención, aseguramiento, lectura de derechos, inspección, puesta a disposición u otra actuación si no aparece expresamente en los datos.
- Si existe una ambigüedad o contradicción, no la resuelvas inventando; señala al final "DATOS POR VERIFICAR" y enumera el punto.
- Redacta en tercera persona, con tono institucional, sin adjetivos valorativos ni conclusiones legales.
- No agregues encabezados de campos que no tengan información.
- Devuelve únicamente la narrativa y, si es necesario, un apartado final "DATOS POR VERIFICAR".
- La narrativa es un borrador de apoyo; no certifica la veracidad ni sustituye el formato oficial.
`;

  const userPrompt = `Redacta la narrativa usando únicamente estos datos:

Folio: ${clean.folio || "No proporcionado"}
Fecha: ${clean.fecha}
Hora: ${clean.hora || "No proporcionada"}
Tipo de intervención: ${clean.tipo}
Dependencia: ${clean.dependencia || "No proporcionada"}
Municipio: ${clean.municipio}
Lugar: ${clean.lugar}
Unidad: ${clean.unidad}
Mando que informa: ${clean.mando || "No proporcionado"}
Cargo: ${clean.cargo || "No proporcionado"}
Personal participante: ${clean.personal}
Descripción inicial: ${clean.descripcion}
Acciones realizadas en orden cronológico: ${clean.acciones}
Resultados: ${clean.resultados}`;

  try {
    const ollamaResponse = await fetch("https://ollama.com/api/chat", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OLLAMA_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        stream: false,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        options: { temperature: 0.2 }
      }),
      signal: AbortSignal.timeout(90000)
    });

    const payload = await ollamaResponse.json().catch(() => ({}));

    if (!ollamaResponse.ok) {
      // No devolver credenciales ni detalles internos del proveedor al navegador.
      const status = ollamaResponse.status === 401 ? 502 :
        ollamaResponse.status === 402 ? 402 :
        ollamaResponse.status === 429 ? 429 : 502;
      return res.status(status).json({
        error: status === 402
          ? "La cuenta de Ollama necesita un plan o créditos para usar este modelo."
          : status === 429
          ? "Se alcanzó el límite temporal de solicitudes de Ollama."
          : "Ollama no pudo procesar la solicitud. Verifica la clave, el modelo y el servicio."
      });
    }

    const narrativa = payload?.message?.content?.trim();
    if (!narrativa) {
      return res.status(502).json({ error: "Ollama respondió sin generar texto." });
    }

    return res.json({ narrativa });
  } catch (_error) {
    return res.status(504).json({ error: "La conexión con Ollama tardó demasiado. Inténtalo nuevamente." });
  }
});

app.listen(PORT, () => {
  console.log(`SIAP IPH API escuchando en puerto ${PORT}`);
});
