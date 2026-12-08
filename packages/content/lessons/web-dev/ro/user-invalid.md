Imaginează-ți un profesor care îți marchează testul ca greșit înainte să scrii un singur cuvânt. Formularul din lecția trecută face asta: căsuțele de care are nevoie formularul sunt roșii imediat ce se deschide pagina. Un formular bun așteaptă până ai încercat.

## `:user-invalid`

`:user-invalid` alege o căsuță pe care browserul ar refuza-o, dar doar după ce vizitatorul a încercat-o: a scris în ea și apoi a părăsit-o sau a încercat să trimită formularul.

```css preview
<style>
  label {
    display: block;
  }

  /* show */
  input:user-invalid {
    border: 2px solid red;
  }
  /* /show */
</style>
<form>
  <label for="jucator">Numele jucatorului</label>
  <input id="jucator" name="jucator" required minlength="3" />
  <label for="mail">Email</label>
  <input type="email" id="mail" name="mail" required />
  <button>Intra</button>
</form>
```

La început nimic nu e roșu. Scrie `Al` în căsuța pentru nume: tot nimic, pentru că încă scrii. Acum dă click în căsuța pentru email: căsuța pentru nume se face roșie, pentru că `Al` e prea scurt. Dă click înapoi în căsuța pentru nume și scrie a treia literă: bordura roșie dispare imediat.

## Și trimiterea contează

Dă click pe **Intra** cu ambele căsuțe goale. Browserul refuză formularul, iar acum ambele căsuțe se fac roșii. Vizitatorul a încercat să trimită, așa că e momentul să arăți ce lipsește.

`:user-invalid` merge și pe o listă (`select`). O listă obligatorie fără nimic ales se face roșie când vizitatorul încearcă să trimită.

## Strică-l intenționat

Schimb-o înapoi în `:invalid`:

```css preview
<style>
  label {
    display: block;
  }

  /* show */
  input:invalid {
    border: 2px solid red;
  }
  /* /show */
</style>
<form>
  <label for="jucator">Numele jucatorului</label>
  <input id="jucator" name="jucator" required minlength="3" />
  <label for="mail">Email</label>
  <input type="email" id="mail" name="mail" required />
  <button>Intra</button>
</form>
```

Ambele căsuțe sunt roșii înainte să atingi ceva. Aceeași regulă, un cuvânt diferit, iar pagina pare mult mai puțin prietenoasă.

---

## Misiune: Așteaptă pasagerul

**Ce vei vedea**: deschide pagina de îmbarcare: nicio căsuță nu arată greșit. Scrie `ida.example.com` în căsuța pentru email și dă click în altă parte: doar căsuța pentru email e marcată. Dă click pe Book my seat cu formularul gol: numele, emailul, lista de zboruri și data sunt marcate.

Formularul tău de rezervare marchează căsuțele goale pentru nume, email și dată ca greșite imediat ce se deschide pagina.

- Nicio căsuță și nicio listă nu e marcată înainte ca pasagerul s-o încerce.
- O căsuță cu un răspuns greșit e marcată când pasagerul o părăsește.
- Fiecare căsuță sau listă cu un răspuns greșit sau lipsă e marcată când încearcă să trimită.
- O căsuță reparată nu mai e marcată.
