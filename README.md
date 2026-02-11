# Earnings Call Analyzer

AI-powered research tool for extracting structured insights from earnings call transcripts using Google's Gemini 2.0 Flash.

## Features

- 📄 Upload PDF or TXT earnings call transcripts
- 🤖 AI-powered analysis using Gemini 2.0 Flash
- 📊 Structured output with:
  - Management sentiment & confidence level
  - 3-5 key positives
  - 3-5 key concerns
  - Forward guidance (revenue, margin, capex)
  - Capacity utilization trends
  - 2-3 growth initiatives
- 🎨 Premium dark-mode UI with real-time progress tracking
- ⚡ Fast serverless deployment ready for Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Google Gemini API key ([Get one here](https://aistudio.google.com/app/apikey))

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
# Copy the example file
cp .env.local.example .env.local

# Edit .env.local and add your Gemini API key
GEMINI_API_KEY=your_actual_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment to Vercel

### Option 1: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project" and import your repository
4. Add environment variable:
   - Name: `GEMINI_API_KEY`
   - Value: Your Google Gemini API key
5. Click "Deploy"

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variable during deployment or via dashboard
```

## Usage

1. Upload an earnings call transcript (PDF or TXT format, max 10 MB)
2. Wait for the AI analysis to complete (~10-30 seconds)
3. Review the structured analyst report

## Known Limitations (Vercel Free Tier)

- **Function timeout**: 10 seconds (analysis may fail for very long transcripts)
- **File size**: Max 10 MB upload
- **Payload**: 4.5 MB max request/response size

For longer transcripts, consider:
- Upgrading to Vercel Pro (60s timeout)
- Splitting the transcript into sections
- Using a different deployment platform

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **AI**: Google Gemini 2.0 Flash
- **PDF parsing**: pdf-parse
- **Styling**: Vanilla CSS (CSS Modules)
- **Deployment**: Vercel

## Project Structure

```
research-portal/
├── app/
│   ├── api/
│   │   ├── upload/route.js    # File upload & text extraction
│   │   └── analyze/route.js   # AI analysis endpoint
│   ├── page.js                # Main page
│   ├── layout.js              # Root layout
│   └── globals.css            # Global styles
├── components/
│   ├── FileUpload.js          # Drag-and-drop upload
│   ├── AnalysisReport.js      # Main report container
│   ├── SentimentBadge.js      # Sentiment display
│   ├── KeyPointsCard.js       # Positives & concerns
│   └── GuidanceSection.js     # Forward guidance & growth
├── lib/
│   ├── parseDocument.js       # PDF/TXT parsing utility
│   ├── prompts.js             # AI prompt templates
│   └── analyzeTranscript.js   # Gemini API integration
└── .env.local                 # Environment variables (not committed)
```

## License

MIT
