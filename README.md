# IBM Watson Text-to-Speech

A cloud-ready web application that converts user-provided text into spoken audio using the IBM Watson Text to Speech API.

The project includes:

- A responsive browser interface
- A Node.js and Express REST API
- IBM Watson Text to Speech integration
- A Python demonstration notebook
- Docker containerization
- IBM Cloud Code Engine deployment instructions
- Environment-based secret management
- Basic API tests and input validation

## Demo Workflow

1. The user enters text in the web interface.
2. The browser sends a `POST` request to the backend.
3. The backend validates the request and calls IBM Watson Text to Speech.
4. IBM Watson returns synthesized audio.
5. The browser plays the generated audio.

## Architecture

```text
Browser
   |
   | POST /api/tts
   v
Node.js / Express API
   |
   | IBM Watson SDK
   v
IBM Watson Text to Speech
   |
   | Audio response
   v
Browser audio player
```

## Technologies

- IBM Watson Text to Speech
- IBM Cloud Code Engine
- Node.js
- Express.js
- JavaScript
- HTML5
- CSS3
- Python
- Docker
- REST APIs

## Project Structure

```text
ibm-watson-text-to-speech/
├── backend/
│   ├── server.js
│   └── server.test.js
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── python-demo/
│   ├── watson_tts_demo.ipynb
│   └── requirements.txt
├── docs/
│   ├── architecture.md
│   └── deployment.md
├── .dockerignore
├── .env.example
├── .gitignore
├── Dockerfile
├── LICENSE
├── package.json
└── README.md
```

## Prerequisites

- Node.js 18 or later
- An IBM Cloud account
- An IBM Watson Text to Speech service instance
- Docker, optional for containerized execution

## Configuration

Create a local environment file:

```bash
cp .env.example .env
```

Add your IBM Watson credentials to `.env`:

```env
IBM_WATSON_APIKEY=your_api_key
IBM_WATSON_URL=https://api.us-east.text-to-speech.watson.cloud.ibm.com/instances/your-instance-id
IBM_WATSON_VOICE=en-US_AllisonV3Voice
PORT=8080
```

Never commit the `.env` file or real credentials.

## Local Installation

```bash
npm install
npm start
```

Open:

```text
http://localhost:8080
```

## Development Mode

```bash
npm run dev
```

## Run Tests

```bash
npm test
```

## Run with Docker

Build the image:

```bash
docker build -t ibm-watson-tts .
```

Run the container:

```bash
docker run --rm \
  -p 8080:8080 \
  --env-file .env \
  ibm-watson-tts
```

Then open:

```text
http://localhost:8080
```

## API

### Health Check

```http
GET /api/health
```

Example response:

```json
{
  "status": "ok"
}
```

### Generate Speech

```http
POST /api/tts
Content-Type: application/json
```

Example request:

```json
{
  "text": "Hello, this is an IBM Watson Text-to-Speech demonstration.",
  "voice": "en-US_AllisonV3Voice"
}
```

The API returns an MP3 audio stream.

## Python Demo

The `python-demo` directory contains a notebook that demonstrates direct use of the IBM Watson Python SDK.

Install its dependencies with:

```bash
pip install -r python-demo/requirements.txt
```

Set the same environment variables used by the Node.js application before running the notebook.

## Deployment

Deployment instructions for IBM Cloud Code Engine are available in:

```text
docs/deployment.md
```

## Security

- Credentials are loaded only from environment variables.
- `.env` is excluded from Git.
- User input is validated before requests are sent to IBM Watson.
- Error responses do not expose credentials or internal stack traces.
- Generated audio is streamed to the client and is not stored by default.

## Possible Improvements

- Add a voice selector populated from the IBM Watson voices API
- Add language detection
- Add SSML support
- Add downloadable audio files
- Add request rate limiting
- Add authentication
- Add automated deployment with GitHub Actions
- Add cloud monitoring and structured logging

## License

This project is licensed under the MIT License.
