Nicio teorie nouă, doar o provocare care folosește `async` și `await`, `fetch` și JSON, o stare de încărcare, `response.ok`, `throw`, `try`, `catch` și `finally`, un buton pentru încă o încercare și destructurarea.

---

## Misiune: Panoul echipajului

**Ce vei vedea**: sub cele mai mari echipaje, o parte cu titlul „Crew”. Cât se încarcă, un rând spune `Loading the crew...`. Apoi rândul spune `Crew on board: 6`, iar o listă arată:

```text
Vega, Commander
Orion, Pilot
Lyra, Engineer
...
```

Când echipajul nu se poate încărca, rândul spune ceva ca `Couldn't load the crew: The tracker answered 503` și apare un buton `Try again`.

Trackerul numără echipajul, dar nu spune niciodată cine sunt. Dă-i echipajului panoul lui, cu tot ce are o parte care se încarcă bine.

- După lista `biggest-crews`, adaugă o secțiune cu id-ul `crew-panel` și un titlu.
- În ea, adaugă un paragraf cu id-ul `crew-status`, pe care un cititor de ecran îl citește politicos cu voce tare. La început spune `Loading`.
- Adaugă un buton de tipul `button` cu id-ul `crew-again`, ascuns.
- Adaugă o listă cu id-ul `crew`, ocupată la început.
- O funcție `async` încarcă `https://cyberstars.app/api/practice/crew` când se deschide pagina.
- Lista e ocupată cât se încarcă și nu mai e când a terminat, orice s-ar fi întâmplat.
- Când totul merge bine, lista are câte un element pentru fiecare om: numele lui, o virgulă și un spațiu, apoi rolul lui, în ordinea API-ului.
- Apoi `#crew-status` spune `Crew on board: `, apoi câți sunt.
- Când răspunsul nu e ok, sau nu e conexiune, `#crew-status` spune `Couldn't load the crew: `, apoi mesajul erorii, iar `#crew-again` apare.
- Un clic pe el îl ascunde, pune din nou `Loading` în `#crew-status` și încarcă din nou.

Un răspuns care e o eroare nu aruncă singur o eroare.
