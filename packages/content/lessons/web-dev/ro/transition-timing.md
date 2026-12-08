O mașină nu trece de la 0 la 50 dintr-un salt. Pornește încet, merge mai repede și încetinește din nou înainte să se oprească la semafor. O minge pe care o arunci e cea mai rapidă când îți pleacă din mână. Mișcarea din viața reală își schimbă viteza, și o tranziție poate face la fel.

## Același timp, viteze diferite

O tranziție durează cât timp îi dai, dar nu trebuie să meargă tot timpul cu aceeași viteză. **Funcția de timp** (în engleză, timing function) spune cum se schimbă viteza. Iată patru bare care cresc fiecare în 2 secunde. Arată cu mouse-ul spre cutie ca să le pornești:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .bara {
    background-color: #ffd166;
    color: #0b1d3a;
    margin: 8px 0;
    padding: 4px;
    width: 90px;
  }

  /* show */
  .bara {
    transition: width 2s;
  }

  .cutie:hover .bara {
    width: 260px;
  }

  .linear {
    transition-timing-function: linear;
  }

  .ease-in {
    transition-timing-function: ease-in;
  }

  .ease-out {
    transition-timing-function: ease-out;
  }
  /* /show */
</style>
<div class="cutie">
  <p class="bara">ease</p>
  <p class="bara linear">linear</p>
  <p class="bara ease-in">ease-in</p>
  <p class="bara ease-out">ease-out</p>
</div>
```

Toate patru se termină în aceeași clipă, dar nu se mișcă la fel:

- `ease`, ce primești când nu scrii nimic: pornește încet, merge mai repede, încetinește la final.
- `linear`: aceeași viteză de la început până la final. Seamănă puțin cu o mașinărie.
- `ease-in`: pornește încet și merge tot mai repede, ca o mașină care pleacă de la semafor.
- `ease-out`: pornește repede și încetinește la final, ca o minge care se rostogolește până se oprește. Pare rapidă, pentru că schimbarea se vede imediat.

`ease-in-out` e ca `ease`: lent la ambele capete.

## O întârziere

Un al doilea timp într-o tranziție e o **întârziere**: cât așteaptă înainte să pornească.

```css
.cutie {
  transition: background-color 0.3s ease-out 0.1s;
}
```

Citește-o așa: culoarea fundalului se schimbă în 0.3 secunde, repede, apoi mai încet, după ce așteaptă 0.1 secunde. Primul timp e mereu cât durează, iar al doilea e cât așteaptă. O întârziere mică ține lucrurile liniștite când mouse-ul doar trece pe deasupra.

## Strică-l intenționat

Schimbă ordinea celor doi timpi: `transition: background-color 0.1s ease-out 0.3s`. Acum cutia așteaptă 0.3 secunde, apoi se schimbă foarte repede. Nimic nu te avertizează, pentru că amândoi sunt timpi buni. Când o tranziție pare că pornește greu și apoi sare, verifică ce timp vine primul.

---

## Misiune: Carduri mai liniștite

**Ce vei vedea**: bordura unui card așteaptă acum o zecime de secundă înainte să pornească, apoi vine repede și încetinește la final. Când mouse-ul doar trece repede peste un card, cardul abia se aprinde.

Când mouse-ul trece peste pagina de bord, fiecare card pe care îl atinge se aprinde o clipă. E prea agitat. Echipajul îl vrea mai liniștit.

- Bordura fiecărui card vine repede și încetinește la final.
- Așteaptă o zecime de secundă (0.1 secunde) înainte să înceapă să se schimbe.
- Cardurile primesc în continuare bordura cu mouse-ul peste ele.
