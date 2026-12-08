La un muzeu, un ghid nu spune doar „următorul tablou e pe undeva prin sala asta”. Te duce la el. Oamenii care folosesc o tastatură trec printr-o pagină câte un element pe rând, cu Tab. Când un click schimbă ceva în altă parte a paginii, un script le poate duce tastatura direct acolo.

## Focusul

**Focusul** e locul unde e tastatura: elementul pe care îl apasă Enter sau care primește literele pe care le scrii. Se vede ca un inel în jurul unui buton sau al unei căsuțe. Tab îl mută la elementul următor, iar Shift+Tab la cel dinainte.

Când un click schimbă pagina, focusul rămâne pe butonul pe care s-a dat click. Pentru cineva cu mouse, e în regulă: vede schimbarea și mută mouse-ul acolo. Pentru cineva cu tastatură sau cu un cititor de ecran, schimbarea s-a petrecut în altă parte și poate trebuie să apese Tab de multe ori ca s-o găsească.

## `focus()`

Metoda `focus()` a unui element mută focusul pe el:

```html preview
<button type="button" id="joc-nou">Joc nou</button>
<p>Numele tau: <input id="nume-jucator" /></p>
<script>
  document.querySelector("#joc-nou").addEventListener("click", () => {
    const casuta = document.querySelector("#nume-jucator");
    casuta.value = "";
    casuta.focus();
  });
</script>
```

Dă click pe „Joc nou”: căsuța se golește, iar focusul sare în ea, așa că îți poți scrie numele imediat, fără click și fără Tab. Încearcă doar cu tastatura: Tab până la buton, apasă Enter și scrie.

## Ce poate primi focusul

Butoanele, linkurile și căsuțele de formular pot primi singure focusul. Un paragraf sau un titlu nu poate: `focus()` pe ele nu face nimic. Așa că mută focusul pe ceva ce vizitatorul poate folosi în continuare: o căsuță de completat sau butonul care tocmai a fost ales.

## Strică-l intenționat

Uită parantezele: `casuta.focus;`. Nu se întâmplă nimic: metoda e numită, nu apelată, așa că focusul rămâne pe buton. Apoi apelează `focus()` înainte să golești căsuța și să schimbi pagina. Merge, dar un cititor de ecran poate citi întâi conținutul vechi. Mută focusul la final, când pagina e gata.

---

## Misiune: Unde merge tastatura

**Ce vei vedea**: cu tastatura, apasă „Forget my settings”. Inelul focusului sare pe butonul System. Adu setări cu tema Dark: inelul focusului e pe butonul Dark.

Pe pagina de setări, două butoane schimbă tema de departe: „Forget my settings” și „Use these settings”. Cu o tastatură, trebuie apoi să apeși Tab tot drumul înapoi în sus ca să vezi butoanele de temă.

- După un click pe `#reset-settings`, focusul e pe butonul System.
- După ce aduci setări cu `#import-button`, focusul e pe butonul temei pe care au ales-o.
- Merge doar cu tastatura, cu Enter pe butoanele acelea, ca și cu mouse-ul.

Mută focusul la final, când pagina arată setările noi.
