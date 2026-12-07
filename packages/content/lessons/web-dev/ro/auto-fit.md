Pune scaune de-a lungul peretelui unei camere. Într-o cameră mare încap șase pe un rând. Într-una mică încap doar trei, iar celelalte merg pe un al doilea rând. Nu tu hotărăști numărul: peretele hotărăște. Un grid poate hotărî la fel câte coloane are, după spațiul pe care îl are.

## `auto-fit`

În `repeat()`, numărul poate fi cuvântul `auto-fit`: câte coloane încap. Are nevoie de o mărime care spune cât de lată trebuie să fie o coloană, așa că vine cu `minmax()`:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .poza {
    background-color: #1e3a5f;
    padding: 24px 8px;
    margin: 0;
    text-align: center;
  }

  /* show */
  .album {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 8px;
  }
  /* /show */
</style>
<div class="album">
  <p class="poza">Plaja</p>
  <p class="poza">Ziua mea</p>
  <p class="poza">Zi cu zapada</p>
  <p class="poza">Concert</p>
  <p class="poza">Gradina</p>
  <p class="poza">Muzeu</p>
</div>
```

Citește-l așa: câte coloane încap, fiecare de cel puțin 150 de pixeli și de cel mult o parte. Fă panoul previzualizării mai lat și mai îngust și uită-te: numărul de coloane se schimbă singur, iar pozele umplu mereu rândul. Într-un panou mai îngust decât două poze, e o singură coloană.

Cum numără gridul? Încape câte coloane de 150 de pixeli poate, cu spațiile dintre ele. Apoi `1fr` împarte spațiul rămas, așa că rândul se termină la marginea din dreapta.

## Fără `minmax()`

Dă-i lui `auto-fit` o mărime simplă: `repeat(auto-fit, 150px)`. Numărul de coloane se schimbă tot după lățime. Dar fiecare coloană rămâne exact de 150 de pixeli, iar spațiul rămas e o fâșie goală în dreapta. `minmax(150px, 1fr)` e cel care lasă coloanele să crească și să umple rândul.

## Strică-l intenționat

Folosește mărimea cea mai mică singură, fără `auto-fit`: `repeat(3, minmax(150px, 1fr))`. Acum sunt mereu trei coloane. Pe un ecran îngust, de trei ori 150 de pixeli nu încap, iar rândul iese din cutie. Gridul păstrează mărimea cea mai mică și doar `auto-fit` poate renunța la o coloană ca s-o păstreze.

---

## Misiune: Carduri pentru orice lățime

**Ce vei vedea**: pe un calculator, trei coloane de carduri, ca acum. Într-o fereastră lată de 800 sau 600 de pixeli, două coloane: cardul echipajului în stânga, peste două rânduri, Oxygen și Water în dreapta, apoi cardul Next launch peste ambele coloane:

```text
Crew on board    Oxygen
                 Water
Next launch (two columns)
Power            Days in orbit
```

Într-o fereastră lată de 800 de pixeli, cele trei coloane de carduri devin înguste. Două coloane ar arăta mai bine acolo.

- Cardurile iau câte coloane încap, fiecare coloană de cel puțin 260 de pixeli lățime.
- Coloanele umplu toată lățimea lui `.stats`.
- Pe un calculator, asta înseamnă trei coloane. În ferestre late de 800, 700 și 600 de pixeli, înseamnă două.
- Cardul echipajului și cardul Next launch își păstrează locurile.
- Nimic nu iese în lateral.
