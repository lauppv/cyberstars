„Deschide cutia, scoate punga și dă-mi cheia din ea.” Dacă nu e nicio cutie, te oprești la primul pas și spui „nu e nicio cutie”. Nu încerci să deschizi o pungă care nu există. JavaScript are un fel de a se opri așa, la mijlocul unui rând.

## Un lanț de puncte

Unele rânduri trec prin mai mulți pași, cu puncte. Asta se numește **lanț**:

```js
const nume = document.querySelector("#erou").textContent.trim();
```

Găsește elementul, ia-i textul și curăță-l de spații. Dacă nu există `#erou`, primul pas dă `null`, iar al doilea pas oprește totul:

```text
TypeError: Cannot read properties of null (reading 'textContent')
```

## `?.`: te oprești la nimic

`?.` merge ca un punct, dar întâi verifică ce e în stânga lui. Dacă e `null` sau `undefined`, se oprește acolo, iar tot lanțul dă `undefined`, fără nicio eroare:

```js
const nume = document.querySelector("#erou")?.textContent.trim();
console.log(nume);
```

Pe o pagină fără `#erou`:

```text
undefined
```

Pe o pagină cu el, lanțul merge mai departe ca de obicei, iar `nume` e textul eroului.

Pune `?.` doar acolo unde ceva ar putea lipsi. Aici, doar elementul ar putea lipsi. Dacă e acolo, are un `textContent`, așa că punctele următoare rămân puncte simple.

## Ce primești înapoi

După un lanț cu `?.`, ai fie valoarea, fie `undefined`. Un `if` sau un ternar decide ce faci cu fiecare:

```js
const nume = document.querySelector("#erou")?.textContent;
console.log(nume ? `Eroul nostru: ${nume}` : "Azi nu avem erou");
```

E mai scurt decât un `if` care verifică întâi dacă e `null` și se citește în ordinea în care se întâmplă lucrurile.

## Strică-l intenționat

Pune `?.` cu un pas prea târziu: `document.querySelector("#erou").textContent?.trim()`. Pe o pagină fără `#erou`, eroarea revine. Punctul simplu de după `querySelector(...)` a dat deja greș, înainte ca `?.` să poată verifica ceva. `?.` vine imediat după lucrul care ar putea lipsi.

---

## Misiune: Mișcarea aleasă

**Ce vei vedea**: sub butoanele de mișcare, pagina spune:

```text
Motion: full
```

Sub butoanele de mișcare, pagina ar trebui să spună ce mișcare e aleasă, după butonul apăsat în HTML.

- Sub butoanele de mișcare, adaugă un paragraf cu id-ul `current-motion`.
- Când se deschide pagina, spune `Motion: `, apoi mișcarea butonului apăsat în HTML: partea din id-ul lui de după `motion-`, deci `full` sau `less`.
- Obiectul `settings` o păstrează într-o proprietate, `motion`.
- Când nu e apăsat niciun buton de mișcare în HTML, spune `Motion: not chosen`, iar pagina nu arată nicio eroare.

`?.` vine imediat după `querySelector(...)`-ul care s-ar putea să nu găsească nimic.
