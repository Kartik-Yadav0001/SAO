# SAO OpenRouter Vision Backend

## Setup Instructions

1. Install dependencies:
   npm install

2. Add environment variable:
   OPENROUTER_API_KEY=your_api_key_here

3. Start server:
   npm start

## Endpoint

POST /message

Body:
{
  "questionText": "Question text",
  "optionsText": "A) ... B) ... C) ... D) ...",
  "imageUrl": "https://example.com/image.png"
}

Response:
{
  "message": "B"
}
