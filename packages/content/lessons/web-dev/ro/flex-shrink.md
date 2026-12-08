Într-un autobuz plin, toată lumea se strânge puțin ca să facă loc. Dar scaunul șoferului nu se micșorează niciodată. Când nu e destul loc, unele lucruri trebuie să cedeze spațiu, iar altele trebuie să-și păstreze mărimea.

## Când rândul e prea mic

Când elementele unui container flex nu încap pe rândul lor, toate devin mai înguste, cele late mai mult decât cele înguste. Într-o aplicație de chat, asta strivește poza rotundă de lângă un mesaj lung:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .avatar {
    background-color: #ffd166;
    color: #0b1d3a;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    text-align: center;
    line-height: 48px;
  }

  .text-mesaj {
    background-color: #1e3a5f;
    padding: 0 12px;
    margin: 0;
  }

  /* show */
  .mesaj {
    display: flex;
    gap: 8px;
  }
  /* /show */
</style>
<div class="mesaj">
  <div class="avatar">L</div>
  <p class="text-mesaj">Luca: autobuzul pleaca maine la 7:30, asa ca fii la poarta scolii pana la 7:15 si adu-ti biletul.</p>
</div>
```

Poza ar trebui să fie un cerc, lat de 48 de pixeli. Dar mesajul e lung, așa că rândul e prea mic, iar poza cedează și ea spațiu: devine un oval îngust.

## `flex-shrink`

`flex-shrink` spune dacă un element cedează spațiu când rândul e prea mic. Fără el, primești `1`: elementul se îngustează odată cu celelalte. Cu `0`, nu devine niciodată mai mic decât mărimea lui:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .avatar {
    background-color: #ffd166;
    color: #0b1d3a;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    text-align: center;
    line-height: 48px;
  }

  .text-mesaj {
    background-color: #1e3a5f;
    padding: 0 12px;
    margin: 0;
  }

  /* show */
  .mesaj {
    display: flex;
    gap: 8px;
  }

  .avatar {
    flex-shrink: 0;
  }
  /* /show */
</style>
<div class="mesaj">
  <div class="avatar">L</div>
  <p class="text-mesaj">Luca: autobuzul pleaca maine la 7:30, asa ca fii la poarta scolii pana la 7:15 si adu-ti biletul.</p>
</div>
```

Poza își păstrează cei 48 de pixeli și rămâne rotundă. În schimb, mesajul cedează spațiul: textul lui trece pe mai multe rânduri.

Un element nu poate deveni mai îngust decât cel mai lung cuvânt al lui, pentru că un cuvânt nu se rupe niciodată la mijloc. Așa că, atunci când totul e deja cât de îngust poate fi, rândul iese din cutia lui.

## Strică-l intenționat

Dă-i și mesajului `flex-shrink: 0`:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .avatar {
    background-color: #ffd166;
    color: #0b1d3a;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    text-align: center;
    line-height: 48px;
  }

  .text-mesaj {
    background-color: #1e3a5f;
    padding: 0 12px;
    margin: 0;
  }

  /* show */
  .mesaj {
    display: flex;
    gap: 8px;
  }

  .avatar,
  .text-mesaj {
    flex-shrink: 0;
  }
  /* /show */
</style>
<div class="mesaj">
  <div class="avatar">L</div>
  <p class="text-mesaj">Luca: autobuzul pleaca maine la 7:30, asa ca fii la poarta scolii pana la 7:15 si adu-ti biletul.</p>
</div>
```

Acum nimic nu mai cedează spațiu. Mesajul rămâne pe un singur rând lung și iese din cutia lui, așa că derulezi în lateral ca să-l citești. Ceva de pe rând trebuie să cedeze spațiu. Păstrează `flex-shrink: 0` pentru elementul care trebuie să-și păstreze mărimea.

---

## Misiune: Numele dintr-o bucată

**Ce vei vedea**: pe un telefon, `Orbital Station 7` rămâne pe un singur rând, în stânga headerului. Meniul de lângă el ia spațiul rămas, iar linkurile lui trec pe mai multe rânduri.

Fă panoul previzualizării îngust cât un telefon și uită-te la header. Nu e loc pentru numele stației și pentru tot meniul, așa că amândouă se îngustează, iar numele se rupe pe două rânduri.

- Pe un telefon, numele stației rămâne pe un singur rând, lângă meniu.
- În schimb, meniul cedează spațiu.
- Nimic nu iese în lateral.
- Pe un calculator, headerul arată ca înainte.
