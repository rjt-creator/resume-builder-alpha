# Resume Builder

A modern, AI-powered resume builder with professional templates, real-time preview, and ATS-friendly exports. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- Resume sections: personal info, summary, work experience, education, skills, certifications, projects, and languages
- Professional templates: Professional Blue, Modern Green, Minimalist Clean, Elegant Beige, and Blue Bar
- Resume import: upload PDF/DOCX/TXT and auto-fill with a local parser, with optional Gemini AI parsing
- Live preview and template switching
- PDF export
- Auto-save to browser storage
- Responsive layout
- Dark mode follows system preference

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

1. Navigate to the project:
   ```powershell
   cd "C:\Users\rajat\OneDrive\Documents\Resume Builder"
   ```

2. Install dependencies:
   ```powershell
   npm install
   ```

3. Start the dev server:
   ```powershell
   npm run dev
   ```

4. Open:
   `http://localhost:3000`

## Environment Variables

Create a `.env.local` file (see `.env.example`) and add:

```
GEMINI_API_KEY=your_api_key_here
NEXT_PUBLIC_APP_NAME=Resume Builder
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

`GEMINI_API_KEY` is only needed when selecting the Gemini AI parser. The default local parser works without an API key.

## Scripts

- `npm run dev` Start development server
- `npm run build` Build for production
- `npm start` Start production server
- `npm run lint` Run ESLint

## Project Structure

```
resume-builder/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx           # Landing page
│   │   ├── resumes/           # Resume management
│   │   ├── editor/            # Resume editor
│   │   ├── api/parse-resume/  # Resume parsing endpoint
│   │   ├── layout.tsx         # Root layout
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── ui/                # Reusable UI components
│   │   ├── editor/            # Resume form sections
│   │   ├── templates/         # Resume templates
│   │   └── import/            # Resume import feature
│   ├── store/                 # Zustand store
│   ├── types/                 # TypeScript types
│   └── utils/                 # Utility functions
├── package.json
└── tailwind.config.ts
```

## Usage

### Create a Resume

1. Click "Create Resume" on the home page.
2. Fill out each section in the editor.
3. Switch templates as desired.
4. Download as PDF.

### Import an Existing Resume

1. Click "Import" in the editor.
2. Upload a PDF, DOCX, or TXT file (max 10MB).
3. Choose "Local parser" to extract details without an LLM, or "Gemini AI" for AI-assisted parsing.
4. Review the imported data and edit as needed.

## Troubleshooting

### App does not start

- Verify Node.js is 18+ (`node --version`)
- Delete `node_modules` and reinstall (`npm install`)
- Remove `.next` and restart (`npm run dev`)

### Resume import fails

- Ensure the file is text-based and under 10MB
- Provide a valid `GEMINI_API_KEY`

### PDF export issues

- Wait for preview to fully render
- Try a different template

## License

This project is for personal use.
