```message
Omar: Eu am harta pe perete, iar Dusty are roți. Azi conduc eu!
Ines: Atunci Dusty trebuie să te înțeleagă. Și trebuie să fie mai deștept decât tine, când îl conduci într-o stâncă.
```

Omar își trimite traseul ca pe o listă de ordine. Dusty le parcurge unul câte unul și spune după
fiecare cum a mers.

Harta lui Omar nu e perfectă. Uneori e o stâncă acolo unde el nu vede nimic. Așa că Dusty trebuie să
țină ochii deschiși, chiar și când baza spune „mergi”.

---

## Misiune: Traseul lui Omar

Dusty înțelege ordinele astea, câte unul pe fiecare rând:

- `DRIVE` și un număr de la **1 la 300**: atâția centimetri înainte
- `TURN` și un număr de la **-180 la 180**, dar nu 0: atâtea grade pe loc, spre dreapta dacă e peste
  zero

După fiecare ordin vine exact un răspuns:

- `OK` când e terminat
- `BLOCKED` când pe drum a apărut o stâncă la mai puțin de **40 de centimetri** în față. Dusty se
  oprește imediat, iar restul ordinului e uitat.
- `ERROR` când Dusty nu înțelege ordinul. Atunci nu se mișcă nimic.

Ordinele pot veni și în timp ce Dusty încă merge. În prima secundă stă pe loc, ca să poți măsura
deriva.

**Rezultat așteptat**

Dusty parcurge traseul lui Omar și nu crede pe cuvânt că drumul e liber.

```found-in
Oamenii de departe dau ordinele, iar mașina are grijă pe unde calcă.
- drone: O dronă se oprește în fața unui perete, chiar dacă împingi maneta înainte.
- tractor: Un fermier își trimite tractorul la lucru de pe telefon, iar el se oprește când îi stă cineva în cale.
- robot: Roboții care inspectează țevile de sub stradă sunt conduși dintr-o dubă, de deasupra.
```
