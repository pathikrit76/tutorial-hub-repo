# 🎓 Technutia — Technical Tutorial Platform

[![React](https://img.shields.io/badge/React-18-blue.svg?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF.svg?logo=vite)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC.svg?logo=tailwindcss)](https://tailwindcss.com)
[![Firebase](https://img.shields.io/badge/Firebase-10-FFCA28.svg?logo=firebase)](https://firebase.google.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A fully dynamic, high-performance, and premium technical tutorial platform built with React, Vite, Tailwind CSS, and Firebase. It features robust user authentication, a multi-tab learning hub, interactive markdown page-by-page progress tracking, premium checkouts with visual celebrations, and an admin dashboard for content management.

---

## 🚀 Key Features

| Feature Area | Description | Highlights |
| :--- | :--- | :--- |
| **Authentication** | Secure email/password and Google OAuth providers | Firebase Auth, Google Profile sync |
| **Role-based Access** | Multi-tier routing for users, guests, and administrators | Secure admin dashboard, private pages |
| **Interactive Reader** | Paginated lessons dynamically split by headers with code copying | Syntax highlighting, H2/H3 header parsing |
| **Progress Tracker** | Real-time section progress bars synced to Cloud Firestore | Offline `localStorage` backup fallbacks |
| **Premium Checkout** | Full-screen interactive payment simulation and redirection | Floating balloon and confetti celebration overlays |
| **Admin Controls** | Dashboard to draft, review, update, publish, and delete tutorials | Custom content section editor, user manager |
| **AdSense Support** | Monetization ready out-of-the-box | Integrated placeholders for Google & Bing ads |

---

## 🛠️ Technology Stack

- **Frontend Core**: React 18, Vite (Fast HMR development server)
- **Styling System**: Tailwind CSS (Tailored UI classes, typography utilities)
- **Database & Services**: Cloud Firestore, Firebase Authentication, Cloud Storage
- **Routing**: React Router v6
- **Content Rendering**: React Markdown, Prism Syntax Highlighter (One Dark / One Light themes)
- **Icons**: Lucide React

---

## 📋 Directory Structure

```text
├── src/
│   ├── assets/         # Images, vector logos
│   ├── components/     # Reusable components (Navbar, Footer, Analytics, etc.)
│   ├── contexts/       # Theme Context, Firebase Auth Context
│   ├── firebase/       # Firebase app initialization configurations
│   ├── pages/          # Layout Pages (Home, Tutorials, Cart, My Learning, Admin)
│   ├── utils/          # firebaseHelpers.js database query routines
│   ├── App.jsx         # App routes mapping
│   └── main.jsx        # App entry point
├── docs/               # System architecture and database design references
├── firestore.rules     # Database rules security schemas
└── package.json        # Node dependency manifest
```

---

## ⚡ Quick Start

### 1. Prerequisites
Ensure you have the following installed locally:
- [Node.js](https://nodejs.org/) (v16.0.0 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### 2. Installation
```bash
# Clone the repository and navigate to root directory
cd tutorial-hub-repo

# Install dependencies
npm install

# Copy environment template
cp .env.local.example .env.local
```

### 3. Firebase Configuration
Setup your project credentials in `.env.local`:
```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. Firestore Database Security Rules
Review or update your `/firestore.rules` configuration:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /adminUsers/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /tutorials/{tutorialId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /progress/{progressId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### 5. Running Locally
Start the local Vite development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your web browser.

---

## 🔒 Security & Best Practices

- **Secrets Handling**: Service account JSON files (`*-adminsdk-*.json`) are automatically ignored via `.gitignore` to prevent secret exposures.
- **Merge Syncing**: All database progress tracking uses `setDoc(..., { merge: true })` to guarantee reliable syncing across first-time creation and subsequent updates.
- **Offline Resilience**: When Firebase quotas are exceeded or connections drop, the platform transparently switches to `localStorage` caching for comments, bookmarks, and reader progress.

---

## 📚 Repository Documentation Index

For detailed guidelines and technical design specifics, refer to the documents in `/docs`:

- 🚀 **[Getting Started Guide](./docs/setup/QUICKSTART.md)** — Step-by-step setup tutorial.
- 🗄️ **[Database Schema Guide](./docs/database/SCHEMA.md)** — Collection details and query indexes.
- 📑 **[Tutorial Data Guide](TUTORIAL_DATA_GUIDE.md)** — How content pagination and markdown parsing works.
- 🔑 **[Authentication Setup Guide](AUTH_SETUP.md)** — Multi-role auth configurations.
- 🔄 **[LocalStorage Fallback Guide](LOCALSTORAGE_FALLBACK.md)** — Client-side caching specifications.

---

## 🤝 Contributing & Support

1. Fork this repository.
2. Create your feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'feat: add amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

For questions, issues, or suggestions, open a ticket on our GitHub [Issues page](https://github.com/paramitacoursera123-bit/tutorial-hub-repo/issues).