Nicio teorie nouă, doar o provocare care folosește JavaScript-ul din partea asta: comparații, `if`, bucle, obiecte, `filter` și `sort` și pagina.

De data asta nimeni nu-ți spune ce rânduri să scrii. Citește de ce au nevoie pasagerii și pune totul laolaltă singur. Dacă răspunsul e greșit, scrie în consolă `flights` și lista sortată: arată exact ce țin.

---

## Misiune: Următoarea plecare

**Ce vei vedea**: sub introducere, un rând arată ora stației. Sub tabelul zborurilor, un paragraf spune ce zbor pleacă următorul. De exemplu:

```text
Station time: 09:00
Next departure: SL-102 to Mars Relay at 09:45
```

Pasagerii vor un singur rând care să spună ce zbor pleacă următorul.

- Adaugă un paragraf `Station time: `, cu ora într-un `span` cu id-ul `station-time`.
- Adaugă un paragraf cu id-ul `next-departure`.
- Spune `Next departure: `, apoi codul, `to`, destinația, `at` și ora celui mai devreme zbor care pleacă după ora stației și nu e anulat.
- Dacă nu există un astfel de zbor, spune `No more departures today`.
- Urmează pagina: schimbă ora stației și se schimbă și următoarea plecare.

Alege întâi zborurile cu `filter`, apoi sortează o copie.
