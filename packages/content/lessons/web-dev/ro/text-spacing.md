Scrie o pagină de notițe cu rândurile foarte apropiate și mai târziu o citești greu. Ochii îți tot sar pe rândul greșit. Lasă puțin spațiu între rânduri și se citește ușor. Contează și spațiul dintre litere: gândește-te la firma unui magazin, cu literele departe una de alta.

## `line-height`: spațiu între rânduri

`line-height` hotărăște cât de înalt e fiecare rând de text. Asta lasă spațiu deasupra și dedesubtul literelor:

```css preview
<style>
  /* show */
  p {
    line-height: 1.6;
  }
  /* /show */
</style>
<h2>Jocuri de masa</h2>
<p>Tinem jocurile de masa in dulapul de langa fereastra. Sahul, Monopoly si cartile sunt pe raftul de sus, iar puzzle-urile stau sub ele, langa zarurile de rezerva.</p>
```

`1.6` înseamnă „fiecare rând e de 1,6 ori mai înalt decât mărimea textului”. Cu un text de 16 pixeli, fiecare rând are 16 × 1,6, cam 26 de pixeli. Paragrafele lungi se citesc mult mai ușor cu o înălțime a rândului de cam 1,5 până la 1,7.

Un număr simplu ca `1.6` e cel mai bun fel de a-l scrie. Dacă faci textul mai mare mai târziu, rândurile cresc odată cu el.

## `letter-spacing`: spațiu între litere

`letter-spacing` adaugă spațiu între literele fiecărui cuvânt:

```css preview
<style>
  /* show */
  h2 {
    letter-spacing: 2px;
  }
  /* /show */
</style>
<h2>Jocuri de masa</h2>
<p>Tinem jocurile de masa in dulapul de langa fereastra. Sahul, Monopoly si cartile sunt pe raftul de sus, iar puzzle-urile stau sub ele, langa zarurile de rezerva.</p>
```

`2px` adaugă 2 pixeli după fiecare literă. E bun pentru lucruri scurte, cum ar fi titlurile cu majuscule sau etichetele. Pe un paragraf întreg, face cuvintele greu de citit.

## Strică-l intenționat

Fă rândurile foarte scunde:

```css preview
<style>
  /* show */
  p {
    line-height: 0.8;
  }
  /* /show */
</style>
<h2>Jocuri de masa</h2>
<p>Tinem jocurile de masa in dulapul de langa fereastra. Sahul, Monopoly si cartile sunt pe raftul de sus, iar puzzle-urile stau sub ele, langa zarurile de rezerva.</p>
```

Acum rândurile se acoperă unele pe altele: partea de jos a unui rând atinge partea de sus a următorului. Încearcă invers, `line-height: 4`, și fiecare rând e departe de celelalte. Ceva pe la 1,5 e exact cum trebuie.

---

## Misiune: Loc de respirat

**Ce vei vedea**: mai mult spațiu între rândurile paragrafelor tale, iar literele titlurilor părților puțin mai depărtate.

Paragrafele de pe pagina ta par prea înghesuite, iar titlurile părților ar putea arăta mai mult a plăcuțe.

- În orice paragraf, fiecare rând e de cel puțin 1,5 ori mai înalt decât textul (24 de pixeli pentru un text de 16 pixeli).
- Titlurile părților au cel puțin 1 pixel de spațiu între litere.
