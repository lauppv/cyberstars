Nicio teorie nouă, doar o provocare care folosește primul JavaScript din partea asta: `querySelector`, `textContent`, template literals și un click.

De data asta nimeni nu-ți spune ce rânduri să scrii. Citește de ce are nevoie echipajul și pune singur piesele laolaltă.

Dacă nu se întâmplă nimic, deschide consola. Un rând roșu îți spune unde s-a oprit scriptul. Un `null` înseamnă că un selector n-a găsit nimic.

---

## Misiune: Cine e de serviciu?

**Ce vei vedea**: sub butonul de trezire, un buton spune `Who's on duty?`. Dă click pe el și un paragraf de sub el spune ceva de genul:

```text
Mara Vega is on duty today
```

Echipajul vrea un buton care spune cine e de serviciu azi: omul de pe primul card.

- Adaugă un buton cu id-ul `on-duty`.
- Sub el, adaugă un paragraf gol cu id-ul `duty-today`.
- Un click pe buton scrie în `#duty-today`: numele din titlul primului card, apoi ` is on duty today`.
- Numele e citit de pe card în momentul click-ului. Dacă se schimbă numele de pe primul card, se schimbă și propoziția.

Un selector în JavaScript merge exact ca în CSS.
