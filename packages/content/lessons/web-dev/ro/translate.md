Ridici puțin o carte de pe raft ca să-i citești titlul. Cartea se mișcă, dar golul pe care îl lasă rămâne cât cartea, iar celelalte cărți nu se mișcă deloc. CSS poate muta o cutie la fel: se vede în altă parte, iar pagina îi păstrează locul.

## `transform: translate()`

`transform` schimbă felul în care e desenată o cutie, fără să schimbe așezarea în pagină. `translate()` o mută: primul număr pe orizontală, al doilea în jos:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .carte {
    background-color: #1e3a5f;
    display: inline-block;
    padding: 24px 12px;
  }

  /* show */
  .aleasa {
    transform: translate(10px, -20px);
  }
  /* /show */
</style>
<p>
  <span class="carte">Matematica</span>
  <span class="carte aleasa">Desen</span>
  <span class="carte">Muzica</span>
</p>
```

Desen s-a mutat cu 10 pixeli la dreapta și cu 20 de pixeli în sus. Un număr cu minus înseamnă în sus, iar unul cu plus înseamnă în jos. Și uită-te la Matematica și Muzica: nu s-au mișcat deloc. Pagina păstrează în continuare vechiul loc al lui Desen.

Ca să muți într-o singură direcție, există `translateX()`, pe orizontală, și `translateY()`, în sus și în jos: `translateY(-20px)` înseamnă 20 de pixeli în sus.

## Mutare la hover, încet

`transform` se poate schimba încet cu o tranziție, ca o culoare. Un card care urcă puțin sub mouse pare ceva ce poți ridica:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .carte {
    background-color: #1e3a5f;
    display: inline-block;
    padding: 24px 12px;
  }

  /* show */
  .carte {
    transition: transform 0.3s ease-out;
  }

  .carte:hover {
    transform: translateY(-8px);
  }
  /* /show */
</style>
<p>
  <span class="carte">Matematica</span>
  <span class="carte">Desen</span>
  <span class="carte">Muzica</span>
</p>
```

Arată cu mouse-ul spre o carte: urcă, iar celelalte rămân unde sunt.

## De ce nu o margine?

Și o margine mută o cutie, dar schimbă așezarea în pagină: cutiile din jur îi fac loc sau se apropie. Dacă muți o cutie cu o margine la hover, sare tot rândul. `transform` mută doar desenul, așa că nimic altceva nu se mișcă, iar browserul o poate face foarte lin.

## Strică-l intenționat

Scrie două transformări în două reguli: `transform: translateY(-8px)` la hover și, undeva mai jos, `transform: none` pe aceeași cutie. Contează doar cea de mai jos, așa că cutia nu se mișcă niciodată. O cutie are o singură proprietate `transform`, cum are un singur `color`. Apoi scrie `translateY(8px)`, fără minus: cartea coboară, nu urcă.

---

## Misiune: Carduri pe care le poți ridica

**Ce vei vedea**: mută mouse-ul peste un card. Urcă 4 pixeli și își primește bordura galbenă. Cardurile din jurul lui rămân unde sunt.

Cardurile se aprind sub mouse. Echipajul ar vrea să și urce puțin, ca o carte de joc ridicată de pe masă.

- Cu mouse-ul peste el, fiecare card al paginii de bord urcă 4 pixeli.
- Coboară la loc când pleacă mouse-ul.
- Se mișcă încet, cu aceeași funcție de timp și aceeași așteptare ca bordura lui.
- Cardurile din jurul lui nu se mișcă.

O tranziție poate numi două proprietăți, cu o virgulă între ele.
