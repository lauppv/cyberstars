Când te muți, pui lucrurile în cutii: o cutie pentru bucătărie, una pentru cărți. Cutia în sine nu e o carte sau o farfurie. Doar ține lucrurile împreună, ca să le poți căra dintr-o dată.

Orice element folosit până acum **înseamnă** ceva: un titlu, un paragraf, o listă. Uneori îți trebuie o cutie care nu înseamnă nimic, doar ca să țină alte elemente împreună. Aia e un `div`.

## `<div>`

```html preview
<div class="membru">
  <h3>Ana Popescu</h3>
  <p>Joaca sah duminica.</p>
</div>
```

`div`-ul ține un titlu și un paragraf împreună, ca o singură cutie de „membru”. Singur, nu schimbă nimic din ce vezi: titlul și paragraful arată exact ca înainte. Un `div` e un **bloc**, ca un paragraf. Începe pe un rând nou și ia toată lățimea.

Clasa îl face util. Cu `class="membru"`, CSS-ul poate da mai târziu fiecărei cutii de membru un fundal și o margine, ca să arate ca niște carduri. JavaScript-ul le poate găsi pe toate, le poate număra și poate adăuga altele noi.

## Cutii într-o cutie

Un `div` poate ține alte `div`-uri:

```html preview
<div id="membri">
  <div class="membru">
    <h3>Ana Popescu</h3>
    <p>Joaca sah duminica.</p>
  </div>
  <div class="membru">
    <h3>Mihai Ionescu</h3>
    <p>Se ocupa de jocurile de carti.</p>
  </div>
</div>
```

O cutie mare, `membri`, ține toate cutiile de membri. Mai târziu, CSS-ul le poate așeza una lângă alta, pe toate deodată, prin cutia mare.

## Doar când nu se potrivește nimic altceva

Înainte să folosești un `div`, întreabă-te: e un titlu, un paragraf, o listă? Dacă HTML are un element care spune ce e, folosește-l pe ăla. Un `div` e pentru când ai nevoie doar de o cutie.

## Strică-l intenționat

Închide un `div` prea devreme:

```html preview
<div class="membru">
  <h3>Ana Popescu</h3>
</div>
  <p>Joaca sah duminica.</p>
```

Deocamdată pagina arată la fel. Dar paragraful a ieșit din cutia lui. Mai târziu, când CSS-ul îi dă fiecărei cutii de membru un fundal, textul Anei va fi în afara lui. Dacă scrii mai la dreapta în fișier ce e într-un `div`, vezi repede greșeli de felul ăsta.

---

## Misiune: Cardurile echipajului

**Ce vei vedea**: pe `crew.html`, după punți, numele și meseria fiecărui membru al echipajului, unul după altul. Încă nu arată a carduri. De exemplu:

```text
Mara Vega
Job: Commander

Tomas Okafor
Job: Engineer
...
```

Lista echipajului primește câte un card pentru fiecare membru. Lecțiile următoare le transformă în carduri adevărate cu CSS și le umplu cu JavaScript.

- Un `div` cu id-ul `cards` ține toate cardurile.
- În el sunt cel puțin patru `div`-uri cu clasa `card`, câte unul pentru fiecare membru al echipajului.
- Fiecare card are numele membrului, ca titlu cu un nivel sub titlurile părților.
- Sub nume, fiecare card are un paragraf cu meseria, cum ar fi Job: Pilot.
