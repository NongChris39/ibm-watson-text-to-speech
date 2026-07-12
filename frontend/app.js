const form = document.getElementById("tts-form");
const textInput = document.getElementById("text-input");
const voiceSelect = document.getElementById("voice-select");
const submitButton = document.getElementById("submit-button");
const statusElement = document.getElementById("status");
const audioPlayer = document.getElementById("audio-player");
const downloadLink = document.getElementById("download-link");
const characterCount = document.getElementById("character-count");

let currentAudioUrl = null;

function updateCharacterCount() {
  characterCount.textContent = `${textInput.value.length} / 5000`;
}

function setStatus(message, type = "") {
  statusElement.textContent = message;
  statusElement.className = `status ${type}`.trim();
}

function clearPreviousAudio() {
  if (currentAudioUrl) {
    URL.revokeObjectURL(currentAudioUrl);
    currentAudioUrl = null;
  }

  audioPlayer.pause();
  audioPlayer.removeAttribute("src");
  audioPlayer.hidden = true;
  downloadLink.hidden = true;
  downloadLink.removeAttribute("href");
}

textInput.addEventListener("input", updateCharacterCount);

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const text = textInput.value.trim();
  const voice = voiceSelect.value;

  if (!text) {
    setStatus("Please enter text before generating speech.", "error");
    textInput.focus();
    return;
  }

  clearPreviousAudio();
  submitButton.disabled = true;
  submitButton.textContent = "Generating...";
  setStatus("Generating speech...");

  try {
    const response = await fetch("/api/tts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text, voice }),
    });

    if (!response.ok) {
      let message = "The speech request failed.";

      try {
        const errorData = await response.json();
        message = errorData.error || message;
      } catch {
        // Keep the fallback message when the response is not JSON.
      }

      throw new Error(message);
    }

    const audioBlob = await response.blob();
    currentAudioUrl = URL.createObjectURL(audioBlob);

    audioPlayer.src = currentAudioUrl;
    audioPlayer.hidden = false;

    downloadLink.href = currentAudioUrl;
    downloadLink.download = "ibm-watson-speech.mp3";
    downloadLink.hidden = false;

    setStatus("Speech generated successfully.", "success");

    try {
      await audioPlayer.play();
    } catch {
      // Automatic playback may be blocked by the browser.
    }
  } catch (error) {
    setStatus(error.message, "error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Generate Speech";
  }
});

window.addEventListener("beforeunload", () => {
  if (currentAudioUrl) {
    URL.revokeObjectURL(currentAudioUrl);
  }
});

updateCharacterCount();
