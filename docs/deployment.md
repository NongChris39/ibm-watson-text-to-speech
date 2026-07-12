# Deployment on IBM Cloud Code Engine

This guide describes a command-line deployment of the application to IBM Cloud Code Engine.

## 1. Install the IBM Cloud CLI

Install the IBM Cloud CLI and the Code Engine plugin.

```bash
ibmcloud plugin install code-engine
```

## 2. Log In

```bash
ibmcloud login --sso
```

Select the appropriate region and resource group:

```bash
ibmcloud target -r us-east
ibmcloud target -g Default
```

## 3. Create a Code Engine Project

```bash
ibmcloud ce project create --name watson-tts-project
ibmcloud ce project select --name watson-tts-project
```

## 4. Deploy the Application

Run the following command from the repository root:

```bash
ibmcloud ce application create \
  --name watson-tts-app \
  --build-source . \
  --port 8080 \
  --env IBM_WATSON_APIKEY=your_api_key \
  --env IBM_WATSON_URL=your_service_url \
  --env IBM_WATSON_VOICE=en-US_AllisonV3Voice
```

For production use, prefer IBM Cloud secrets instead of supplying credentials directly in terminal history.

## 5. Check Deployment Status

```bash
ibmcloud ce application get --name watson-tts-app
```

The command output includes the public application URL.

## 6. Update the Application

After changing the source code:

```bash
ibmcloud ce application update \
  --name watson-tts-app \
  --build-source .
```

## 7. Delete the Application

```bash
ibmcloud ce application delete --name watson-tts-app
```

## Production Recommendations

- Store credentials in IBM Cloud secrets
- Enable request rate limiting
- Add application monitoring
- Configure structured logs
- Restrict CORS when the frontend is hosted separately
- Use automated deployment through a CI/CD workflow
