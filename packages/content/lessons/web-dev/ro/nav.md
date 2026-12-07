Intră în orice magazin sau deschide orice aplicație. Drumul prin ea e mereu în același loc: o bară de meniu sus, aceeași pe fiecare ecran, ca să nu te pierzi niciodată. Site-urile fac la fel, cu un **meniu** sus pe fiecare pagină.

## `<nav>`

Un meniu înseamnă câteva linkuri într-un element `<nav>`, de la **navigation**, adică navigare:

```html preview
<nav>
  <a href="index.html">Acasa</a>
  <a href="jocuri.html">Jocuri</a>
  <a href="membri.html">Membri</a>
</nav>
```

`<nav>` nu arată deosebit. Linkurile sunt inline, așa că stau unul lângă altul. Dar **înseamnă** „ăsta e drumul prin site”. Un screen reader poate sări direct la el sau poate sări peste el, la conținutul paginii.

Meniul merge chiar la începutul lui `<body>`, înainte de titlul paginii. Așa e primul lucru pe care îl găsesc vizitatorii.

## Același meniu pe fiecare pagină

Copiază același meniu pe fiecare pagină, ca să fie mereu în același loc. Se schimbă doar căile, pentru că fiecare pagină e în alt loc:

```html preview
<!-- pe jocuri/sah.html -->
<nav>
  <a href="../index.html">Acasa</a>
  <a href="../jocuri.html">Jocuri</a>
  <a href="../membri.html">Membri</a>
</nav>
```

Din folderul `jocuri`, fiecare link are nevoie mai întâi de un `../`.

O pagină poate avea în meniu un link spre ea însăși: pe pagina principală, Acasă duce la pagina principală. E normal și păstrează meniul la fel peste tot.

## Strică-l intenționat

Pune meniul la finalul paginii, nu sus. Tot merge, dar cine vrea altă pagină trebuie mai întâi să treacă prin tot. Acum copiază meniul paginii principale pe `jocuri/sah.html` fără `../`. Niciun link nu mai merge acolo. Încearcă, apoi repară.

---

## Misiune: Un meniu pe fiecare pagină

**Ce vei vedea**: sus pe fiecare pagină, înainte de titlul ei, același meniu:

```text
Home Crew
```

Site-ul tău are acum trei pagini: pagina principală, lista echipajului și pagina comandantei. Mutatul de la una la alta ar trebui să meargă la fel pe fiecare pagină.

- Fiecare dintre cele trei pagini începe cu un `<nav>`, chiar la începutul lui `<body>`.
- Fiecare meniu are un link spre pagina principală.
- Fiecare meniu are un link spre lista echipajului.
- Ambele linkuri merg de pe fiecare pagină.
