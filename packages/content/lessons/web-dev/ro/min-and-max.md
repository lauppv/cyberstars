Un bagaj de mână pentru avion are o regulă: nu mai mare de atât, ca să încapă deasupra scaunelor. O cutie de cadou poate avea regula opusă: cel puțin atât de mare, ca să încapă cadoul. Și cutiile de pe o pagină pot avea reguli de felul ăsta: crești odată cu ce ții, dar niciodată peste o mărime sau niciodată sub una.

## `max-width`: niciodată mai lată

L-ai întâlnit deja la poze. Pe orice cutie, `max-width` o lasă să fie mai îngustă, dar niciodată mai lată:

```css preview
<style>
  .anunt {
    background-color: lightyellow;
  }

  /* show */
  .anunt {
    max-width: 500px;
  }
  /* /show */
</style>
<p class="anunt">Piscina e inchisa luni pentru curatenie. Marti se deschide din nou la opt, cu apa putin mai calda decat inainte.</p>
```

Pe un ecran lat, anunțul se oprește la 500 de pixeli, ca rândurile lui să nu fie prea lungi de citit. Pe un telefon mai îngust de atât, ia pur și simplu lățimea telefonului. Un `width: 500px` fix ar ieși în schimb din ecranul telefonului.

Asta e marea diferență. `width` are mereu mărimea aia. `max-width` înseamnă „mărimea aia cel mult”.

## `min-height`: niciodată mai scundă

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .membru {
    background-color: #1e3a5f;
    padding: 16px;
    margin-bottom: 16px;
  }

  /* show */
  .membru {
    min-height: 120px;
  }
  /* /show */
</style>
<div class="membru">
  <h3>Ana Popescu</h3>
  <p>Joaca sah.</p>
</div>
<div class="membru">
  <h3>Mihai Ionescu</h3>
  <p>Se ocupa de jocurile de carti de vineri si tine scorul fiecarei partide jucate anul asta in club.</p>
</div>
```

Fiecare cutie de membru are cel puțin 120 de pixeli înălțime. Un membru cu un text scurt primește o cutie de 120. Un membru cu un text lung primește o cutie mai înaltă care îl ține pe tot. Nu ca la `height`, textul nu iese niciodată din cutie.

Așa un rând de cutii arată egal, chiar și când textele lor au lungimi diferite.

`min-width` și `max-height` merg la fel, pentru cealaltă direcție.

## Strică-l intenționat

Folosește-l pe cel greșit: dă-i anunțului `min-width: 500px`. Pe un ecran lat, nu se schimbă nimic. Pe un telefon de 360 de pixeli lățime, anunțul rămâne de 500 de pixeli și iese din ecran, așa că toată pagina alunecă într-o parte. O regulă care oprește o cutie să crească e `max`. O regulă care o oprește să se micșoreze e `min`.

---

## Misiune: Carduri egale, sarcini ușor de citit

**Ce vei vedea**: pe `crew.html`, niciun card nu e mai scund decât celelalte. Tabla cu sarcini se oprește din crescut la o lățime bună de citit, dar tot încape pe telefon.

Un card cu un nume sau o meserie lungă e mai înalt decât celelalte. Iar rândurile tablei cu sarcini sunt cât toată pagina de lungi.

- Orice card are cel puțin 140 de pixeli înălțime.
- Lista de sarcini are cel mult 600 de pixeli lățime.

Verifică lățimea reală a listei de sarcini în Inspect: îi intră padding-ul în lățime?
