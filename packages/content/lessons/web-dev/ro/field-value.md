Într-o cafenea, îi spui omului de la tejghea cum te cheamă, iar el îți scrie numele pe pahar. Citește ce ai spus și scrie în altă parte. Un script poate face la fel cu un formular: citește ce a scris vizitatorul într-o căsuță și scrie pe pagină.

## `.value`: ce e acum într-o căsuță

Fiecare căsuță are un `value`: textul care e în ea chiar acum. Un script îl citește cu `.value`:

```html preview
<label for="porecla">Porecla</label>
<input id="porecla" />
<button type="button" id="salut">Spune salut</button>
<p id="raspuns"></p>
<script>
  const porecla = document.querySelector("#porecla");
  const raspuns = document.querySelector("#raspuns");

  document.querySelector("#salut").addEventListener("click", () => {
    raspuns.textContent = `Salut, ${porecla.value}!`;
  });
</script>
```

Scrie `Racheta` în căsuță și dă click pe **Spune salut**. Paragraful spune:

```text
Salut, Racheta!
```

Acum scrie în schimb `Cometa` și dă click din nou. Paragraful spune `Salut, Cometa!`. Fiecare click citește din nou căsuța, așa că primește mereu ce e în ea în momentul acela.

O căsuță nu are text între două tag-uri, cum are un paragraf. Așa că `textContent` nu ajută aici. Ce scrie vizitatorul e păstrat în `value`-ul căsuței.

## Contează când îl citești

Aici, scriptul citește căsuța când se deschide pagina și păstrează textul într-o variabilă:

```html preview
<label for="porecla">Porecla</label>
<input id="porecla" />
<button type="button" id="salut">Spune salut</button>
<p id="raspuns"></p>
<script>
  const scris = document.querySelector("#porecla").value;
  const raspuns = document.querySelector("#raspuns");

  document.querySelector("#salut").addEventListener("click", () => {
    raspuns.textContent = `Salut, ${scris}!`;
  });
</script>
```

Scrie `Racheta` și dă click:

```text
Salut, !
```

Când s-a deschis pagina, căsuța era goală, așa că `scris` ține un text gol. Ce scrii mai târziu nu schimbă variabila. Citește `.value` în funcția click-ului, după ce a scris vizitatorul.

## Strică-l intenționat

Folosește `textContent` pe căsuță:

```js
raspuns.textContent = `Salut, ${porecla.textContent}!`;
```

Scrie `Racheta` și dă click: paragraful spune din nou `Salut, !`. Nicio eroare. Căsuța nu are text între tag-uri, așa că `textContent`-ul ei e mereu gol. Pentru o căsuță, folosește `.value`.

---

## Misiune: Tichetul de îmbarcare

**Ce vei vedea**: sub formular, un mic tichet de îmbarcare cu un titlu, un rând pentru pasager și un buton. Scrie `Ida Moreau` în căsuța pentru nume și dă click pe **Show my pass**. Acum tichetul spune ceva de genul:

```text
Your boarding pass
Passenger: Ida Moreau
```

Formularul tău de rezervare e gata, dar `boarding.html` încă nu are un script. Editorul are un fișier nou și gol pentru el: `boarding.js`.

- `boarding.html` încarcă `boarding.js` din head, cu `defer`, cum își încarcă și celelalte pagini scripturile.
- Sub formular, adaugă un buton cu id-ul `show-pass`, care spune `Show my pass`.
- Un click pe butonul ăsta nu trimite niciodată formularul.
- Un click pe el scrie ce e în căsuța pentru nume într-un element cu id-ul `pass-name`.
- Elementul ăsta ține doar numele: cuvinte ca `Passenger:` stau în afara lui.
- Scrie alt nume și dă click din nou: tichetul arată noul nume.
