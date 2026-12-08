La școală, tabla e ștearsă după fiecare oră. Ce a scris profesorul a dispărut, iar ora următoare începe cu tabla goală. Avizierul de pe hol e altfel: foile de pe el rămân acolo tot anul. În JavaScript, o variabilă e ca una sau ca alta. Depinde de locul în care o faci.

## O variabilă trăiește în blocul ei

O pereche de acolade, `{` și `}`, face un **bloc**: pașii unui `if`, ai unei bucle, ai unei funcții. O variabilă făcută cu `let` sau `const` într-un bloc trăiește doar în blocul ăla. Locul ăla e **domeniul** (în engleză, **scope**) variabilei.

```js
const puncte = 7;

if (puncte > 5) {
  const mesaj = "Bine jucat!";
  console.log(mesaj);
}

console.log(mesaj);
```

```text
Bine jucat!
ReferenceError: mesaj is not defined
```

În bloc, `mesaj` merge. După `}`, nu mai există, așa că ultimul rând se oprește cu o eroare.

## Dinăuntru se vede afară

Invers merge. Un bloc vede variabilele făcute în jurul lui:

```js
const echipa = "Leii";
const goluri = 3;

if (goluri > 2) {
  console.log(`Ce meci, ${echipa}!`);
}
```

```text
Ce meci, Leii!
```

Dinăuntru se vede afară. Din afară nu se vede înăuntru.

## Blocul unui ascultător o ia de la capăt la fiecare click

Și pașii unui ascultător sunt un bloc. La fiecare click, rulează din nou de la primul rând. Așa că o variabilă făcută înăuntru o ia de la capăt de fiecare dată, ca tabla. O valoare care trebuie să rămână de la un click la altul merge afară, ca avizierul:

```html preview
<button type="button" id="gol">Gol!</button>
<p id="goluri">Goluri: 0</p>
<script>
  const randGoluri = document.querySelector("#goluri");
  let goluri = 0;

  document.querySelector("#gol").addEventListener("click", () => {
    goluri = goluri + 1;
    randGoluri.textContent = `Goluri: ${goluri}`;
  });
</script>
```

Dă click de trei ori pe **Gol!**. Pagina spune `Goluri: 1`, apoi `Goluri: 2`, apoi `Goluri: 3`. `goluri` e făcută o singură dată, când se deschide pagina, iar fiecare click adună la aceeași variabilă. E `let total = 0` dinaintea buclei, pe care îl știi de la adunări.

## Strică-l intenționat

Mută `let goluri = 0;` în ascultător:

```js
document.querySelector("#gol").addEventListener("click", () => {
  let goluri = 0;
  goluri = goluri + 1;
  randGoluri.textContent = `Goluri: ${goluri}`;
});
```

Dă click de trei ori: pagina spune `Goluri: 1` și din nou `Goluri: 1`. Nicio eroare. Fiecare click face un `goluri` nou, la 0, și adună unu, iar variabila dispare la `}`. Dacă un număr nu trece niciodată de 1, uită-te unde e făcută variabila lui.

---

## Misiune: Numără mulțumirile

**Ce vei vedea**: sub mesaj, pagina spune `Thanks: 0`. Dă click de trei ori pe **Thank the writers** și spune:

```text
Thanks: 3
```

Butonul de mulțumire spune mulțumesc, dar nimeni nu știe câte mulțumiri au primit autorii.

- Un element cu id-ul `thanks-count` spune `Thanks: 0` când se deschide pagina.
- Fiecare click pe `#thank` adună unu: `Thanks: 1`, `Thanks: 2` și așa mai departe, pentru fiecare click.
- Mesajul spune în continuare mulțumesc după fiecare click.
