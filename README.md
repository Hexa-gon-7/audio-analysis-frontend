# D360 Voice Agent Dashboard

This is a premium AI-powered voice agent dashboard built with Next.js, Tailwind CSS, and ShadCN.

## Getting Started

### 1. Environment Setup
Copy the `.env.example` file to `.env.local` and populate it with your Firebase credentials:
```bash
cp .env.example .env.local
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

## Deployment & Integration

### Git Push
1. `git init`
2. `git add .`
3. `git commit -m "Initial commit"`
4. `git remote add origin <your-repo-url>`
5. `git push -u origin main`

### Backend Connection
The project is structured with a clean service layer in `src/services/`. To connect your real backend:
1. Update `src/services/call.service.ts` and `src/services/message.service.ts` with your API or Firestore logic.
2. The UI components will automatically reflect data changes through these services.
