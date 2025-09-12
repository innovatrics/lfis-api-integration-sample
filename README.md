# LFIS Express Proxy Example

A minimal **Express.js** app that proxies a few endpoints to the **LFIS API**.  

It shows how to:

- Authenticate with LFIS using **OAuth2 client credentials**
- Cache and refresh access tokens automatically
- Make requests to the LFIS [API](https://api.eu-central-1.smartfacecloud.com/swagger/v1/swagger.json)

---

## How It Works

- Middleware (`lfisAuth`) fetches and caches access tokens.
- The token is attached to every LFIS request.
- If LFIS responds with **401**, the middleware refreshes the token and retries once.
- Routes use `res.locals.lfisRequest(...)` to call LFIS endpoints.

## Prerequisites

- **Node.js** v18+
- **pnpm**
- Valid LFIS API credentials (client ID, secret)

---

## Setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Create a `.env` file with your LFIS credentials:

   ```env
   LFIS_API_URL=https://api.eu-central-1.smartfacecloud.com
   LFIS_AUDIENCE=https://api.eu-central-1.smartfacecloud.com
   LFIS_TOKEN_URL=https://smartface.eu.auth0.com/oauth/token
   LFIS_CLIENT_ID=your-client-id
   LFIS_CLIENT_SECRET=your-client-secret
   ```

---

## Running

Generate LFIS API Client:

```
pnpm codegen
```

Start the server:

```bash
pnpm dev
```

By default, the app listens on **http://localhost:3000**.

---

## Endpoints

### Watchlists
- `GET /watchlists` → list watchlists
- `POST /watchlists` → create a new watchlist  
- `DELETE /watchlists/:id` → delete a watchlist

### Watchlist Members
- `GET /watchlist-members/:id` → get a member
- `POST /watchlist-members` → create a member
- `PUT /watchlist-members/:id` → update a member
- `DELETE /watchlist-members/:id` → delete a member

### Identification
- `POST /identify` → perform a **1:N search** in watchlists
- Example body:

```json
{
  "image": { "data": "<BASE64_IMAGE>" },
  "watchlistIds": ["watchlist-id-1"],
  "threshold": 40,
  "maxResultCount": 1,
  "faceDetectorConfig": {
    "minFaceSize": 35,
    "maxFaceSize": 600,
    "maxFaces": 20,
    "confidenceThreshold": 450
  },
  "faceDetectorResourceId": "cpu",
  "templateGeneratorResourceId": "cpu",
  "faceMaskConfidenceRequest": {
    "faceMaskThreshold": 3000
  },
  "faceFeaturesConfig": {
    "age": true,
    "gender": true,
    "faceMask": true,
    "noseTip": true,
    "yawAngle": true,
    "pitchAngle": true,
    "rollAngle": true,
    "sharpness": true,
    "brightness": true,
    "tintedGlasses": true,
    "heavyFrame": true,
    "glassStatus": true
  },
  "spoofDetectorResourceIds": [
    "none"
  ],
  "spoofCheckConfig": {
    "distantLivenessScoreThreshold": 90,
    "nearbyLivenessScoreThreshold": 90,
    "distantLivenessConditions": "default",
    "nearbyLivenessConditions": "default",
    "keepEvaluatingConditionsAfterFirstFail": false
  },
  "faceValidationMode": "none"
}
```
