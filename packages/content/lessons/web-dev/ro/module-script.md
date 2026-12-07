Într-un apartament împărțit cu alții, tot ce e în bucătărie e al tuturor. Pune un tort în frigider și cineva îl mănâncă: de unde să știe că era al tău? Camera ta e altfel: ce e în ea rămâne al tău, dacă nu-l dai cuiva. Până acum, scripturile unei pagini au stat în bucătăria comună.

## Fiecare script împarte totul

O pagină încarcă mai multe scripturi: `theme.js`, `menu.js`, `tracker.js`. Fiecare nume pe care un script îl face sus, un `const` sau o `function`, e comun cu toate celelalte. Dacă și `menu.js`, și `tracker.js` ar avea un `const list`, al doilea s-ar strica cu o eroare: `list` a fost deja declarat.

Cu cât crește site-ul, cu atât e mai greu de evitat. Iar orice script poate apela orice funcție a altuia, chiar și din greșeală.

## `type="module"`

Un **modul** e un script cu camera lui. Încarcă-l cu `type="module"`:

```html
<script type="module" src="tracker.js"></script>
```

- Tot ce face modulul rămâne în el. Alt script nu vede `loadShips` și poate avea propriul `loadShips` fără vreo ciocnire.
- Un modul așteaptă să fie citită pagina, ca `defer`, așa că nu-ți trebuie `defer`.
- Codul lui rulează mai strict: câteva greșeli vechi, ca folosirea unei variabile pe care n-ai făcut-o niciodată, devin erori pe care le poți vedea.

Altceva nu se schimbă: codul modulului rulează ca înainte.

```html preview
<p id="nota">Astept...</p>
<script type="module">
  const nota = document.querySelector("#nota");
  nota.textContent = "Un modul a scris asta";
</script>
<script>
  console.log(typeof nota);
</script>
```

Pagina spune „Un modul a scris asta”, iar consola spune `undefined`: scriptul obișnuit nu vede `nota`.

## Strică-l intenționat

Scrie `type="modul"`, cu o greșeală. Browserul nu știe tipul ăsta, așa că sare peste script fără un cuvânt: pagina nu face nimic. Apoi încarcă `tracker.js` ca modul și apelează `loadShips()` din alt script. Primești `loadShips is not defined`, pentru că rămâne în modulul lui.

---

## Misiune: O cameră doar a lui

**Ce vei vedea**: trackerul merge exact ca înainte. Un test care caută `loadShips` din alt script nu găsește nimic, iar consola arată `test: loadShips is inside tracker.js`.

Scriptul trackerului e cel mai mare de pe site. Ar trebui să-și țină numele pentru el.

- `tracker.html` încarcă `tracker.js` ca modul.
- Trackerul merge ca înainte: cardurile lui, rândurile lui, panoul echipajului.

Un modul așteaptă singur pagina.
