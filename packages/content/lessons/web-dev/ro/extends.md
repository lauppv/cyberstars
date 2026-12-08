Un diriginte e un profesor. Ca orice profesor, ține ore, corectează teste și vine în cancelarie. Dar mai face un lucru: are grijă de o clasă. N-ai descrie un diriginte de la zero. Ai spune „un profesor care are și grijă de o clasă”.

## `extends`

`extends` face o clasă care pornește de la alta. Primește tot ce are prima clasă și adaugă sau schimbă doar ce e diferit:

```js
class Elev {
  constructor(nume, varsta) {
    this.nume = nume;
    this.varsta = varsta;
  }

  prezinta() {
    return `Sunt ${this.nume} si am ${this.varsta} ani`;
  }

  esteCapitan() {
    return false;
  }
}

class Capitan extends Elev {
  esteCapitan() {
    return true;
  }
}

const ioana = new Capitan("Ioana", 14);
console.log(ioana.prezinta());
console.log(ioana.esteCapitan());
```

```text
Sunt Ioana si am 14 ani
true
```

`Capitan` n-are constructor și nici `prezinta` al lui: le folosește pe cele din `Elev`. `esteCapitan`-ul lui îl înlocuiește pe cel din `Elev`, așa că un căpitan răspunde `true`, iar oricare alt elev răspunde `false`. Pagina poate întreba orice elev `esteCapitan()` și nu trebuie să verifice ce fel de elev e.

Un căpitan **e** un elev: oriunde se potrivește un elev, se potrivește și un căpitan.

Când clasa nouă e în fișierul ei, importă clasa de la care pornește:

```js
import Elev from "./elev.js";

export default class Capitan extends Elev { ... }
```

## Strică-l intenționat

Copiază `Elev` în `Capitan` în loc să folosești `extends`. Azi merge. Apoi schimbă `prezinta` în `Elev`. Căpitanii se prezintă tot în felul vechi: sunt două copii și ai reparat doar una. Apoi scoate `esteCapitan` din `Elev`. Fiecare elev care nu e căpitan aruncă `esteCapitan is not a function`.

---

## Misiune: Comandantul

**Ce vei vedea**: în panoul echipajului, `Vega, Commander` iese în evidență față de restul, cu altă culoare sau îngroșat. Fiecare alt rând arată ca înainte.

Pe o stație, comandantul nu e doar unul din echipaj: conduce stația. Panoul echipajului ar trebui să arate asta.

- `CrewMember` are o metodă `isInCharge()` care întoarce `false`.
- Un fișier nou, `commander.js`, exportă implicit o clasă `Commander` care pornește de la `CrewMember`.
- `isInCharge()`-ul lui `Commander` întoarce `true`.
- Panoul echipajului face un `Commander` pentru un om al cărui rol e `Commander` și un `CrewMember` pentru toți ceilalți.
- Rândul unui om care conduce primește clasa `in-charge`, care îl face să iasă în evidență.

Clasa nouă primește tot restul de la clasa de la care pornește.
