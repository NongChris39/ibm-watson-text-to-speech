# Application Architecture

## Overview

The application follows a simple client-server architecture.

```text
User Browser
    |
    | HTTPS / JSON
    v
Express Application
    |
    | IBM Watson SDK
    v
IBM Watson Text to Speech
```

## Frontend

The frontend is implemented with HTML, CSS, and vanilla JavaScript.

Responsibilities:

- Collect user text
- Allow voice selection
- Validate basic input
- Send requests to the backend
- Receive and play MP3 audio
- Provide an audio download link
- Display loading and error states

## Backend

The backend is implemented with Node.js and Express.

Responsibilities:

- Serve the static frontend
- Validate request payloads
- Load credentials from environment variables
- Authenticate with IBM Watson
- Submit synthesis requests
- Return audio as an MP3 stream
- Hide provider credentials from the browser
- Return controlled error messages

## IBM Watson

IBM Watson Text to Speech performs the speech synthesis operation.

The application provides:

- Input text
- Selected voice
- Requested MP3 output format

IBM Watson returns the generated audio stream to the backend.

## Security Boundary

The browser never receives the IBM Watson API key.

Credentials remain in the backend environment and are excluded from the Git repository.
