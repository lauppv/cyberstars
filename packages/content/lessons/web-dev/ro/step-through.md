Urmărești un video de gătit pas cu pas. Pui pauză după fiecare pas ca să ții pasul. Când bucătarul spune „acum facem sosul, l-am arătat în alt video”, deschizi și video-ul acela și îl urmărești. Debuggerul te lasă să urmărești codul la fel: câte un rând odată și în funcțiile pe care le apelează.

## Pas cu pas

După ce codul s-a oprit la un breakpoint, nu trebuie să sari la următorul breakpoint. Butoanele de lângă Resume merg câte un pas:

- **Step over** (F10): rulează rândul ăsta și oprește-te pe următorul. Dacă rândul apelează o funcție, toată funcția rulează și n-o urmărești.
- **Step into** (F11): dacă rândul apelează o funcție, intră în ea și oprește-te pe primul ei rând. Acum vezi funcția lucrând.
- **Step out** (Shift+F11): rulează restul funcției ăsteia și oprește-te unde a fost apelată.

Urmărește partea Scope cât mergi pas cu pas: valorile se schimbă pe măsură ce rulează rândurile.

## Unde se ascunde bug-ul

Când o funcție dă un răspuns greșit, adesea nu funcția însăși e greșită. Apelează altă funcție, iar aceea îi dă o valoare greșită. Așa că te oprești unde se face răspunsul greșit, intri în funcția pe care o apelează și o urmărești pe aceea, rând cu rând.

```js
function suma(numere) {
  let total = 0;
  for (const numar of numere) {
    total += numar;
  }
  return total;
}

function media(numere) {
  return suma(numere) / numere.length;
}
```

Oprește-te pe `return`-ul din `media`, intră în `suma` și treci cu Step over peste fiecare rând al buclei ei. Vezi cum crește `total` cu fiecare număr și vezi unde se oprește.

## Strică-l intenționat

Folosește Step over pe rândul care apelează funcția pe care vrei s-o vezi. Funcția rulează toată deodată și ești deja pe rândul următor, cu rezultatul ei greșit. Intră în ea cu Step into. Apoi apasă Step into pe un rând ca `console.log(...)`. Ajungi în cod care nu e al tău. Ieși cu Step out.

---

## Misiune: Echipajul mediu

**Ce vei vedea**: sub total, un rând:

```text
Average crew: 4.8
```

24 de oameni pe 5 nave fac în medie 4.8 oameni pe navă. Înainte de reparație, rândul spune mult mai puțin.

Lecția aduce un fișier, `average-crew.js`. Funcția lui dă echipajul mediu al navelor. Are un bug, și nu unde te-ai uita mai întâi.

- Între `#crew-total` și lista cu id-ul `ships`, adaugă un paragraf cu id-ul `average-crew`.
- După ce au ajuns navele, spune `Average crew: `, apoi ce dă pentru ele funcția din `average-crew.js`, rotunjit la o zecimală.
- `average-crew.js` dă media corectă pentru orice nave.
- Intră în funcțiile lui ca să găsești bug-ul și repară-l în fișierul acela.

Ai învățat să rotunjești la o zecimală în lecția Rotunjire.
