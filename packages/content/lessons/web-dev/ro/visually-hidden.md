Poza unui semn rotund și roșu, cu o linie albă, înseamnă „accesul interzis”. Oricine o vede înțelege. Cineva care n-o poate vedea are nevoie de cuvinte. Uneori o pagină arată ceva doar cu o poză sau un cuvânt scurt, iar un cititor de ecran are nevoie de o propoziție întreagă. Poți scrie propoziția asta doar pentru cititoarele de ecran.

## Ascuns de ochi, nu de cititorul de ecran

Știi două feluri de a ascunde ceva:

- `display: none` îl ascunde de **toți**: de ochi și de cititorul de ecran.
- `aria-hidden="true"` îl ascunde doar de **cititoarele de ecran**.

Acum îți trebuie al treilea fel: ascuns doar de **ochi**, dar citit în continuare cu voce tare.

## Clasa vizual ascunsă

Nu există o singură proprietate pentru asta. În schimb, câteva proprietăți împreună fac textul atât de mic încât nu se vede nimic, în timp ce rămâne pe pagină pentru un cititor de ecran:

```css
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
```

Rând cu rând:

- `position: absolute` îl scoate de la locul lui, așa că nu ocupă loc și nu mișcă nimic.
- `width` și `height` de 1 pixel îi fac cutia minusculă.
- `overflow: hidden` ascunde cuvintele care nu încap în cutia aceea, adică pe toate.
- `clip-path: inset(50%)` taie chiar și ultimul pixel.
- `white-space: nowrap` ține cuvintele pe un rând, ca un cititor de ecran să nu le citească ciudat.

Vei găsi clasa asta, sau una foarte asemănătoare, pe multe site-uri. De obicei i se spune `visually-hidden` sau `sr-only` („screen reader only”, doar pentru cititorul de ecran).

## O folosești

Pune propoziția pentru cititoarele de ecran într-un `<span>` cu clasa:

```html preview
<style>
  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
</style>
<p>Pret: 12 lei <span class="visually-hidden">, redus de la 15 lei, doar saptamana asta</span></p>
```

Pagina arată „Pret: 12 lei”. Un cititor de ecran spune toată propoziția, cu prețul vechi și oferta.

## Strică-l intenționat

Folosește `display: none` în clasă. Nu se vede nimic, ceea ce pare corect, dar nici cititorul de ecran nu mai citește propoziția: ai ascuns-o de toți. Apoi scoate `overflow: hidden` și `clip-path`. Cutia are tot 1 pixel, dar cuvintele ies din ea, peste restul paginii. Fiecare rând al clasei are treaba lui.

---

## Misiune: În direct, în cuvinte

**Ce vei vedea**: pagina arată doar `LIVE`, ca înainte. Un cititor de ecran citește ceva ca „LIVE: the camera films the pad right now”.

Eticheta LIVE e clară pentru ochi, lângă cameră. Dar citit singur, „LIVE” nu spune ce e în direct.

- În eticheta LIVE, după cuvântul ei, adaugă o propoziție a ta într-un element cu clasa `visually-hidden`.
- Un cititor de ecran citește în continuare propoziția.
- Ochiul vede doar `LIVE`: propoziția nu ocupă loc pe pagină, nu se vede nimic din ea, iar cuvintele ei nu ies din cutia ei.
- Nimic nu iese în lateral, nici pe telefon.
