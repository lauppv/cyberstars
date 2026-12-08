Uită-te noaptea la un drum ud când trece o mașină: o bandă de lumină se mișcă pe el și știi că acolo se mișcă ceva. Cardurile schelet din multe aplicații fac la fel. O lumină blândă trece peste blocurile gri, ca să nu pară înghețate. Spune: „e viu, cardurile sunt pe drum.” Lumina asta care se mișcă se numește **shimmer**.

## Un gradient ca lumină

O bandă de lumină e un gradient care merge de la nimic, la puțin alb, înapoi la nimic. `transparent` e o culoare prin care se vede, așa că griul blocului apare de ambele părți:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  /* show */
  .bloc {
    height: 64px;
    border-radius: 8px;
    background-color: #1e3a5f;
    background-image: linear-gradient(90deg, transparent, rgb(255, 255, 255, 0.25), transparent);
  }
  /* /show */
</style>
<div class="bloc"></div>
```

Ce vezi? Un bloc albastru închis, mai deschis la mijloc. Gradientul stă deasupra culorii de fundal.

## Fă lumina să se miște

O lumină care stă pe loc nu e mare lucru. Ca s-o miști, îți mai trebuie două proprietăți:

- `background-size: 200% 100%` face gradientul de două ori mai lat decât blocul, așa că se vede doar o parte din el o dată.
- `background-position` spune unde stă gradientul. O animație îl poate schimba, ca pe orice alt număr.

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  /* show */
  .bloc {
    height: 64px;
    border-radius: 8px;
    background-color: #1e3a5f;
    background-image: linear-gradient(90deg, transparent, rgb(255, 255, 255, 0.25), transparent);
    background-size: 200% 100%;
    background-repeat: no-repeat;
    animation: lumina 1.5s linear infinite;
  }

  @keyframes lumina {
    from {
      background-position: 200% 0;
    }

    to {
      background-position: -100% 0;
    }
  }
  /* /show */
</style>
<div class="bloc"></div>
```

Acum lumina trece peste bloc, de la stânga la dreapta, la fiecare secundă și jumătate. `background-repeat: no-repeat` oprește gradientul să se repete, așa că e o singură bandă. Cele două numere de după `background-position` sunt stânga și sus: aici se schimbă doar primul.

Și lumina care se mișcă e tot mișcare. Un vizitator care a cerut mai puțină mișcare primește blocurile gri fără ea, ca la spinner.

## Strică-l intenționat

Scoate `background-size: 200% 100%;`. Animația rulează, dar nu vezi nimic mișcându-se: un gradient lat cât blocul îl umple exact și nu e loc să-l muți. Apoi scoate `background-repeat: no-repeat;`: două benzi vin una după alta, pentru că gradientul se repetă.

---

## Misiune: Vii cât așteaptă

**Ce vei vedea**: o bandă blândă, mai deschisă, trece peste fiecare card schelet, iar și iar, la nesfârșit. Cardurile sunt tot blocuri gri.

Cardurile schelet ale trackerului stau pe loc. O lumină care trece peste ele ar arăta că pagina e vie.

- Fiecare card schelet are un gradient pe fundal.
- O animație îl mută peste card, întruna, la nesfârșit.
- Cardurile sunt tot înalte de cel puțin 60px, cu un fundal care iese în evidență față de al paginii.
- Lumina stă pe loc pentru un vizitator care cere mai puțină mișcare: pe dispozitivul lui sau cu Less pe pagina de setări.

Un gradient lat cât cardul n-are loc să se miște.
