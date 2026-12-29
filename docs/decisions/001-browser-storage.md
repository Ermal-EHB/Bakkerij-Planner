# Beslissing 001: browserapp met lokale opslag

## Context
De opdracht vraagt een webapp die in de browser werkt; er is geen backend nodig.

## Beslissing
Gebruik een statische Vite-app en `localStorage` voor demo-bestellingen.

## Gevolgen
De app is eenvoudig te starten en demonstreren. Gegevens staan alleen in deze browser en op dit toestel. Een gebruiker kan clientcode en lokale gegevens aanpassen. In een echte bakkerij zouden accounts, bestellingen en controles server-side in een beveiligde backend/database moeten staan.

