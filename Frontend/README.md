# Frontend (React + TypeScript + Vite)

Ez a frontend a virágbolt alkalmazás felülete. A backend API-hoz csatlakozik, és három fő oldalt tartalmaz:

- Kezdőlap (`/`)
- Terméklista (`/flowers`)
- Megrendelés (`/rendeles?id=<termekId>`)

## 1) Előfeltételek

- Node.js 20+ (LTS ajánlott)
- npm
- Futó backend a `http://localhost:3000` címen

Verziók ellenőrzése:

```powershell
node -v
npm -v
```

## 2) Telepítés

```powershell
cd Frontend
npm install
```

## 3) Fejlesztői futtatás

```powershell
npm run dev
```

Alapértelmezett Vite URL:

- `http://localhost:5173`

## 4) Build és preview

```powershell
npm run build
npm run preview
```

## 5) API kapcsolat

A frontend jelenleg fixen ezeket az endpointokat használja:

- `GET http://localhost:3000/api/flowers` (terméklista)
- `GET http://localhost:3000/api/flowers/:id` (egy termék)
- `PATCH http://localhost:3000/api/flowers` (készlet frissítése rendeléskor)

Ha a backend más hoston vagy porton fut, a `src/components/FlowersPage.tsx` és `src/components/RendelesPage.tsx` fájlokban módosítsd az URL-eket.

## 6) Használt technológiák

- React 19
- TypeScript
- Vite
- React Router
- Bootstrap 5

## 7) Elérhető parancsok

```powershell
npm run dev
npm run build
npm run preview
npm run lint
```

## 8) Gyors hibaelhárítás

- Ha a termékek nem töltődnek be: ellenőrizd, hogy fut-e a backend a `http://localhost:3000` címen.
- CORS/kapcsolódási hiba esetén: ellenőrizd a backend CORS beállítását és a frontendben használt URL-eket.
- Függőségi hiba esetén: töröld a `node_modules` mappát, majd futtasd újra az `npm install` parancsot.
