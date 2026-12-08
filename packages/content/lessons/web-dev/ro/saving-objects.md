Când îți faci bagajul de vacanță, nu duci fiecare șosetă și fiecare tricou la mașină unul câte unul. Le pui pe toate într-o valiză, o închizi și o duci pe ea. La hotel, o deschizi și scoți totul. Ca să salveze mai multe valori deodată, o pagină le poate împacheta la fel.

## `localStorage` ține doar texte

Salvează un obiect așa cum e și uită-te ce primești înapoi:

```js
localStorage.setItem("jucator", { nume: "Ana", nivel: 7 });
console.log(localStorage.getItem("jucator"));
```

```text
[object Object]
```

`setItem` a transformat obiectul în text în singurul fel pe care JavaScript îl știe singur: `[object Object]`. Numele și nivelul s-au pierdut.

## Împachetezi cu `JSON.stringify`

JSON e un text care păstrează tot ce ține un obiect. Transformă obiectul în JSON înainte să-l salvezi:

```js
const jucator = { nume: "Ana", nivel: 7 };
localStorage.setItem("jucator", JSON.stringify(jucator));

console.log(localStorage.getItem("jucator"));
```

```text
{"nume":"Ana","nivel":7}
```

Tot obiectul e salvat sub o singură cheie, ca un singur text.

## Despachetezi cu `JSON.parse`

Când se deschide din nou pagina, citește textul și transformă-l înapoi într-un obiect:

```js
const salvat = localStorage.getItem("jucator");
if (salvat !== null) {
  const jucator = JSON.parse(salvat);
  console.log(`${jucator.nume} e la nivelul ${jucator.nivel}`);
}
```

```text
Ana e la nivelul 7
```

Și nivelul revine ca număr, pentru că JSON păstrează numerele ca numere. Array-urile merg la fel: o listă întreagă de lucruri sub o singură cheie.

Păstrează verificarea pentru `null`. La prima vizită nu e nimic salvat, iar `JSON.parse(null)` ar da `null`, fără proprietăți de citit.

## Strică-l intenționat

Uită `JSON.parse` când îl citești înapoi: `const jucator = salvat;`. Atunci `jucator.nume` e `undefined`. `jucator` e tot textul `{"nume":"Ana","nivel":7}`, litere și acolade, nu un obiect. Ce a intrat prin `JSON.stringify` iese prin `JSON.parse`.

---

## Misiune: Salvează toate setările

**Ce vei vedea**: adu setările `{"theme":"light","motion":"less"}`, apoi reîncarcă. Pagina spune `Theme: Light` și `Motion: less`.

Doar tema e salvată. Și mișcarea face parte din setări, iar altele vor veni. Toate ar trebui salvate împreună.

- De fiecare dată când e aleasă o temă, de la butonul ei sau aducând setări, obiectul `settings` îi salvează împreună tema și mișcarea.
- Sunt salvate ca un singur text JSON, sub cheia `settings`.
- Când se deschide pagina cu setări salvate, le citește înapoi.
- Tema și mișcarea salvate câștigă în fața butoanelor apăsate în HTML.
- Fără setări salvate, pagina pornește ca înainte.
