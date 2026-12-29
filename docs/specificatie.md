# Specificatie — Bakkerijplanner

## Doel
Een browserapp voor een fictieve buurtbakkerij. Het team ziet de bakkerijgegevens en beheert afhaalbestellingen op één overzichtelijke plek.

## Sterk punt
Een rustige dagweergave combineert bakkerijgegevens, aantallen en een filterbare bestellijst. De interface blijft bruikbaar op een laptop en een gsm.

## Verplichte functies
- Toon fictieve bakkerijgegevens en een overzicht van het aantal bestellingen.
- Bekijk, voeg toe, wijzig en verwijder bestellingen.
- Filter bestellingen op klant/product en status; sorteer op afhaaldatum.
- Bewaar wijzigingen in `localStorage` en toon voorbeeldbestellingen bij een eerste bezoek.
- Toon een begrijpelijke melding bij ongeldige invoer.

## Businessregels
1. Een bestelling heeft een klantnaam (1–60 tekens) en productnaam (1–100 tekens); witruimte aan de randen wordt verwijderd.
2. Het aantal is een geheel getal van 1 tot en met 99. `1` en `99` zijn geldig; `0`, `100` en `1,5` zijn ongeldig.
3. Een bestelling heeft een echte ISO-afhaaldatum en één van de statussen Nieuw, In voorbereiding, Klaar of Afgehaald. De lijst sorteert op datum en daarna klantnaam.

## Randgevallen
Lege namen, ontbrekende datum, ongeldige kalenderdatum, onbekende status, leeg zoekresultaat en beschadigde opgeslagen JSON worden veilig afgehandeld.

## Buiten scope
Geen betalingen, online accounts, echte klantgegevens, externe API's, voorraadbeheer of automatische berichten. Dit is een lokale demo, geen productiesysteem.

