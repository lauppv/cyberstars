Scrie un cod greșit pe un telefon și căsuța se face roșie. Știi imediat că ceva e greșit. Browserul știe deja când o căsuță ține un răspuns greșit: un email fără @, un număr prea mare, un nume prea scurt. De aceea refuză să trimită un formular. CSS-ul poate arăta asta înainte să apese cineva pe trimite.

## `:invalid` și `:valid`

`:invalid` alege o căsuță pe care browserul ar refuza s-o trimită. `:valid` alege o căsuță pe care ar trimite-o.

```css preview
<style>
  label {
    display: block;
  }

  /* show */
  input:invalid {
    border: 2px solid red;
  }

  input:valid {
    border: 2px solid green;
  }
  /* /show */
</style>
<form>
  <label for="varsta">Varsta ta</label>
  <input type="number" id="varsta" name="varsta" min="10" max="18" />
  <label for="mail">Emailul tau</label>
  <input type="email" id="mail" name="mail" />
</form>
```

Scrie 25 în căsuța pentru vârstă: bordura se face roșie. Scrie 14: se face verde. Scrie un email fără @: roșu.

Uită-te la căsuțe înainte să scrii: amândouă sunt verzi. O căsuță goală care nu e obligatorie contează ca validă, pentru că nu e nimic greșit în ea.

## O căsuță obligatorie începe roșie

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
  <input id="jucator" name="jucator" required />
</form>
```

Căsuța asta e roșie înainte să scrie cineva ceva. E goală și `required`, deci e invalidă. Pagina îi spune „greșit!” cuiva care nici n-a început. Lecția următoare repară asta.

## Strică-l intenționat

Scrie `:invalid` singur, fără `input` în fața lui:

```css preview
<style>
  label {
    display: block;
  }

  /* show */
  :invalid {
    border: 2px solid red;
  }
  /* /show */
</style>
<form>
  <label for="varsta">Varsta ta</label>
  <input type="number" id="varsta" name="varsta" min="10" max="18" />
</form>
```

Scrie 25. Căsuța se face roșie, dar la fel și un chenar în jurul întregului formular: un formular cu o căsuță greșită în el e și el invalid. Spune ce elemente vrei: `input:invalid`.

---

## Misiune: Răspunsurile greșite se văd

**Ce vei vedea**: scrie `ida.example.com` în căsuța pentru email și dă click în altă parte pe pagină. Căsuța pentru email arată altfel, de exemplu cu o bordură roșie. Scrie `ida@example.com`: arată din nou normal. Deocamdată, căsuțele de care are nevoie formularul arată greșit cât timp sunt goale.

Formularul tău refuză deja răspunsurile greșite când pasagerul dă click pe Book my seat. Dar nimic nu arată ce căsuță e greșită înainte de asta.

- O căsuță cu un răspuns pe care browserul l-ar refuza arată altfel decât o căsuță cu un răspuns bun: un email fără @, un nume dintr-o literă, 4 bagaje.
- O căsuță cu un răspuns bun nu arată greșit.

`:invalid` singur alege și formularul.
