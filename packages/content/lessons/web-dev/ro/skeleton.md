Înainte să vină musafirii la cină, pui masa: o farfurie pentru fiecare, un pahar, o furculiță. Încă nu mănâncă nimeni, dar vezi deja câți vin și unde va sta fiecare. Când vine mâncarea, nu trebuie mutat nimic. Și o pagină poate pune masa, înainte să-i vină datele.

## Ce nu spune un spinner

Un spinner spune „așteaptă”. Nu spune ce vine sau cât de mult. Iar când cardurile ajung în sfârșit, pagina sare: textul de sub spinner e împins în jos, de multe ori exact când voiai să dai click pe el.

## Carduri schelet

Un **schelet** (în engleză, skeleton) e un bloc gri acolo unde va veni un card, mare cât cardul. N-are text, doar forma. Când ajung cardurile adevărate, iau locul scheletelor, iar pagina aproape nu se mișcă.

Scheletele sunt elemente simple, stilizate cu ce știi: o înălțime, un fundal, colțuri rotunde.

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  /* show */
  .stiri {
    list-style: none;
    padding: 0;
  }

  .skeleton {
    height: 64px;
    margin-bottom: 12px;
    border-radius: 8px;
    background-color: #1e3a5f;
  }
  /* /show */
</style>
<h1>Stiri de la scoala</h1>
<!-- show -->
<ul class="stiri">
  <li class="skeleton" aria-hidden="true"></li>
  <li class="skeleton" aria-hidden="true"></li>
  <li class="skeleton" aria-hidden="true"></li>
</ul>
<!-- /show -->
```

Ce vezi? Trei blocuri albastru închis cu colțuri rotunde, unul sub altul. Poți ghici deja că acolo vor veni trei carduri cu știri.

Scheletele sunt elemente de listă, pentru că știrile vor fi elemente de listă în aceeași listă. `list-style: none` și `padding: 0` scot bulinele și spațiul din stânga pe care îl are o listă. Un schelet e doar pentru ochi, așa că `aria-hidden="true"` ține un cititor de ecran departe de aceste elemente goale. `aria-busy`-ul listei îi spune deja unui cititor de ecran să aștepte.

## Strică-l intenționat

Scoate `height: 64px;`. Blocurile au dispărut: un element gol are 0px înălțime, pentru că nimic din el nu ocupă loc. Un schelet are nevoie de propria înălțime.

Apoi scrie `Loading...` în fiecare schelet. Acum pagina spune „Loading...” de trei ori, iar un schelet care vorbește nu mai e schelet. Rândul spinnerului o spune deja o dată.

---

## Misiune: Masa e pusă

**Ce vei vedea**: sub rândul de încărcare, trei blocuri gri cu colțuri rotunde, unul sub altul. Fiecare e lat cât lista și înalt cam cât un card de navă. Nu sunt buline și nici text în ele.

Trackerul arată un spinner, apoi o listă goală. Niște blocuri gri acolo unde vor veni cardurile navelor ar arăta ce e pe drum.

- În lista `ships`, adaugă cel puțin trei elemente de listă cu clasa `skeleton`.
- N-au text și le întâlnește doar ochiul.
- Fiecare e înalt de cel puțin 60px și lat cât lista.
- Fiecare are un fundal care iese în evidență față de al paginii, în culorile deschise și în cele închise.
- Lista nu arată buline.
