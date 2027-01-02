# Deeg & Dag — Bakkerijplanner

Een kleine browserapp voor een fictieve buurtbakkerij. Het team kan afhaalbestellingen plannen en beheren. De warme, compacte dagweergave is het sterke punt: bakkerijgegevens, bestelstatus en afhalingen staan samen op één scherm.

**Online demo:** https://ermal-ehb.github.io/Bakkerij-Planner/

## Starten

```bash
npm install
npm run dev
```

Open de lokale URL die Vite toont.

## Tests en build

```bash
npm test
npm run build
```

## Bestandskaart

| Bestand | Taak | Gebruikt door |
| --- | --- | --- |
| `index.html` | Toegankelijke pagina, besteltabel en dialoog | `src/app.js` |
| `src/style.css` | Layout, responsive styling en states | `index.html` via Vite |
| `src/app.js` | Renderen en interacties: zoeken, filteren, CRUD | `index.html`; gebruikt `order-rules.js` en `storage.js` |
| `src/order-rules.js` | Validatie, sortering en tellogica | `src/app.js`, `tests/order-rules.test.js` |
| `src/storage.js` | Fictieve startdata en lokale opslag | `src/app.js` |
| `tests/order-rules.test.js` | Tests van businessregels | `npm test` |
| `docs/specificatie.md` | Doel, scope, regels en randgevallen | Projectafspraken |
| `docs/decisions/` | Drie ontwerpbeslissingen | Projectafspraken |
| `.github/skills/quality-check/SKILL.md` | Herhaalbare controle per kleine codewijziging | Agent harness |

## Bronnen en licenties

- DM Sans en Fraunces via [Google Fonts](https://fonts.google.com/), SIL Open Font License 1.1: [licentietekst](https://openfontlicense.org/). De pagina heeft systeemfonts als fallback.
- De illustratie van brood is met CSS gemaakt; geen externe afbeelding of afbeeldingbibliotheek.
- Geen andere externe libraries voor de app-runtime. Vite wordt als ontwikkelhulpmiddel gebruikt.

## AI-gebruik

AI is gebruikt als agent harness om een eerste codeversie en documentatiestructuur voor te stellen. De student hoort de specificatie en code zelf na te lezen, tests en de browser te controleren, keuzes te beoordelen en alleen begrijpelijke wijzigingen te committen. Vul het aparte werklog zelf in met de werkelijk gebruikte prompts, het model, controles en problemen.

## Grenzen van de demo

Alle bestellingen zijn fictief en blijven alleen in de lokale browseropslag. Er zijn geen accounts, servercontrole, betalingen of echte klantgegevens. Bij een echte bakkerij horen klantgegevens en bedrijfsregels in een beveiligde backend.

