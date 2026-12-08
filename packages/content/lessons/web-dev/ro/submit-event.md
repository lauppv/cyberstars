Înainte să pui o scrisoare în cutia poștală, te mai uiți o dată la ea: e bună adresa? Și un formular are un moment de felul ăsta. Chiar înainte să plece, pagina mai poate face ceva.

## Evenimentul `submit`

Când un formular e trimis, primește un eveniment `submit`, chiar înainte să plece. Îl asculți pe formular:

```html preview
<form id="inscriere">
  <label for="porecla">Porecla</label>
  <input id="porecla" name="porecla" required />
  <button type="submit">Intra</button>
</form>
<p id="nota"></p>
<script>
  const porecla = document.querySelector("#porecla");
  const nota = document.querySelector("#nota");

  document.querySelector("#inscriere").addEventListener("submit", () => {
    nota.textContent = `Trimit formularul pentru ${porecla.value}...`;
  });
</script>
```

Scrie `Racheta` și dă click pe **Intra**. Pagina spune `Trimit formularul pentru Racheta...`, iar rândul de sub ea spune:

```text
Formularul a fost trimis: porecla=Racheta
```

Întâi a rulat scriptul, apoi formularul a fost trimis ca de obicei. Pe un site adevărat, browserul ar părăsi acum pagina și ar arăta răspunsul serverului. În previzualizare pagina rămâne, așa că le vezi pe amândouă.

## Doar un formular care e trimis

Golește căsuța și dă click din nou pe **Intra**. Browserul își arată mesajul lui: căsuța e obligatorie. Formularul nu e trimis, așa că nu e niciun eveniment `submit`, iar pagina nu spune nimic nou.

Un formular poate fi trimis în mai multe feluri: un click pe butonul lui sau Enter într-una dintre căsuțele lui. Evenimentul `submit` vine de fiecare dată, oricare ar fi felul.

## Strică-l intenționat

Ascultă pe buton, nu pe formular:

```js
document.querySelector("button").addEventListener("submit", () => {
  nota.textContent = `Trimit formularul pentru ${porecla.value}...`;
});
```

Scrie un nume și dă click pe **Intra**: formularul e trimis, dar pagina nu spune nimic. Butonul nu primește niciodată un eveniment `submit`: îl primește formularul. Iar dacă ai asculta în schimb `"click"` pe buton, nota ar apărea chiar și când browserul refuză formularul.

---

## Misiune: O ultimă privire

**Ce vei vedea**: scrie `Ida Moreau` și un email, alege zborul `SL-102` și o dată, apoi dă click pe **Book my seat**. Consola spune:

```text
Sending the booking for Ida Moreau
```

Iar apoi, ca înainte, `Formularul a fost trimis: passenger=Ida Moreau&...`.

Formularul tău de rezervare pleacă la stație, dar pagina nu se mai uită o dată la el înainte.

- Când formularul e trimis, consola spune `Sending the booking for`, apoi numele scris.
- Formularul e trimis în continuare, cu tot ce e în el.
- Când browserul refuză formularul, consola nu spune asta.
