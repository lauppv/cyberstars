O fereastră cu un mesaj e distractivă o dată. Dar imaginează-ți că apare una de fiecare dată când se întâmplă ceva. Te-ai sătura să tot apeși OK. Când un script vrea să-ți spună **ție**, celui care îl scrie, ce face, scrie într-un loc liniștit: **consola**.

## Consola

Consola e o listă de mesaje de la scripturile paginii. Ai una sub previzualizare: arată fiecare rând pe care pagina ta îl scrie acolo. Și fiecare browser adevărat are una, în Inspect, la tab-ul **Console**.

## `console.log`

```js
console.log("Clubul de jocuri s-a incarcat");
console.log(12);
console.log("Membri:", 12);
```

Consola arată:

```text
Clubul de jocuri s-a incarcat
12
Membri: 12
```

- Textul stă între ghilimele. În JavaScript, o bucată de text se numește **string**.
- Un număr se scrie **fără** ghilimele: `12`.
- Mai multe valori cu virgule între ele apar pe un singur rând, cu un spațiu între fiecare.

Vizitatorii nu văd niciodată consola. E fereastra ta spre ce face scriptul. O vei folosi tot timpul ca să-ți verifici munca.

## Stringuri și numere

`"12"` și `12` arată la fel în consolă, dar nu sunt același lucru. Primul e text: caracterele 1 și 2. Al doilea e un număr cu care poți face calcule. Vei vedea curând de ce contează.

## Strică-l intenționat

Scrie `console.Log` cu L mare:

```js
console.Log("Clubul de jocuri s-a incarcat");
```

Nu apare nimic. În schimb, consola arată un rând roșu: o **eroare**. În JavaScript, literele mari contează: `log` și `Log` sunt cuvinte diferite. În lecția următoare vei învăța să citești rândurile astea roșii.

---

## Misiune: Raport în consolă

**Ce vei vedea**: când se deschide `crew.html`, consola de sub previzualizare arată:

```text
Crew directory loaded
4
```

`crew.js` deschide o fereastră cu un mesaj. Echipajul o găsește enervantă, așa că scriptul ar trebui să scrie și în consolă.

- Consola arată `Crew directory loaded`.
- Pe un alt rând, arată numărul `4`, ca număr.
