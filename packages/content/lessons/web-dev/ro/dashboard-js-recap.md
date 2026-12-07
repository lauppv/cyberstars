Nicio teorie nouă, doar o provocare care folosește JavaScript-ul din partea asta: `includes`, `indexOf`, `slice`, `join` și `split` pe array-uri, `map`, `filter`, `reduce`, `find`, `some` și `every`, obiecte cu `for...in`, `Object.keys`, `Object.values` și `Object.entries`, date, cronometre, și video-uri și sunete controlate dintr-un script.

În fiecare dimineață, comandantul citește echipajului un raport scurt. Ia numerele de peste tot de pe pagina de bord. Pagina de bord l-ar putea scrie singură.

---

## Misiune: Raportul de dimineață

**Ce vei vedea**: după rezerve, o parte ca „Morning report”, cu un buton. Miercuri, 14 mai 2031, un click pe el scrie:

```text
- Report for Wednesday, May 14, 2031
- On duty: 6, led by Vega and Orion
- Lowest supply: Oxygen at 18%
```

- După rezerve, adaugă o parte nouă, cu un titlu.
- În ea, adaugă un buton cu id-ul `morning-report` și o listă cu id-ul `report`, goală până se apasă butonul.
- Un click scrie trei rânduri în listă, câte un element fiecare.
- Primul rând e `Report for `, apoi data de azi ca pe pagina de bord: ziua săptămânii, luna în cuvinte, ziua și anul.
- Al doilea rând e `On duty: `, câte nume are lista celor de serviciu, `, led by `, apoi primele două nume cu cuvântul `and` între ele, cu câte un spațiu de fiecare parte.
- Al treilea rând e `Lowest supply: `, numele rezervei cu cel mai mic nivel din tot tabelul, cuvântul `at` cu câte un spațiu de fiecare parte, nivelul ei, apoi `%`.
- Încă un click scrie raportul din nou: lista nu ține niciodată mai mult de cele trei rânduri ale ei.

Cea mai goală rezervă nu e mereu prima sub 25.
