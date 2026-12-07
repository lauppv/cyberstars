Lumina unui telefon care se încarcă respiră: se aprinde, slăbește, se aprinde din nou, cât timp se încarcă telefonul. Un leagăn merge înainte și înapoi, înainte și înapoi. Unele mișcări nu se întâmplă o dată: continuă. Și o animație poate continua.

## De câte ori

Implicit, o animație rulează o dată. `animation-iteration-count` spune de câte ori rulează: un număr sau `infinite`, la nesfârșit:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .inima {
    display: inline-block;
    font-size: 3rem;
  }

  /* show */
  .inima {
    animation: bataie 1s infinite;
  }

  @keyframes bataie {
    from {
      transform: scale(1);
    }

    to {
      transform: scale(1.3);
    }
  }
  /* /show */
</style>
<p class="inima">❤</p>
```

Inima crește într-o secundă, apoi sare înapoi la mărimea ei și crește din nou, la nesfârșit. Pe scurt, `infinite` vine după timp: `animation: bataie 1s infinite`.

Saltul înapoi pare brusc: în fiecare secundă, inima trece dintr-odată de la mare la mică.

## Înainte și înapoi

`animation-direction: alternate` rulează animația într-un sens, apoi invers, apoi din nou înainte:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .inima {
    display: inline-block;
    font-size: 3rem;
  }

  /* show */
  .inima {
    animation: bataie 1s infinite alternate;
  }

  @keyframes bataie {
    from {
      transform: scale(1);
    }

    to {
      transform: scale(1.3);
    }
  }
  /* /show */
</style>
<p class="inima">❤</p>
```

Acum inima crește o secundă, apoi se micșorează o secundă, și tot așa: o bătaie blândă, fără salt. Fiecare sens durează cât animația, așa că o bătaie întreagă, dus și întors, durează două secunde.

## Folosește-o cu blândețe

Ceva care se mișcă tot timpul atrage privirea, iar și iar. E bine pentru un singur lucru mic care contează, ca un semn „în direct”. Pentru o pagină întreagă plină de lucruri care se mișcă, e obositor. Unii oameni chiar se simt rău de la mișcarea de pe ecran. Mai târziu în partea asta o vei opri pentru ei.

## Strică-l intenționat

Scrie `animation: bataie infinite 1s alternate;`, cu cuvintele în altă ordine. Merge în continuare: browserul știe care cuvânt ce e. Acum scrie `animation: bataie 1s infinte alternate;`, cu o literă lipsă. Browserul nu înțelege tot rândul, îl aruncă, iar inima stă pe loc. Când o animație nu pornește, citește-i rândul literă cu literă.

---

## Misiune: Un semn în direct care respiră

**Ce vei vedea**: eticheta LIVE trece de la complet vizibilă la slabă într-o secundă, apoi înapoi la complet vizibilă într-o secundă, iar și iar, cât timp e deschisă pagina de bord.

Eticheta LIVE apare o dată, apoi stă pe loc. Un semn în direct adevărat se mișcă blând tot timpul, ca echipajul să vadă repede că camera e pornită.

- Eticheta LIVE rulează o animație cât timp e deschisă pagina.
- În fiecare secundă, trece de la complet vizibilă la slabă, sau înapoi, fără să sară: o secundă în fiecare sens.
- Nu dispare niciodată de tot.
