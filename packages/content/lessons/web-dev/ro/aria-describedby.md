Unii oameni nu pot vedea ecranul, iar un **cititor de ecran** le citește pagina cu voce tare. Când intră într-o căsuță, spune eticheta ei: „Porecla, câmp de text”. Dar mesajul roșu de sub căsuță? Cititorul de ecran nu știe că ține de căsuță. Dacă pagina nu spune asta, mesajul rămâne mut, iar vizitatorul nu aude niciodată ce are de reparat.

## `aria-describedby`

Atributele al căror nume începe cu `aria-` sunt pentru cititoarele de ecran. Pagina arată la fel, dar cititorul de ecran spune mai mult. `aria-describedby` se pune pe căsuță. Valoarea lui e id-ul elementului care descrie căsuța:

```html
<label for="porecla">Porecla</label>
<input id="porecla" name="porecla" required aria-describedby="porecla-eroare" />
<p id="porecla-eroare"></p>
```

Acum, când vizitatorul intră în căsuță, cititorul de ecran îi citește eticheta, apoi textul din `#porecla-eroare`: „Porecla, câmp de text, O porecla nu are spatii”. Cât timp paragraful e gol, nu mai e nimic de citit.

Ca `for` de pe o etichetă, valoarea e un id fără `#`. Elementul trebuie să existe, cu exact id-ul ăsta.

## `aria-invalid`

`aria-invalid="true"` îi spune cititorului de ecran că în căsuță e un răspuns greșit: spune „nevalid” odată cu căsuța. Scriptul îl pune când scrie mesajul și îl pune înapoi pe `"false"` când scoate mesajul:

```html preview
<form id="inscriere">
  <label for="porecla">Porecla</label>
  <input id="porecla" name="porecla" required aria-describedby="porecla-eroare" />
  <p id="porecla-eroare"></p>
  <button type="submit">Intra</button>
</form>
<p id="bun-venit"></p>
<script>
  const porecla = document.querySelector("#porecla");
  const poreclaEroare = document.querySelector("#porecla-eroare");
  const bunVenit = document.querySelector("#bun-venit");

  document.querySelector("#inscriere").addEventListener("submit", (event) => {
    event.preventDefault();
    if (porecla.value.includes(" ")) {
      poreclaEroare.textContent = "O porecla nu are spatii";
      porecla.setAttribute("aria-invalid", "true");
      bunVenit.textContent = "";
    } else {
      poreclaEroare.textContent = "";
      porecla.setAttribute("aria-invalid", "false");
      bunVenit.textContent = `Bine ai venit, ${porecla.value}!`;
    }
  });
</script>
```

Pagina arată la fel ca înainte. Schimbarea e pentru ureche. Scrie `Racheta Mare` și dă click pe **Intra**. Un cititor de ecran din căsuță spune „Porecla, intrare nevalidă, O porecla nu are spatii”. Repar-o și dă click din nou: nici „nevalid”, nici mesaj.

`aria-describedby` stă tot timpul în HTML: doar arată spre paragraf. `aria-invalid` se schimbă odată cu răspunsul, așa că îl pune scriptul.

## Strică-l intenționat

Arată spre un id care nu există:

```html
<input id="porecla" name="porecla" required aria-describedby="porecla-mesaj" />
<p id="porecla-eroare"></p>
```

Pagina arată exact la fel și nicăieri nu apare vreo eroare. Dar cititorul de ecran caută `#porecla-mesaj`, nu găsește nimic și nu citește niciun mesaj. O greșeală pe care n-o vezi e tot o greșeală. Verifică dacă id-ul se potrivește, literă cu literă.

---

## Misiune: O eroare pe care o auzi

**Ce vei vedea**: rezervă cu un nume făcut doar din spații. Pe ecran, nimic nou: mesajul apare sub căsuța pentru nume, ca înainte. Un cititor de ecran din căsuța pentru nume spune acum ceva de felul „Full name, intrare nevalidă, Please write your name”.

Căsuța ta pentru nume are un mesaj lângă ea, `#passenger-error`. Dar un pasager cu un cititor de ecran nu-l aude niciodată.

- Căsuța pentru nume e descrisă de `#passenger-error`, tot timpul.
- Când apare mesajul, căsuța pentru nume e marcată ca greșită pentru un cititor de ecran.
- Când un pasager rezervă cu un nume adevărat, căsuța nu mai e marcată ca greșită.
- Nici când se deschide pagina nu e marcată ca greșită.
