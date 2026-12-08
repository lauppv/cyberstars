Într-un teatru, aceeași scenă e o plajă însorită în prima parte și o pădure întunecată în a doua. Nimeni nu construiește o scenă nouă. Schimbă luminile și pictura din spate, iar tot ce e pe scenă arată altfel. Proprietățile personalizate lasă o pagină să-și schimbe tot aspectul la fel.

## Proprietățile personalizate urmează cascada

O proprietate personalizată e o proprietate ca oricare alta: o regulă de mai jos sau una mai puternică îi poate da altă valoare. Atunci tot ce o folosește, prin `var()`, ia valoarea nouă:

```css preview
<style>
  /* show */
  html {
    --bg: #1d1d2b;
    --fg: #f5f5ff;
  }

  html.insorit {
    --bg: #fff6d6;
    --fg: #3b2a00;
  }
  /* /show */

  body {
    background-color: var(--bg);
    color: var(--fg);
    font-family: Verdana, sans-serif;
  }
</style>
<p>In seara asta e luna plina.</p>
```

Pagina e întunecată, pentru că `<html>` n-are nicio clasă. Acum adaugă-i clasa în HTML, `<html class="insorit">`, și uită-te din nou: pagina se face galbenă, iar textul maro închis.

`html.insorit` alege elementul `html` când are clasa `insorit`. E mai specific decât `html` singur, așa că valorile lui câștigă. `body` nu s-a schimbat deloc: spune tot `var(--bg)`, iar `--bg` ține acum altă culoare.

## O clasă pentru tot site-ul

Asta e o **temă**: o clasă care dă o valoare nouă fiecărei proprietăți personalizate. Cu culorile unui site întreg în proprietăți personalizate, o clasă schimbă fiecare pagină, fiecare card, fiecare titlu. Nu atingi niciodată regulile care le folosesc.

O temă ar trebui să schimbe fiecare culoare care merge împreună cu altele. Dacă fundalul se face deschis, textul trebuie să se facă închis, altfel nu-l poate citi nimeni.

## Strică-l intenționat

Pune clasa pe `<body>` în schimb: `<body class="insorit">`, cu regula tot `html.insorit`. Nu se schimbă nimic: regula caută un `html` cu clasa, iar el nu există. Ține clasa temei și regula ei pe același element. Pentru o pagină întreagă, ăsta e `html`, care ține tot restul.

Apoi uită `--fg` în regula însorită: o pagină galben deschis, cu vechiul text deschis pe ea. Abia mai poți citi un cuvânt.

---

## Misiune: O temă deschisă

**Ce vei vedea**: cu `<html lang="en" class="light">`, pagina de bord are un fundal pal cu text închis, carduri albe, un titlu portocaliu închis și titluri albastre. Fără clasă, site-ul e întunecat ca înainte.

Unii vizitatori citesc greu site-ul întunecat la lumina zilei. Site-ul primește o temă deschisă, gata ca pagina de setări s-o pornească mai târziu.

- Când `<html>` are clasa `light`, cele șase culori primesc valori deschise, alese de tine.
- Asta înseamnă un fundal deschis al paginii cu text închis și carduri al căror fundal iese în evidență față de pagină.
- În tema deschisă, următoarele se citesc ușor, cu un contrast de cel puțin 4.5: fiecare paragraf din partea principală a paginii de bord și a paginii de setări, titlurile cele mai mari de pe fiecare pagină, titlurile din partea principală, numerele cardurilor și butoanele de temă.
- Fără clasă, site-ul rămâne întunecat.

O temă deschisă dă o valoare nouă fiecăreia dintre cele șase proprietăți personalizate, și galbenului.
