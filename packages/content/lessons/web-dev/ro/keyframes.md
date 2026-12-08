Un flip book e un carnețel cu un desen pe fiecare pagină. Răsfoiește-l repede și desenul se mișcă. Desenezi doar unele pagini, momentele importante, iar mișcarea se petrece între ele. O animație CSS merge la fel: scrii momentele cheie, iar browserul desenează tot ce e între ele.

## Tranzițiile au nevoie de o schimbare

O tranziție rulează când un stil **se schimbă**: ajunge mouse-ul, se adaugă o clasă. Fără o schimbare, nu se mișcă nimic. Ca ceva să se miște singur, când se deschide pagina, ai nevoie de o **animație**.

## `@keyframes`

`@keyframes` descrie o animație o singură dată, cu un nume ales de tine. În ea, `from` e cum pornește elementul, iar `to` e cum se termină:

```css
@keyframes intrare-lina {
  from {
    transform: translateX(-100px);
  }

  to {
    transform: translateX(0);
  }
}
```

Asta e doar descrierea, ca un flip book pe raft. Încă nu se mișcă nimic.

## `animation`

`animation` o rulează pe un element: numele cadrelor cheie și cât durează:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  /* show */
  .anunt {
    background-color: #1e3a5f;
    padding: 16px;
    animation: intrare-lina 1s;
  }

  @keyframes intrare-lina {
    from {
      transform: translateX(-100px);
      opacity: 0;
    }

    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  /* /show */
</style>
<p class="anunt">Luni scoala e inchisa!</p>
```

Când se deschide pagina, anunțul vine din stânga, de la deloc vizibil la complet vizibil, într-o secundă. Schimbă puțin codul și rulează din nou, pentru că previzualizarea deschide din nou pagina.

Între `from` și `to` poți adăuga mai multe momente cu procente: `50% { opacity: 0.5; }` e la jumătatea drumului. `from` e la fel ca `0%`, iar `to` e la fel ca `100%`.

După ultimul ei moment, animația s-a terminat, iar elementul revine la propriile stiluri. De asta `to` de aici e la fel cu felul în care arată `.anunt` oricum: finalul animației și elementul se potrivesc.

## Strică-l intenționat

Scrie numele diferit în cele două locuri: `animation: intrarelina 1s;` cu `@keyframes intrare-lina`. Nu se mișcă nimic și nimic nu-ți spune de ce. Browserul caută cadre cheie numite `intrarelina`, nu găsește niciunele și nu face nimic. Numele trebuie să se potrivească exact, cu liniuță. Apoi lasă deoparte timpul: `animation: intrare-lina;`. Animația durează 0 secunde, așa că nu o vezi niciodată.

---

## Misiune: În direct!

**Ce vei vedea**: sub titlul panoului camerei de pe rampă, o etichetă mică roșie pe care scrie `LIVE`. Când se deschide pagina de bord, eticheta apare încet, de la deloc vizibilă la complet vizibilă, într-o secundă. Apoi rămâne.

Camera de pe rampă arată în direct rampa de lansare. O etichetă mică roșie LIVE lângă ea ar trebui să spună asta și să atragă privirea când se deschide pagina.

- Sub titlul panoului camerei de pe rampă, înaintea camerei, adaugă un element cu clasa `live` care spune `LIVE`.
- Textul lui se citește ușor pe fundalul lui.
- Când se deschide pagina, o animație a ta îl face să apară încet, de la deloc vizibil la complet vizibil, într-o secundă.
- După animație, eticheta rămâne complet vizibilă.
