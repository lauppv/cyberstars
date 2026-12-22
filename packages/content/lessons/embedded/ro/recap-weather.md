```message
Omar: Mâine dimineață vreau să deschid calculatorul și să citesc cum e vremea pe Marte. De la stația noastră! O stație pe roți, care măsoară în timp ce merge.
Ines: Iar dacă bateria e slabă, vreau să aud doar asta, iar Dusty parchează. Restul poate să aștepte.
```

Ai cunoscut trei senzori care nu spun da sau nu. Iată ce știi despre ei:

- `analogRead` dă de la 0 la 1023 pentru 0 până la 5 volți.
- Fișa tehnică a piesei îți spune ce înseamnă o tensiune. Apoi întorci regula.
- Dacă ambele numere sunt întregi, partea de după virgulă se pierde. Scrie `5.0`.
- O medie liniștește un număr care sare.
- Un prag transformă un număr într-o decizie. Două praguri îl opresc din clipit și din
  țopăit.
- `map` trece de pe o riglă pe alta, iar `constrain` pune garduri.

### Funcții mici, loop scurt

Programul acesta face mai multe lucruri decât cele dinainte. Dacă scrii totul în `loop()`,
te rătăcești. Fă câte o funcție mică pentru fiecare întrebare: `temperatura()`,
`procentLumina()`, `procentBaterie()`. Testează-le pe fiecare separat. Atunci `loop()` se
citește ca o listă cu ce face Dusty.

### Întrebarea importantă, prima

În ce ordine ar trebui să întrebe programul? A spus-o Ines: dacă bateria e slabă, nimic
altceva nu contează, nici măcar întunericul. Deci întreabă întâi asta și fă restul doar
dacă răspunsul e nu. Programele care economisesc energie sau salvează vieți arată așa:
întâi întrebarea care poate opri totul.

### Numere pentru baterie și lumină

Bateria e pe A2, în spatele divizorului: 675 înseamnă goală, 859 înseamnă plină. La
lumină, 0 e întuneric și 1023 e plin soare. Senzorul de temperatură dă 0,5 volți la 0
grade și cu 0,01 volți mai mult pentru fiecare grad.

---

## Misiune: Vremea pe Marte

Programul tău are deja gata funcția `mergi()` din Partea 3.

O dată pe secundă:

**Dacă bateria e sub 20%**, trimite doar `Baterie slaba`, oprește roțile și ține LED-ul
stins, ca să economisești energie.

**Dacă nu**, trimite un rând cu lumina în procente și temperatura în grade:

```text
Lumina: 62%, temperatura: -19.2
```

Și ai grijă de LED și de roți, ca la furtună: sub **30%** lumină, oprește-te și aprinde
LED-ul. Peste **40%**, stinge LED-ul și mergi cu `mergi(200, 200)`. Între ele, nu schimba
nimic.

**Rezultat așteptat**

Un rând despre vreme în fiecare secundă, cât timp Dusty merge. La lăsarea serii se oprește
și i se aprinde LED-ul. Când bateria slăbește, rămâne un singur mesaj scurt, nicio lumină,
iar Dusty rămâne parcat.

```found-in
Stații mici ca a ta măsoară vremea în toată lumea.
- ship: Cutii care plutesc pe ocean trimit prin radio cum e vremea, în fiecare oră.
- plant: Câmpul unui fermier poate avea o stație care spune când au nevoie plantele de apă.
- plane: Avioanele măsoară tot timpul aerul din jurul lor și trimit datele la sol.
```
