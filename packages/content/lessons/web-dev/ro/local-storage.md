Un joc care îți uită nivelul de fiecare dată când îl închizi n-ar fi deloc distractiv. Jocurile bune salvează: le închizi, revii mâine și ești unde te-ai oprit. O pagină web uită totul când se reîncarcă, doar dacă nu salvează în browser ce contează.

## Totul o ia de la capăt

Variabilele trăiesc doar cât e deschisă pagina. Reîncarc-o, iar scriptul rulează din nou de la primul rând: fiecare variabilă pornește cu prima ei valoare. Tema aleasă de un vizitator acum un minut a dispărut.

## `localStorage`

`localStorage` e un mic depozit pe care browserul îl ține pentru fiecare site, chiar și după ce pagina e închisă sau calculatorul e oprit. Ține texte, fiecare sub un nume, numit **cheie**:

```js
localStorage.setItem("nivel", "7");
```

`setItem` salvează textul `"7"` sub cheia `"nivel"`. Dacă înainte a fost salvat ceva sub cheia aceea, e înlocuit.

`getItem` îl citește înapoi, pe pagina asta sau după orice reîncărcare:

```js
const nivel = localStorage.getItem("nivel");
console.log(nivel);
```

```text
7
```

## Încă nimic salvat

La prima vizită, nu s-a salvat nimic, iar `getItem` dă `null`:

```js
console.log(localStorage.getItem("porecla"));
```

```text
null
```

Așa că o pagină citește ce s-a salvat și își păstrează pornirea obișnuită când primește `null`:

```html preview
<button type="button" id="urca">Nivelul urmator</button>
<p id="afisat"></p>
<script>
  let nivel = 1;
  const salvat = localStorage.getItem("nivel");
  if (salvat !== null) {
    nivel = Number(salvat);
  }
  document.querySelector("#afisat").textContent = `Nivelul ${nivel}`;

  document.querySelector("#urca").addEventListener("click", () => {
    nivel = nivel + 1;
    localStorage.setItem("nivel", nivel);
    document.querySelector("#afisat").textContent = `Nivelul ${nivel}`;
  });
</script>
```

Dă click de câteva ori, apoi schimbă puțin codul ca previzualizarea să pornească din nou: nivelul e tot acolo. `localStorage` ține doar texte. Numărul devine text când e salvat, iar `Number` îl transformă înapoi.

## Doar în browserul ăsta

Ce salvează o pagină rămâne în browserul acela, pe dispozitivul acela. Deschide site-ul pe telefon și nu știe nimic despre alegerile de pe calculatorul tău. Și oricine poate vedea și șterge ce e în depozitul propriului browser, așa că nu ține niciodată acolo o parolă sau ceva secret.

## Strică-l intenționat

Citește valoarea salvată fără să verifici dacă e `null`: `nivel = Number(localStorage.getItem("nivel"))`. La prima vizită, `Number(null)` e 0, așa că jocul pornește de la nivelul 0. Cu un text e și mai rău: o temă `null` ar arăta „Theme: null”. Decide mereu ce primește o primă vizită.

---

## Misiune: Ține minte tema

**Ce vei vedea**: dă click pe Dark, apoi reîncarcă pagina. Spune tot `Theme: Dark`, cu butonul Dark apăsat.

Vizitatorii aleg o temă, reîncarcă pagina, iar alegerea lor a dispărut. Pagina de setări ar trebui s-o țină minte.

- De fiecare dată când e aleasă o temă, de la butonul ei sau aducând setări, e salvată în browser sub cheia `theme`.
- Când se deschide pagina, o temă salvată câștigă în fața butonului apăsat în HTML.
- Fără o temă salvată, pagina pornește ca înainte.

La prima vizită, `getItem` dă `null`.
