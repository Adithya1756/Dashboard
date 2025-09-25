# Faculty Dashboard MVP

A complete Next.js 14 + Tailwind CSS Faculty Dashboard for attendance management with QR-based authentication.

## Features

- **Class Management**: Create and manage multiple classes with rosters
- **QR Attendance Control**: Live QR generation with rotating codes and session management
- **Analytics Dashboard**: Attendance trends, AI insights, and engagement tracking
- **History & Logs**: Exportable attendance records with validation tracking
- **Calendar Integration**: Session scheduling and attendance heatmaps
- **Security**: Role-based access control and secret QR hashing

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Usage

1. **Login**: Choose Faculty/Student role and enter email
2. **Dashboard**: View all classes in grid layout
3. **Class Details**: Click any class to access:
   - Overview with roster and quick actions
   - Start Attendance (QR display with live feed)
   - History with filtering and export options
   - Analytics with charts and AI insights
   - Calendar with session scheduling
   - Settings for class configuration

## Technical Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **QR Codes**: qrcode.react
- **Export**: PapaParse (CSV), jsPDF (PDF)
- **State**: Zustand
- **Validation**: Zod

## Project Structure

```
├── app/
│   ├── login/page.tsx          # Login page
│   ├── page.tsx                # Dashboard home
│   ├── class/[id]/page.tsx     # Class detail page
│   ├── layout.tsx              # Root layout
│   └── globals.css             # Global styles
├── components/
│   ├── analytics/              # Analytics dashboard
│   ├── calendar/               # Calendar components
│   ├── export/                 # Export utilities
│   └── [shared components]     # Reusable UI components
└── lib/
    ├── mockData.ts             # Sample data
    ├── qr.ts                   # QR generation
    ├── secret.ts               # Security utilities
    └── export.ts               # CSV/PDF export
```

## Security Notes

- QR codes are hashed with secret keys
- Mock data for development only
- Replace with real authentication in production
- Environment variables for sensitive configuration

## Development

```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint
```
