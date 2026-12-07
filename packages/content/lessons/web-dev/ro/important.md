Imaginează-ți un profesor care încheie fiecare instrucțiune cu „și asta e regula CEA MAI importantă”. După o săptămână, nimic nu mai e mai important decât altceva. Și nimeni nu poate schimba o regulă fără să strige și mai tare. CSS-ul are un fel de a striga și face exact asta.

## `!important`

`!important` după o valoare face declarația aceea să câștige în fața oricărei reguli normale, oricare le-ar fi scorul și ordinea:

```css preview
<style>
  /* show */
  p {
    color: gray !important;
  }

  .sfat {
    color: darkgreen;
  }
  /* /show */
</style>
<p>Clubul se intalneste martea.</p>
<p class="sfat">Adu apa la fiecare joc.</p>
```

Un paragraf cu clasa `sfat` ar trebui să fie verde închis, pentru că `.sfat` are un scor mai mare. Dar `gray !important` câștigă oricum. Ocolește tot sistemul de scoruri.

## De ce să nu-l folosești

Pare o reparație rapidă: „nu merge, adaug `!important`”. Dar data viitoare când vrei să schimbi culoarea aceea, o regulă normală nu poate. Ai nevoie de alt `!important`, cu un scor mai mare. Curând, foaia ta de stil e numai strigăte și nimeni nu mai știe ce regulă merge de fapt.

Când o regulă nu câștigă, află de ce: o clasă lipsă, un scor prea mic, o regulă mai jos. Repară asta în schimb. Inspect îți arată ce regulă a câștigat și ce reguli sunt tăiate cu o linie.

Uneori vei găsi `!important` în foile de stil ale altora. Când îți strică pagina, cea mai bună reparație e de obicei să-l scoți.

## Strică-l intenționat

Adaugă `!important` la una dintre regulile tale. Apoi încearcă să o învingi cu o regulă mai specifică. Nu merge nimic până nu adaugi `!important` și acolo. Asta e capcana.

---

## Misiune: Foaia de stil a avizierului

**Ce vei vedea**: după ce legi `board.css`, caption-ul tabelului zborurilor e cu italic, iar paragrafele tale își păstrează culoarea lor deschisă.

Echipa de anunțuri a stației a trimis o mică foaie de stil, `board.css`, pentru pagina orarului. Pune caption-ul tabelului zborurilor cu italic. Are și o regulă care strigă și face fiecare paragraf gri.

- `schedule.html` leagă `board.css`, după `style.css`.
- Caption-ul tabelului zborurilor e cu italic, din `board.css`.
- Fiecare paragraf are un contrast de cel puțin 4.5:1.
- Nicio regulă de-a ta nu folosește `!important`.

Cea mai bună reparație pentru o regulă care strigă e în fișierul care strigă.
