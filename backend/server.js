const path = require("path");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const TextToSpeechV1 = require("ibm-watson/text-to-speech/v1");
const { IamAuthenticator } = require("ibm-watson/auth");

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 8080;
const maxTextLength = 5000;

app.disable("x-powered-by");
app.use(cors());
app.use(express.json({ limit: "32kb" }));
app.use(express.static(path.join(__dirname, "..", "frontend")));

function createWatsonClient() {
  const apiKey = process.env.IBM_WATSON_APIKEY;
  const serviceUrl = process.env.IBM_WATSON_URL;

  if (!apiKey || !serviceUrl) {
    throw new Error(
      "IBM_WATSON_APIKEY and IBM_WATSON_URL must be configured."
    );
  }

  const client = new TextToSpeechV1({
    authenticator: new IamAuthenticator({ apikey: apiKey }),
  });

  client.setServiceUrl(serviceUrl);
  return client;
}

app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.post("/api/tts", async (req, res) => {
  try {
    const text =
      typeof req.body?.text === "string" ? req.body.text.trim() : "";

    const requestedVoice =
      typeof req.body?.voice === "string" ? req.body.voice.trim() : "";

    if (!text) {
      return res.status(400).json({
        error: "Text is required.",
      });
    }

    if (text.length > maxTextLength) {
      return res.status(400).json({
        error: `Text must contain no more than ${maxTextLength} characters.`,
      });
    }

    const voice =
      requestedVoice ||
      process.env.IBM_WATSON_VOICE ||
      "en-US_AllisonV3Voice";

    const textToSpeech = createWatsonClient();

    const response = await textToSpeech.synthesize({
      text,
      voice,
      accept: "audio/mp3",
    });

    res.set({
      "Content-Type": "audio/mpeg",
      "Cache-Control": "no-store",
      "Content-Disposition": 'inline; filename="speech.mp3"',
    });

    response.result.on("error", (streamError) => {
      console.error("Audio stream error:", streamError.message);

      if (!res.headersSent) {
        res.status(500).json({
          error: "Unable to stream the generated audio.",
        });
      } else {
        res.destroy(streamError);
      }
    });

    return response.result.pipe(res);
  } catch (error) {
    console.error("Text-to-speech request failed:", error.message);

    if (
      error.message.includes("IBM_WATSON_APIKEY") ||
      error.message.includes("IBM_WATSON_URL")
    ) {
      return res.status(503).json({
        error: "The text-to-speech service is not configured.",
      });
    }

    return res.status(500).json({
      error: "Unable to generate speech at this time.",
    });
  }
});

app.use((req, res) => {
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({ error: "API endpoint not found." });
  }

  return res.sendFile(path.join(__dirname, "..", "frontend", "index.html"));
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`IBM Watson TTS application listening on port ${port}`);
  });
}

module.exports = app;
