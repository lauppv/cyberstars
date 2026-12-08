140 de nume par multe, dar ecranul tău poate arăta peste 16 milioane de culori. Ce faci dacă vrei exact albastrul din logo-ul școlii tale? Nu are nume. Pentru asta, CSS-ul te lasă să scrii o culoare ca un **cod**.

## Amestec de lumină

Orice culoare de pe ecran e un amestec de trei lumini: **roșu**, **verde** și **albastru**. Fiecare pixel are câte o lămpiță mică roșie, verde și albastră, și o face pe fiecare mai puternică sau mai slabă. Toate trei la maxim: alb. Toate trei stinse: negru. Roșu și verde la maxim, iar albastrul stins: galben.

O **culoare hex** dă puterea fiecărei lumini ca un cod de două caractere:

```css preview
<style>
  /* show */
  h2 {
    color: #1d4e89;
  }
  /* /show */
</style>
<h2>Jocuri de masa</h2>
<p>Le tinem in dulapul de langa fereastra.</p>
```

`#1d4e89` îl citești pe perechi: `1d` pentru roșu, `4e` pentru verde, `89` pentru albastru. Fiecare pereche merge de la `00` (stins) la `ff` (maxim). Numără cu cifrele de la `0` la `9`, apoi cu literele de la `a` la `f`. Aici perechea albastră e cea mai mare, deci e un albastru. Toate trei sunt destul de mici, deci e un albastru închis.

Câteva coduri de comparat:

- `#000000`: toate stinse, negru;
- `#ffffff`: toate la maxim, alb;
- `#ff0000`: doar roșu, la maxim;
- `#ffd166`: mult roșu, destul de mult verde, puțin albastru: un auriu cald.

Nu le calculezi de mână. Designerii aleg culorile într-o aplicație de design și îți trimit codurile. Iar orice site de tip „color picker” îți arată codul unei culori pe care dai clic.

## Coduri cu trei caractere

Când fiecare pereche e același caracter de două ori, îl poți scrie o singură dată: `#ffffff` e `#fff`, `#ff0000` e `#f00`, `#336699` e `#369`.

## Strică-l intenționat

Uită `#`:

```css preview
<style>
  /* show */
  h2 {
    color: 1d4e89;
  }
  /* /show */
</style>
<h2>Jocuri de masa</h2>
<p>Le tinem in dulapul de langa fereastra.</p>
```

Fără `#`, browserul nu știe că e un cod de culoare. Aruncă declarația, iar titlul își păstrează culoarea veche. Scrie cinci caractere, `#1d4e8`, și se întâmplă același lucru: o culoare hex are exact 3 sau 6.

---

## Misiune: Culorile designerului

**Ce vei vedea**: About the Station, Visiting Hours și Station Rules în albastrul închis al logo-ului, iar Welcome aboard în auriul lui închis. Today on Board își păstrează culoarea lui.

Un designer a făcut logo-ul stației și ți-a trimis două dintre culorile lui ca coduri hex: un albastru închis, `#1d4e89`, și un auriu închis, `#7a4f01`.

- Orice titlu de parte în afară de Today on Board e `#1d4e89`.
- Cel mai mare titlu e `#7a4f01`.
