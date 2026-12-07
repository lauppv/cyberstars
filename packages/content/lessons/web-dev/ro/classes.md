O formă de prăjituri face multe prăjituri cu aceeași formă. Un formular de la doctor face multe fișe de pacient cu aceleași căsuțe: un nume, o zi de naștere, o adresă. Când ai nevoie de multe lucruri de un fel, descrii felul o dată, apoi faci câte vrei. În JavaScript, descrierea asta e o **clasă**.

## Obiecte de un fel

Panoul echipajului are șase oameni. Fiecare e un obiect cu un `name` și un `role`. Vin de la API ca obiecte simple. Curând, fiecare om va și face lucruri: se va descrie singur sau va spune dacă e la comandă. O clasă te lasă să scrii lucrurile astea o singură dată, pentru fiecare om.

## `class`, `constructor` și `new`

```js
class Elev {
  constructor(nume, varsta) {
    this.nume = nume;
    this.varsta = varsta;
  }
}

const ana = new Elev("Ana", 13);
const mihai = new Elev("Mihai", 14);

console.log(ana.nume, ana.varsta);
console.log(mihai.nume, mihai.varsta);
```

```text
Ana 13
Mihai 14
```

- `class Elev` descrie felul. Din obișnuință, numele unei clase începe cu literă mare.
- `constructor` rulează de fiecare dată când e făcut un elev nou. Parametrii lui sunt ce îi dai.
- `this` e noul obiect care se face. `this.nume = nume` păstrează numele în el.
- `new Elev(...)` face un elev, rulează constructorul și îți dă obiectul.

Fiecare `new` face un obiect separat: schimbă `ana.varsta`, iar vârsta lui Mihai rămâne 14. Ca orice funcție, constructorul poate primi un obiect și să-l despacheteze: `constructor({ nume, varsta })`, apoi `new Elev({ nume: "Ana", varsta: 13 })`.

Ca o funcție, o clasă poate fi exportul implicit al unui modul: `export default class Elev { ... }`.

## Strică-l intenționat

Scoate `new`: `const ana = Elev("Ana", 13);`. Browserul se oprește: o clasă se folosește doar cu `new`. Apoi uită `this.` în constructor: `nume = nume;`. Nu apare nicio eroare, dar obiectul n-are `nume`. Valoarea a rămas în parametru.

---

## Misiune: Echipajul, ca o clasă

**Ce vei vedea**: panoul echipajului arată exact ca înainte. Un fișier nou, `crew-member.js`, dă implicit o clasă. `new CrewMember({ name: "Lyra", role: "Engineer" })` face un membru al echipajului al cărui `name` e `Lyra` și al cărui `role` e `Engineer`. Testele îți folosesc singure clasa și scriu în consolă ce găsesc.

Oamenii din panoul echipajului ar trebui făcuți dintr-o clasă, ca următoarele lecții să-i învețe să facă lucruri.

- `crew-member.js` exportă implicit o clasă.
- Constructorul ei primește un obiect cu un `name` și un `role` și le păstrează pe amândouă în noul membru al echipajului.
- Pentru fiecare om trimis de API, panoul echipajului face un membru al echipajului cu clasa.
- Panoul arată numele și rolul fiecărui om din membrul acela al echipajului, ca înainte.

O clasă se folosește doar cu `new`.
