Telefonul tău nu are un singur contact. Are sute: o listă de contacte, fiecare cu numele și numărul lui. O listă în care fiecare element e un obiect e una dintre cele mai obișnuite forme de date.

## Un array de obiecte

```js
const prieteni = [
  { nume: "Ana", varsta: 13 },
  { nume: "Mihai", varsta: 12 },
  { nume: "Ioana", varsta: 14 },
];
```

Paranteze pătrate pentru listă și acolade pentru fiecare element. Fiecare element are aceleași proprietăți.

## Cum citești unul

Întâi elementul, după index, apoi proprietatea lui:

```js
console.log(prieteni[1].nume);
```

```text
Mihai
```

`prieteni[1]` e obiectul lui Mihai, iar `.nume` e numele lui.

## O buclă prin toate

```js
for (const prieten of prieteni) {
  console.log(`${prieten.nume} are ${prieten.varsta} ani`);
}
```

```text
Ana are 13 ani
Mihai are 12 ani
Ioana are 14 ani
```

La fiecare tură, `prieten` e un obiect întreg, iar tu citești proprietățile de care ai nevoie.

## Strică-l intenționat

Uită indexul:

```js
console.log(prieteni.nume);
```

```text
undefined
```

**Array-ul** nu are `nume`: doar fiecare element are unul. Întâi alegi un element, apoi proprietatea lui.

---

## Misiune: Zborurile de mâine

**Ce vei vedea**: când se deschide `schedule.html`, consola arată:

```text
Tomorrow: SL-201 to Moon Base
Tomorrow: SL-202 to Titan Dock
Tomorrow: SL-203 to Mars Relay
```

Cele trei zboruri de mâine sunt deja planificate, iar scriptul le ține ca pe o listă de obiecte.

- În `schedule.js`, un array ține trei obiecte.
- Fiecare obiect are un `code` și o `destination`: `SL-201` spre `Moon Base`, `SL-202` spre `Titan Dock`, `SL-203` spre `Mars Relay`.
- O buclă scrie `Tomorrow: `, codul fiecărui zbor, `to` și destinația lui.
