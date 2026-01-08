# Deep Personalized Mood Image Analysis

A simple mood-tracking web application that generates calming images from mood descriptions or quick mood buttons.

## Local usage

Open `index.html` directly in your browser or serve the folder with any static server.

## Deploy on Vercel

1. Create a new Vercel project and import this repository.
2. Set the environment variable `OPENAI_API_KEY` in Vercel (Project Settings → Environment Variables).
3. Deploy. The frontend will call the serverless function at `/api/generate-image`.

If no API key is configured, the backend returns a placeholder image so the UI can still be tested.
