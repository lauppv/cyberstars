Nicio teorie nouă, doar o provocare care folosește JavaScript-ul din partea asta: bucle, funcții, `createElement` și `append` și citirea paginii.

De data asta nimeni nu-ți spune ce rânduri să scrii. Citește de ce are nevoie echipajul și pune totul laolaltă singur.

Dacă nu se întâmplă nimic, deschide consola. Dacă o listă nu se schimbă când ar trebui, caută o poză veche.

---

## Misiune: Prezența

**Ce vei vedea**: sub lista de bun venit, un buton spune `Roll call`. Un click umple o listă numerotată de sub el cu fiecare nume de pe lista echipajului, urmat de ` - present`. Un paragraf de sub ea spune câți au răspuns. De exemplu:

```text
1. Mara Vega - present
2. Tomas Okafor - present
3. Ines Lindqvist - present
4. Kenji Arano - present

4 crew members answered
```

În fiecare dimineață, comandantul apasă un buton ca să strige pe nume fiecare membru al echipajului.

- Adaugă un buton cu id-ul `roll-call-button`.
- Adaugă o listă numerotată goală, cu id-ul `roll-call`.
- Adaugă un paragraf gol, cu id-ul `roll-summary`.
- Un click umple `#roll-call` cu câte un element pentru fiecare nume de pe lista echipajului din momentul acela, în ordine.
- Fiecare element e numele, apoi ` - present`.
- Apoi `#roll-summary` spune câte elemente are `#roll-call`, apoi ` crew members answered`.
- Un al doilea click nu adaugă numele de două ori: lista începe din nou de la gol.

`textContent = ""` golește un element.
