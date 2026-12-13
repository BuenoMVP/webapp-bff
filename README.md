# webapp-bff

Backend em Node.js e TypeScript com Express, Axios, MongoDB e Nodemailer.

## Começar

```bash
npm install
Copy-Item .env.example .env
npm run dev
```

O endpoint `GET /health` retorna o estado básico da aplicação.

## Scripts

- `npm run dev`: inicia o servidor com recarga automática.
- `npm run build`: compila TypeScript para `dist/`.
- `npm start`: inicia a versão compilada.

## Integrações

- MongoDB: use `connectToMongoDB` de `src/lib/mongodb.ts` e configure `MONGODB_URI` e `MONGODB_DATABASE`. A conexão é iniciada quando essa função é chamada.
- HTTP de saída: use `httpClient` de `src/lib/http.ts`.
- Email: use `sendEmail` de `src/lib/mailer.ts`; configure `SMTP_HOST`, `SMTP_FROM` e, quando necessário, as demais variáveis `SMTP_*`.
