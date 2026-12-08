# Task 13 — Frontend (React Portfolio + Backend Integration)

Sandro Katamadze-ს React Portfolio აპლიკაცია (Vite + Tailwind CSS + React Router + Axios), რომელიც დაკავშირებულია Node.js / Express + MongoDB Backend-თან.

## ტექნოლოგიები
- React 18 & React Router
- Vite
- Tailwind CSS
- Axios

## ინსტალაცია და გაშვება

1. დააინსტალირეთ დამოკიდებულებები:
```bash
npm install
```

2. საჭიროების შემთხვევაში შექმენით `.env` ფაილი `.env.example`-ის მიხედვით:
```env
VITE_API_URL=http://localhost:3000
```

3. გაუშვით Frontend:
```bash
npm run dev
```

აპლიკაცია გაიხსნება მისამართზე `http://localhost:5173`.

## Backend-თან ინტეგრაცია
- `src/api/usersApi.js` — Axios კლიენტი, რომელიც აგზავნის HTTP მოთხოვნებს `GET /api/users` და `GET /api/users/:id` Endpoint-ებზე.
- `src/pages/Users.jsx` და `src/sections/Employees.jsx` — `useEffect` და `useState` ჰუკებით იტვირთება მომხმარებლების სია MongoDB-დან, მუშავდება Loading, Error (Retry ღილაკით) და ცარიელი სიის მდგომარეობები, ასევე რეალურ დროში ძებნა.
