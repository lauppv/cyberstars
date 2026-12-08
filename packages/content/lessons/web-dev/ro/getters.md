Vârsta ta nu e scrisă nicăieri pe tine. E calculată din ziua ta de naștere, de fiecare dată când te întreabă cineva. Anul viitor, răspunsul se schimbă, dar nimeni n-a notat un număr nou. Unele valori sunt așa: e mai bine să le calculezi când te întreabă cineva decât să le păstrezi.

## O valoare care e de fapt o metodă

Un **getter** e o metodă pe care o citești ca pe o valoare. Scrie `get` în fața ei și lasă parantezele deoparte când o folosești:

```js
class Elev {
  constructor(prenume, nume) {
    this.prenume = prenume;
    this.nume = nume;
  }

  get numeComplet() {
    return `${this.prenume} ${this.nume}`;
  }
}

const ana = new Elev("Ana", "Pop");
console.log(ana.numeComplet);
ana.nume = "Ionescu";
console.log(ana.numeComplet);
```

```text
Ana Pop
Ana Ionescu
```

`ana.numeComplet` arată ca o valoare, dar rulează metoda de fiecare dată când o citești. Așa că se potrivește mereu cu celelalte valori. Dacă l-ai păstra în schimb în constructor, `this.numeComplet = ...` ar spune tot „Ana Pop” după schimbare.

## Când îl folosești

Folosește un getter pentru o valoare care vine din celelalte valori ale obiectului, când citirea ei n-ar trebui să schimbe nimic. De exemplu: un nume pus cap la cap, un total sau răspunsul la o întrebare cu da sau nu. Folosește o metodă, cu paranteze, pentru ceva care face o treabă.

## Strică-l intenționat

Citește un getter cu paranteze: `ana.numeComplet()`. Browserul spune `ana.numeComplet is not a function`: ce citește e un text, iar un text nu-l poți apela. Apoi scrie getterul fără `return`. Fiecare citire dă `undefined`.

---

## Misiune: Indicative

**Ce vei vedea**: ține mouse-ul pe `★ Vega, Commander` în panoul echipajului și o căsuță mică spune `VEG`. Cea a lui Orion spune `ORI`.

Fiecare membru al echipajului are un indicativ pentru radio: primele trei litere ale numelui, cu majuscule.

- `CrewMember` are un getter `callSign`.
- Dă primele trei litere ale numelui membrului, cu majuscule.
- E calculat de fiecare dată când e citit, așa că se potrivește și cu un nume nou.
- Fiecare rând din panoul echipajului primește indicativul omului ca `title`.

Un getter îl citești fără paranteze.
