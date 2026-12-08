Pune un deget pe o tastă de pe tastatura telefonului. Atingi tasta, dar atingi și tastatura, ecranul și telefonul. Un click pe o pagină e la fel: un click pe un buton e și un click pe tot ce e în jurul butonului.

## Un eveniment urcă prin părinți

Aici, un buton stă într-un paragraf, iar paragraful stă într-o cutie. Toate trei ascultă click-ul și fiecare își scrie numele:

```html preview
<div id="club">
  <p id="rand">Clubul de sah <button type="button" id="intra">Intra</button></p>
</div>
<p id="jurnal"></p>
<script>
  const jurnal = document.querySelector("#jurnal");

  document.querySelector("#intra").addEventListener("click", () => {
    jurnal.textContent = jurnal.textContent + "buton ";
  });
  document.querySelector("#rand").addEventListener("click", () => {
    jurnal.textContent = jurnal.textContent + "paragraf ";
  });
  document.querySelector("#club").addEventListener("click", () => {
    jurnal.textContent = jurnal.textContent + "cutie ";
  });
</script>
```

Dă click pe **Intra** și pagina spune:

```text
buton paragraf cutie
```

Un click, trei ascultători. Click-ul începe pe elementul pe care s-a dat click, butonul. Apoi urcă la părintele lui, paragraful, apoi la părintele părintelui, cutia, și tot așa în sus, până la pagină. Fiecare ascultător de pe drum rulează. Un balon urcă la fel prin apă, așa că asta se numește **bubbling** (de la „bubble”, balon).

Acum dă click pe cuvintele `Clubul de sah`, lângă buton. Pagina adaugă `paragraf cutie`: click-ul începe pe paragraf, așa că ascultătorul butonului nu rulează.

## Ținta rămâne aceeași

Pe drumul în sus, obiectul evenimentului nu se schimbă. În fiecare ascultător, `event.target` e tot elementul pe care s-a dat click primul:

```js
document.querySelector("#club").addEventListener("click", (event) => {
  console.log(event.target.textContent);
});
```

Dă click pe **Intra**, iar ascultătorul cutiei scrie în consolă:

```text
Intra
```

Ascultătorul e pe cutie, dar `event.target` e butonul.

## Un click oriunde în el

Bubbling-ul face un element întreg ușor de apăsat. Un ascultător pe rândul unui cântec aude click-urile pe tot ce e în el, inclusiv pe numele cântecului și pe numele trupei:

```html preview
<ul>
  <li class="cantec"><strong>Yellow Submarine</strong> de The Beatles</li>
  <li class="cantec"><strong>Dancing Queen</strong> de ABBA</li>
</ul>
<p>Acum canta: <span id="acum">nimic</span></p>
<script>
  const acum = document.querySelector("#acum");

  for (const cantec of document.querySelectorAll(".cantec")) {
    cantec.addEventListener("click", () => {
      acum.textContent = cantec.querySelector("strong").textContent;
    });
  }
</script>
```

Dă click pe `ABBA` și pagina spune `Acum canta: Dancing Queen`. Click-ul începe pe rândul însuși sau pe `<strong>`-ul din el și urcă oricum la ascultătorul rândului. Ascultătorul găsește numele cântecului în `cantec`, rândul pe care a fost adăugat.

## Strică-l intenționat

Citește în schimb numele din `event.target`:

```js
cantec.addEventListener("click", (event) => {
  acum.textContent = event.target.textContent;
});
```

Dă click pe `Dancing Queen`: merge. Dă click pe `de ABBA`: pagina spune `Acum canta: Dancing Queen de ABBA`, tot rândul. `event.target` e orice s-a apăsat în rând, așa că se schimbă după locul unde ajunge click-ul. Ca să lucrezi cu elementul care are ascultătorul, folosește propria ta variabilă, `cantec`.

---

## Misiune: Următorul de citit

**Ce vei vedea**: dă click oriunde pe cardul ecluzei, iar deasupra listei pagina spune:

```text
Next to read: The Airlock
```

Cititorii vor să aleagă pagina pe care o citesc în continuare dând click pe cardul ei, fără să trebuiască să nimerească un titlu mic.

- Deasupra listei, un element cu id-ul `picked` conține titlul ultimului card pe care s-a dat click.
- Conține doar titlul: cuvinte ca `Next to read:` merg în afara lui.
- Un click oriunde pe un card îl alege: pe titlul lui, pe textul lui sau pe cardul însuși.
- Titlul vine din cardul de pe pagină, așa că merge și un card nou, cu alt titlu.

`event.target` e ce s-a apăsat în card, nu mereu cardul.
