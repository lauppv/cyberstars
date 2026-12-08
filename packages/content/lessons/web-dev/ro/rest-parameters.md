O invitație la o zi de naștere spune: „Adu pe cine vrei”. Un invitat vine singur, altul vine cu trei prieteni. Gazda nu trebuie să știe numărul dinainte: deschide ușa tuturor celor care vin. Unele funcții sunt ca gazda asta.

## Oricâte valori

`console.log` primește o valoare, două, zece: `console.log("a", "b", "c")`. Funcțiile tale de până acum primesc un număr fix de parametri. Ca să primească oricâte, scrie trei puncte înaintea **ultimului** parametru:

```js
function salutaPeToti(...nume) {
  console.log(nume);
}

salutaPeToti("Ana", "Mihai", "Ioana");
salutaPeToti("Dan");
salutaPeToti();
```

```text
["Ana", "Mihai", "Ioana"]
["Dan"]
[]
```

`...nume` e un **parametru rest**: adună tot restul valorilor într-o listă. Nu s-a dat nimic? E o listă goală, niciodată `undefined`. Alți parametri pot veni înaintea lui: `function invita(gazda, ...invitati)`.

## Împrăștiere sau rest?

Aceleași trei puncte au două treburi:

- Într-un **apel**, împrăștie o listă în valori separate: `salutaPeToti(...elevi)`.
- Într-un **parametru**, adună valori separate într-o listă: `function salutaPeToti(...nume)`.

Așa că, atunci când numele tale sunt deja într-o listă, împrăștie-o în apel:

```js
const elevi = ["Ana", "Mihai"];
salutaPeToti(...elevi);
```

## Strică-l intenționat

Apelează `salutaPeToti(elevi)` fără puncte. `nume` e o listă cu un singur element, care e chiar toată lista: `[["Ana", "Mihai"]]`. Apoi scrie funcția ca `function salutaPeToti(nume)` fără puncte și apelează `salutaPeToti("Ana", "Mihai")`. `nume` e doar „Ana”, iar „Mihai” se pierde.

---

## Misiune: Andocate acum

**Ce vei vedea**: sub cele mai apropiate nave, un rând:

```text
Docked now: Aurora, Silver Gull
```

Când nicio navă nu e andocată, spune `Docked now: none`.

Echipajul vrea un rând care numește fiecare navă andocată acum la stație.

- În `tracker.js`, o funcție `listNames` primește oricâte nume.
- Le întoarce unite cu `, `, sau `none` când n-a primit niciun nume.
- Între `#closest` și lista `ships`, adaugă un paragraf cu id-ul `docked-now`.
- Când au ajuns navele, `loadShips` scrie în el `Docked now: `, apoi ce dă `listNames` pentru numele navelor andocate.
- Numele astea sunt împrăștiate în apel.

Punctele din parametru adună, iar punctele din apel împrăștie.
