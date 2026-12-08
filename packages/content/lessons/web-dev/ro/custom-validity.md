Pe multe pagini de înscriere îți scrii emailul de două ori. Dacă cele două nu se potrivesc, pagina refuză să meargă mai departe: unul dintre ele are o greșeală de scriere. Niciun atribut HTML nu poate spune „căsuța asta trebuie să se potrivească cu aia”. E o regulă a ta. Dar i-o poți da totuși browserului, ca să refuze formularul la fel cum refuză o căsuță `required` goală.

## `setCustomValidity`

Fiecare căsuță are o metodă, `setCustomValidity`, care primește un mesaj. Cât timp mesajul nu e gol, browserul socotește căsuța greșită. Ea primește `:invalid`, iar browserul refuză să trimită formularul. Când vizitatorul încearcă, browserul îi arată mesajul tău, în propria lui bulă:

```js
repetat.setCustomValidity("Cele doua emailuri nu se potrivesc");
```

Un text gol, `""`, ia mesajul înapoi, iar căsuța e din nou corectă:

```js
repetat.setCustomValidity("");
```

## Într-o pagină

Scriptul verifică regula de fiecare dată când vizitatorul scrie în oricare dintre căsuțe:

```html preview
<form>
  <label for="email">Email</label>
  <input type="email" id="email" name="email" required />
  <label for="repetat">Acelasi email inca o data</label>
  <input type="email" id="repetat" required />
  <button>Inscrie-te</button>
</form>
<script>
  const email = document.querySelector("#email");
  const repetat = document.querySelector("#repetat");

  function verificaRepetat() {
    if (repetat.value !== email.value) {
      repetat.setCustomValidity("Cele doua emailuri nu se potrivesc");
    } else {
      repetat.setCustomValidity("");
    }
  }

  email.addEventListener("input", verificaRepetat);
  repetat.addEventListener("input", verificaRepetat);
</script>
```

Scrie `ana@example.com` în prima căsuță și `ana@exampel.com` în a doua, apoi dă click pe **Inscrie-te**. Nu se trimite nimic. Browserul arată spre a doua căsuță, cu cuvintele tale: `Cele doua emailuri nu se potrivesc`. Schimb-o în `ana@example.com` și dă click din nou:

```text
Formularul a fost trimis: email=ana@example.com
```

Verificarea rulează pe ambele căsuțe, pentru că vizitatorul o poate repara pe oricare. Și rulează pe măsură ce scrie, înainte să dea click. Browserul hotărăște dacă un formular poate pleca **înainte** de evenimentul `submit`, așa că un ascultător de `submit` vine prea târziu ca să pună mesajul.

## Strică-l intenționat

Lasă deoparte `else`:

```js
function verificaRepetat() {
  if (repetat.value !== email.value) {
    repetat.setCustomValidity("Cele doua emailuri nu se potrivesc");
  }
}
```

Scrie `ana@example.com`, apoi `ana@example.co` în a doua căsuță, apoi adaugă `m`. Acum cele două emailuri se potrivesc, dar browserul tot refuză formularul. Mesajul a fost pus o dată și nimic nu l-a luat înapoi. Fără `setCustomValidity("")`, căsuța rămâne greșită pentru totdeauna.

---

## Misiune: Cineva de sunat

**Ce vei vedea**: completează formularul, scrie `Lena Moreau` ca persoană de contact și dă click pe **Book my seat**. Browserul refuză rezervarea, arată spre căsuța pentru telefonul ei și îți arată mesajul. `#confirmation` rămâne gol. Scrie-i telefonul și rezervă din nou: locul e rezervat.

Formularul tău cere o persoană de contact pe care stația o poate suna pe Pământ, cu numele și telefonul ei. Amândouă sunt opționale. Dar un nume fără telefon nu ajută: stația n-o poate suna.

- Cât timp căsuța pentru numele persoanei de contact are un nume în ea, iar căsuța pentru telefonul ei e goală, browserul refuză rezervarea.
- Atunci arată un mesaj, cu cuvintele tale, care spune ce lipsește.
- Cu telefonul ei sau fără niciun nume pentru ea, rezervarea trece ca înainte.
- Un nume făcut doar din spații nu contează ca nume.

Ia mesajul înapoi cu `""`.
