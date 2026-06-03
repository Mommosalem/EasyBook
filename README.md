# EasyBook

EasyBook är ett bokningssystem jag byggde där man enkelt kan boka en tid för valfri tjänst. Tanken var att göra något enkelt och snyggt som fungerar oavsett vad man vill boka.

## Vad man kan göra

- Boka en tid genom att fylla i namn, email, telefon, tjänst, datum och tid
- Få en bekräftelsesida direkt efter bokning
- Se alla bokningar i en adminpanel

## Teknik jag använde

- Next.js
- Tailwind CSS
- MongoDB
- TypeScript

## Starta projektet lokalt

Klona repot och installera paketen:

```bash
npm install
```

Skapa en fil som heter `.env.local` och lägg in din MongoDB-koppling:

```
MONGODB_URI=din_mongodb_uri_här
```

Starta sedan projektet:

```bash
npm run dev
```

Öppna sen `http://localhost:3000` i webbläsaren.

