# Portal Viagens

Site de destinos de viagem feito com Next.js.

**Site publicado:** https://portal-viagens-wine.vercel.app

## Como rodar localmente

```bash
npm ci
npm run dev
```

## Scripts
- `npm run lint`: ESLint
- `npm run test`: testes com Vitest
- `npm run build`: build de produção

## Pipeline CI/CD (GitHub Actions)
Arquivo: `.github/workflows/main.yml`

- **CI** (push e pull request na `main`): `npm ci` → lint → testes → build.
- **CD** (push na `main`, depois do CI passar): deploy automático na Vercel.
- Secrets usados: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.