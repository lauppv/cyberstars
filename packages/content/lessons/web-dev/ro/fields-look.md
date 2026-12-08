Completează un formular pe un site și uită-te atent la căsuțe. Adesea, literele pe care le scrii sunt mai mici și mai simple decât restul paginii, ca și cum căsuțele ar veni de pe alt site. Într-un fel, chiar vin: browserul le dă căsuțelor și butoanelor fontul lui.

## O căsuță păstrează fontul browserului

```css preview
<style>
  /* show */
  body {
    font-family: Georgia, serif;
    font-size: 20px;
  }
  /* /show */
</style>
<label for="echipa">Numele echipei</label><br />
<input id="echipa" placeholder="ex. Rachetele Rosii" />
<button>Intra</button>
```

Eticheta e în Georgia, la 20 de pixeli, ca restul paginii. Acum scrie în căsuță: literele tale sunt mici și în alt font. La fel cuvântul de pe buton.

De ce? Browserul are o regulă a lui pentru căsuțe și butoane, cu fontul lui. Ai văzut în lecția despre moștenire că regula proprie a unui element câștigă în fața a ce ar moșteni. Așa că fontul paginii ajunge la etichetă, dar nu și la căsuță și la buton.

## `inherit`

`inherit` e o valoare care înseamnă „la fel ca părintele meu”. Așa că `font-family: inherit` pe o căsuță îi dă fontul elementului din jurul ei, iar `font-size: inherit` îi dă aceeași mărime.

## `font: inherit`

`font` setează toate proprietățile fontului deodată: familia, mărimea, grosimea, stilul și înălțimea rândului. Cu `inherit`, toate vin de la părinte:

```css preview
<style>
  body {
    font-family: Georgia, serif;
    font-size: 20px;
  }

  /* show */
  input,
  button {
    font: inherit;
  }
  /* /show */
</style>
<label for="echipa">Numele echipei</label><br />
<input id="echipa" placeholder="ex. Rachetele Rosii" />
<button>Intra</button>
```

Scrie din nou în căsuță: literele tale arată acum ca literele etichetei. La fel butonul. Iar dacă schimbi într-o zi fontul paginii, căsuța și butonul se schimbă odată cu el.

O listă (`select`) și o căsuță pentru un text mai lung (`textarea`) au aceeași problemă. De aceea regula asta le numește de obicei pe toate patru: `input, select, textarea, button`.

## Strică-l intenționat

Pune regula pe formular, nu pe căsuțe:

```css preview
<style>
  body {
    font-family: Georgia, serif;
    font-size: 20px;
  }

  /* show */
  form {
    font: inherit;
  }
  /* /show */
</style>
<form>
  <label for="echipa">Numele echipei</label><br />
  <input id="echipa" placeholder="ex. Rachetele Rosii" />
  <button>Intra</button>
</form>
```

Nu se schimbă nimic. Formularul avea deja fontul paginii. Căsuța din el are tot regula browserului, iar regula aia câștigă tot în fața a ce ar moșteni căsuța. `inherit` trebuie pus pe căsuțele însele.

Acum încearcă doar `font-family: inherit` pe căsuțe. Fontul e bun, dar literele rămân mici. Și mărimea are nevoie de `inherit`, iar `font` le face pe amândouă.

---

## Misiune: Un singur font pentru tot site-ul

**Ce vei vedea**: scrie un nume în căsuța pentru nume. Literele tale arată ca eticheta de deasupra, în același font și la aceeași mărime. Pe pagina echipajului, cuvintele de pe Wake the crew sunt și ele în fontul paginii.

`boarding.html` are un formular de rezervare întreg. Dar textul din căsuțele lui, din lista de zboruri și de pe butoane e mai mic și mai simplu decât etichetele. Butoanele de pe pagina echipajului și de pe orar au aceeași problemă.

- Fiecare căsuță, listă și buton din formularul de rezervare își arată textul în fontul paginii.
- Textul lor are aceeași mărime ca etichetele.
- Butoanele de pe celelalte pagini primesc același font și aceeași mărime.
- Dacă fontul paginii se schimbă într-o zi, se schimbă toate odată cu el.
