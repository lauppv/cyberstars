Un diriginte se prezintă ca orice profesor: „Sunt domnul Pop, predau matematică”. Apoi mai adaugă un lucru: „și sunt dirigintele clasei a 7-a B”. Nu învață un fel nou de a se prezenta. Spune propoziția obișnuită, apoi adaugă partea lui.

## `super.method()`

O clasă care pornește de la alta poate înlocui una dintre metodele ei. În metoda nouă, o poate folosi în continuare pe cea veche, prin `super`:

```js
class Capitan extends Elev {
  prezinta() {
    return `${super.prezinta()}, iar eu sunt capitanul`;
  }
}
```

```text
Sunt Ioana si am 14 ani, iar eu sunt capitanul
```

`super.prezinta()` rulează `prezinta`-ul din `Elev`, cu același `this`, iar metoda nouă adaugă la răspunsul ei. Schimbă propoziția în `Elev` și căpitanii se schimbă odată cu ea.

## `super()` într-un constructor

O clasă care pornește de la alta poate avea constructorul ei, ca să mai păstreze ceva. Întâi, trebuie s-o lase pe cealaltă clasă să-și facă partea: apelează `super(...)` cu ce îi trebuie constructorului aceluia:

```js
class Capitan extends Elev {
  constructor(nume, varsta) {
    super(nume, varsta);
    this.banderola = "C";
  }
}
```

`super(nume, varsta)` rulează constructorul din `Elev`, care păstrează numele și vârsta. Apoi `Capitan` își adaugă valoarea lui.

## Strică-l intenționat

Scoate `super(nume, varsta)` și păstrează `this.banderola = "C"`. Browserul se oprește: o clasă care pornește de la alta trebuie să apeleze `super` înainte să folosească `this`. Apoi scrie `this.prezinta()` în loc de `super.prezinta()` în noul `prezinta`. Se apelează pe ea însăși, iar și iar, până când browserul renunță cu `too much recursion`.

---

## Misiune: O insignă pentru comandant

**Ce vei vedea**: primul rând din panoul echipajului e `★ Vega, Commander`. Fiecare alt rând arată ca înainte.

Comandantul ar trebui să poarte o insignă, `★`, și s-o arate în panoul echipajului.

- `Commander` are un constructor.
- Îl lasă pe `CrewMember` să păstreze numele și rolul.
- Apoi păstrează un `badge`, `★`, în noul comandant.
- `Commander` are propriul `describe()`: insigna, un spațiu, apoi ce spune `describe()`-ul lui `CrewMember`.
- Panoul echipajului scrie ce întoarce `describe()`, ca înainte.

În constructor, `super(...)` vine primul, înaintea oricărui `this`.
