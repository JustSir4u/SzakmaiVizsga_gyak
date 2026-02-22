# Backend (NestJS + Prisma + MySQL)

Ez a projekt egy NestJS backend MySQL adatbázissal (Prisma ORM), két fő erőforrással:
- `kategoria`
- `aru`

## 1) Előfeltételek

- Node.js 20+ (LTS ajánlott)
- npm
- MySQL 8+

Verziók ellenőrzése:

```powershell
node -v
npm -v
mysql --version
```

## 2) Projekt letöltése és függőségek telepítése

```powershell
git clone <repo-url>
cd Backend
npm install
```

## 3) Környezeti változók beállítása

`.env` fájl:

```dotenv
PORT=3000
DATABASE_URL="mysql://root:@localhost:3306/Szakmai_Vizsga_Backend_Database"
```

Ha szükséges, hozd létre az adatbázist MySQL-ben:

```sql
CREATE DATABASE Szakmai_Vizsga_Backend_Database;
```

## 4) Prisma kliens, migrációk, seed

Első futtatás (ajánlott sorrend):

```powershell
npx prisma generate
npx prisma migrate dev
npx prisma db seed
```

Meglévő migrációk teljes újraépítése és seed egy paranccsal:

```powershell
npx prisma migrate reset --force
```

Interaktív reset (megerősítést kér):

```powershell
npx prisma migrate reset
```

Prisma Studio:

```powershell
npx prisma studio
```

## 5) Alkalmazás indítása

Fejlesztői mód (watch):

```powershell
npm run start:dev
```

Normál indítás:

```powershell
npm run start
```

Build + production indítás:

```powershell
npm run build
npm run start:prod
```

Alap URL-ek:
- `http://localhost:3000` (EJS nézet)
- `http://localhost:3000/api/flowers`
- `http://localhost:3000/kategoria`

## 6) API parancsok (példák)

### `kategoria`

Összes kategória:

```powershell
curl http://localhost:3000/kategoria
```

Kategória lekérése ID alapján:

```powershell
curl http://localhost:3000/kategoria/1
```

Új kategória:

```powershell
curl -X POST http://localhost:3000/kategoria ^
  -H "Content-Type: application/json" ^
  -d "{\"id\":11,\"nev\":\"Szezonalis\"}"
```

Kategória módosítása:

```powershell
curl -X PATCH http://localhost:3000/kategoria/11 ^
  -H "Content-Type: application/json" ^
  -d "{\"nev\":\"Szezonalis ajanlatok\"}"
```

Kategória törlése:

```powershell
curl -X DELETE http://localhost:3000/kategoria/11
```

### `aru`

Összes áru:

```powershell
curl http://localhost:3000/api/flowers
```

Áru lekérése ID alapján:

```powershell
curl http://localhost:3000/api/flowers/1
```

Új áru:

```powershell
curl -X POST http://localhost:3000/api/flowers ^
  -H "Content-Type: application/json" ^
  -d "{\"nev\":\"Teszt csokor\",\"kategoriaId\":1,\"leiras\":\"Rovid leiras\",\"keszlet\":5,\"ar\":4990,\"kepUrl\":\"/images/teszt.jpg\"}"
```

Áru módosítása:

```powershell
curl -X PATCH http://localhost:3000/api/flowers/1 ^
  -H "Content-Type: application/json" ^
  -d "{\"ar\":11990,\"keszlet\":10}"
```

Áru törlése:

```powershell
curl -X DELETE http://localhost:3000/api/flowers/1
```

## 7) Fejlesztői parancsok

```powershell
npm run lint
npm run format
npm run test
npm run test:watch
npm run test:cov
npm run test:e2e
```

## 8) Postman

A projektben elérhető kollekció:

- `Viragbolt.postman_collection.json`

Importálás után állítsd be a base URL-t: `http://localhost:3000`.

## 9) Gyors hibaelhárítás

- `P1000`/`P1001` Prisma hiba: ellenőrizd a `DATABASE_URL` értékét és hogy fut-e a MySQL.
- Ha változott a séma: futtasd újra a migrációt (`npx prisma migrate dev`).
- Ha adatok "elcsúsztak": reset + seed (`npx prisma migrate reset --force`).
