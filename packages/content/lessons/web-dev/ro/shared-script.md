O școală are un singur clopoțel pentru toate clasele. Când se schimbă ora pauzei, cineva schimbă clopoțelul o dată și fiecare clasă aude ora nouă. Paginile tale împart deja la fel o foaie de stil: `style.css`, scrisă o dată, folosită de fiecare pagină. Și un script poate fi împărțit.

## Un script, multe pagini

Site-ul unui club de jocuri are trei pagini: `index.html`, `jocuri.html` și `reguli.html`. Fiecare pagină încarcă același script, `club.js`, cu același tag:

```html
<script src="club.js" defer></script>
```

O pagină dintr-un folder, ca `membri/ioana.html`, găsește scriptul cu un folder mai sus:

```html
<script src="../club.js" defer></script>
```

Scriptul scrie știrile clubului în paragraful `#stiri`:

```html preview
<h1>Clubul de jocuri</h1>
<p id="stiri"></p>
<script>
  const stiri = document.querySelector("#stiri");
  stiri.textContent = "Urmatoarea seara de jocuri: vineri la 6";
</script>
```

Pagina spune `Urmatoarea seara de jocuri: vineri la 6`. Fiecare pagină care încarcă `club.js` și are un paragraf `#stiri` spune la fel. Când se schimbă data, schimbi un rând într-un singur fișier și fiecare pagină urmează.

## O pagină fără element

`reguli.html` încarcă `club.js` ca celelalte, dar n-are niciun paragraf `#stiri`. Acolo, `querySelector` nu găsește nimic și dă înapoi `null`. Deschide `reguli.html` și consola spune:

```text
TypeError: Cannot set properties of null (setting 'textContent')
```

`null` n-are `textContent`. Scriptul se oprește la rândul ăla, așa că pe pagina aia nu mai rulează niciun rând de după el. Un script pe care îl încarcă fiecare pagină dă de fiecare pagină, inclusiv de cele fără elementul lui.

## Verifică întâi

Verifică dacă elementul e acolo înainte să-l folosești:

```html preview
<h1>Clubul de jocuri</h1>
<p id="stiri"></p>
<script>
  const stiri = document.querySelector("#stiri");
  if (stiri) {
    stiri.textContent = "Urmatoarea seara de jocuri: vineri la 6";
  }
</script>
```

Pagina spune `Urmatoarea seara de jocuri: vineri la 6`, ca înainte. Acum șterge rândul `<p id="stiri"></p>` din codul de mai sus. Știrile au dispărut și nu apare nicio eroare. `null` contează ca fals, așa că pe o pagină fără `#stiri`, `if` sare peste blocul lui. Un element contează ca adevărat, așa că pe celelalte pagini știrile sunt scrise.

## Strică-l intenționat

În `membri/ioana.html`, uită `../`:

```html
<script src="club.js" defer></script>
```

Browserul caută `membri/club.js`, nu găsește un astfel de fișier și nu rulează nimic. Pagina nu arată nicio știre și nimic nu-ți spune de ce. Verifică drumul pe fiecare pagină dintr-un folder.

Acum o a doua greșeală. `jocuri.html` are propriul script, `jocuri.js`, care începe cu:

```js
const stiri = document.querySelector("#stiri-jocuri");
```

Și `club.js` face un `stiri`. Scripturile unei pagini își împart numele, așa că al doilea `const stiri` strică scriptul care vine ultimul:

```text
SyntaxError: Identifier 'stiri' has already been declared
```

Dă-le numelor din scriptul comun un cuvânt al lor, ca `stiriClub`, pe care nu-l folosește niciun alt script.

---

## Misiune: Un buton pentru meniu

**Ce vei vedea**: deschide orice pagină. În header, înaintea meniului, un buton spune `Menu`. Dă click pe el: linkurile meniului au dispărut. Încă un click: au revenit.

Pe un telefon, cele cinci linkuri ale meniului ocupă o mare parte din ecran. Un buton le poate ascunde și le poate arăta din nou. Fiecare pagină are nevoie de butonul ăla, așa că treaba lui merge într-un singur script, iar fiecare pagină îl încarcă. Site-ul tău are un fișier nou, gol, `menu.js`.

- Fiecare pagină a site-ului încarcă `menu.js`, inclusiv `people/vega.html`.
- Headerul fiecărei pagini are un buton cu id-ul `menu-button`, pe care scrie `Menu`, înaintea meniului.
- Pe fiecare pagină, un click pe buton ascunde meniul, `nav`-ul din header.
- Un al doilea click îl arată din nou.
- Scriptul propriu al paginii merge în continuare.
- O pagină care încarcă `menu.js`, dar n-are `#menu-button`, ca o ciornă de pagină pe care un autor o adaugă în wiki, nu arată nicio eroare.

`people/vega.html` e într-un folder, așa că drumul ei către `menu.js` începe cu `../`.
