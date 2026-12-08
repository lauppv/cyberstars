Ca să așezi o clasă în rând după înălțime, compari câte doi elevi și le schimbi locurile dacă cel mai înalt e în față. Fă asta de destule ori și tot rândul e în ordine. `sort` face exact asta, iar tu îi spui cum să compare două elemente.

## `sort` cu un comparator

```js
function celMaiTanarPrimul(a, b) {
  return a - b;
}

const varste = [13, 9, 15, 11];
varste.sort(celMaiTanarPrimul);
console.log(varste);
```

```text
[9, 11, 13, 15]
```

Funcția pe care i-o dai lui `sort` e **comparatorul**. `sort` îl apelează iar și iar, de fiecare dată cu două elemente, `a` și `b`. Comparatorul răspunde cu un număr:

- **negativ**: `a` vine primul;
- **pozitiv**: `b` vine primul;
- **0**: sunt egale, lasă-le așa.

`a - b` e negativ când `a` e mai mic, așa că vârstele mai mici vin primele. `b - a` ar sorta invers, de la cel mai mare.

## Cum sortezi stringuri

Nu poți scădea un string din alt string. Așa că le compari și răspunzi cu un ternar:

```js
function alfabetic(a, b) {
  return a < b ? -1 : 1;
}

const nume = ["Ioana", "Mihai", "Ana"];
nume.sort(alfabetic);
console.log(nume);
```

```text
["Ana", "Ioana", "Mihai"]
```

Orele ca `"08:30"` se sortează la fel, pentru că se compară ca pe ceas.

## Pe obiecte

Compară o proprietate a fiecărui obiect:

```js
function celeMaiMultePunctePrimul(a, b) {
  return b.puncte - a.puncte;
}
jucatori.sort(celeMaiMultePunctePrimul);
```

Jucătorul cu cele mai multe puncte vine primul.

## Strică-l intenționat

Sortează numere fără comparator:

```js
const varste = [9, 13, 100];
varste.sort();
console.log(varste);
```

```text
[100, 13, 9]
```

Fără comparator, `sort` compară elementele ca **text**, caracter cu caracter, iar `"1"` vine înaintea lui `"9"`. Numerele au mereu nevoie de un comparator.

---

## Misiune: Ultima plecare

**Ce vei vedea**: sub `#on-time`, un paragraf spune:

```text
Last departure: SL-104 at 11:00
```

Orarul spune ce zbor pleacă ultimul azi.

- Adaugă un paragraf cu id-ul `last-departure`.
- Scriptul sortează `flights` după ora de plecare, de la cea mai devreme, cu un comparator.
- Paragraful spune `Last departure: `, codul ultimului zbor după sortare, `at` și ora lui.
