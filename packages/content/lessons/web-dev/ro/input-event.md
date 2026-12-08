Când scrii un mesaj pe unele telefoane, un mic numărător arată câte litere mai ai: 160, 159, 158... Se schimbă la fiecare literă și nu apeși niciodată vreun buton pentru asta. Și o pagină poate reacționa în timp ce scrie vizitatorul.

## Evenimentul `input`

Evenimentul `input` se întâmplă de fiecare dată când se schimbă ce e într-o căsuță: o literă scrisă, o literă ștearsă, un cuvânt lipit.

```html preview
<label for="porecla">Porecla</label>
<input id="porecla" />
<p>Insigna ta: <span id="insigna"></span></p>
<script>
  const porecla = document.querySelector("#porecla");
  const insigna = document.querySelector("#insigna");

  porecla.addEventListener("input", () => {
    insigna.textContent = porecla.value.toUpperCase();
  });
</script>
```

Scrie încet `racheta`. Insigna te urmează, literă cu literă: `R`, `RA`, `RAC`... până spune `RACHETA`. Șterge o literă și o pierde și insigna. Nu există niciun buton: fiecare schimbare e un eveniment.

## Cum numeri ce a rămas

Același eveniment poate număra. `length` dă numărul de caractere dintr-un text, inclusiv spațiile:

```html preview
<label for="mesaj">Mesaj pentru echipa (cel mult 50 de caractere)</label>
<textarea id="mesaj" rows="3" maxlength="50"></textarea>
<p id="ramase">50 de caractere ramase</p>
<script>
  const mesaj = document.querySelector("#mesaj");
  const ramase = document.querySelector("#ramase");

  mesaj.addEventListener("input", () => {
    ramase.textContent = `${50 - mesaj.value.length} de caractere ramase`;
  });
</script>
```

Scrie `Ne vedem la sase`. Rândul de sub căsuță spune:

```text
34 de caractere ramase
```

`Ne vedem la sase` are 16 caractere, cu cele trei spații ale lui, iar 50 - 16 face 34.

## Strică-l intenționat

Ascultă `"change"` în loc de `"input"`:

```js
mesaj.addEventListener("change", () => {
  ramase.textContent = `${50 - mesaj.value.length} de caractere ramase`;
});
```

Scrie în căsuță: numărătorul nu se schimbă. Dă click în afara căsuței: acum se schimbă, dintr-odată. La o căsuță în care scrii, `change` se întâmplă doar când o părăsești. Vei folosi `change` în lecția următoare, unde se potrivește mai bine.

---

## Misiune: Un tichet care te urmează

**Ce vei vedea**: scrie `Ida` în căsuța pentru nume, iar tichetul spune deja `Passenger: Ida`. Continuă să scrii și te urmează până la `Ida Moreau`. Sub căsuța pentru note, un rând spune:

```text
200 characters left
```

Scrie `Vegan meal` în note și spune `190 characters left`.

Tichetul tău arată numele doar după un click pe **Show my pass**. Căsuța pentru note primește până la 200 de caractere, dar pasagerul nu vede câte au mai rămas.

- `#pass-name` urmează căsuța pentru nume cât timp scrie pasagerul, fără niciun click.
- Poți scoate butonul **Show my pass**: nu mai are nicio treabă.
- Sub căsuța pentru note, un element cu id-ul `notes-left` spune `200 characters left` când se deschide pagina.
- Fiecare schimbare din căsuța pentru note îl schimbă, de exemplu `190 characters left` după `Vegan meal`.

Și spațiile sunt caractere.
