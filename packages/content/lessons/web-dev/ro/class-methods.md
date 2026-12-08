O telecomandă vine cu butoanele ei. Fiecare telecomandă de modelul ăla are aceleași butoane și fiecare merge pe televizorul ei. Nu adaugi un buton nou la fiecare telecomandă: face parte din model. Și o clasă le poate da obiectelor ei butoanele lor.

## O metodă într-o clasă

Pe pagina de setări ai scris metode într-un obiect. Și o clasă poate avea metode. Le scrii în corpul ei, după constructor, fără cuvântul `function`:

```js
class Elev {
  constructor(nume, varsta) {
    this.nume = nume;
    this.varsta = varsta;
  }

  prezinta() {
    return `Sunt ${this.nume} si am ${this.varsta} ani`;
  }
}

const ana = new Elev("Ana", 13);
const mihai = new Elev("Mihai", 14);

console.log(ana.prezinta());
console.log(mihai.prezinta());
```

```text
Sunt Ana si am 13 ani
Sunt Mihai si am 14 ani
```

Fiecare elev are `prezinta`. În ea, `this` e elevul pe care ai apelat-o, ca la metodele obiectului de setări. Metoda e scrisă o singură dată, în clasă, iar fiecare obiect făcut cu `new` o împarte. Nu e copiată în fiecare.

Codul care folosește elevii nu trebuie să știe cum se scrie o prezentare. Doar îl întreabă pe elev. Schimbă propoziția în clasă și fiecare pagină care întreabă o primește pe cea nouă.

## Strică-l intenționat

Scrie ``return `Sunt ${nume}`;`` fără `this.`. Browserul spune `nume is not defined`: într-o metodă, ajungi la valorile obiectului prin `this`. Apoi apelează `ana.prezinta` fără paranteze. Primești chiar funcția, nu răspunsul ei, iar pagina îi arată codul.

---

## Misiune: Descrie-te

**Ce vei vedea**: panoul echipajului arată exact ca înainte: `Vega, Commander`, `Orion, Pilot` și tot așa. `new CrewMember({ name: "Nova", role: "Navigator" }).describe()` dă `Nova, Navigator`.

Acum, panoul echipajului pune singur cap la cap fiecare rând. Lasă fiecare membru al echipajului să-și spună singur rândul.

- `CrewMember` are o metodă `describe()`.
- Întoarce numele membrului, o virgulă și un spațiu, apoi rolul.
- Panoul echipajului scrie ce întoarce `describe()` pentru fiecare om.
- Panoul echipajului nu mai pune singur niciun rând cap la cap.

Într-o metodă, obiectul e `this`.
