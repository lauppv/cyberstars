Pe site-ul unui cinema, butonul „Cumpără bilete” e mare și strălucitor. „Anulează” e mic și simplu. Ochiul tău merge întâi la ce contează cel mai mult. Asta se numește **ierarhie**: cel mai important lucru de pe pagină iese cel mai mult în evidență, iar restul e mai discret.

## Mărime, culoare, grosime

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  /* show */
  .principal {
    background-color: orange;
    color: #0b1d3a;
    font-size: 1.25rem;
    font-weight: bold;
    padding: 12px 24px;
    border: none;
    border-radius: 8px;
  }

  .discret {
    background-color: transparent;
    color: #c9d6ea;
    padding: 8px 16px;
    border: 1px solid #2c4a7a;
    border-radius: 8px;
  }
  /* /show */
</style>
<button class="principal">Intra in echipa</button>
<button class="discret">Poate mai tarziu</button>
```

Pe care îl vezi primul? „Intra in echipa” câștigă la toate: litere mai mari, un fundal strălucitor, îngroșat, mai mult spațiu înăuntru. „Poate mai tarziu” se citește tot ușor, dar nu-ți cere atenția. Fundalul lui e `transparent`, o culoare prin care se vede, așa că pagina se vede în spatele cuvintelor.

## Cu cât un buton poate face mai mult rău, cu atât e mai discret

Un buton care aruncă toată munca ta nu trebuie să fie niciodată cel pe care îl apeși din greșeală. Fă-l mai mic și mai liniștit decât cel principal, dar păstrează-l ușor de citit: un contrast de cel puțin 4.5:1, ca orice text.

## Strică-l intenționat

Fă ambele butoane gălăgioase:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  /* show */
  .principal,
  .discret {
    background-color: orange;
    color: #0b1d3a;
    font-size: 1.25rem;
    font-weight: bold;
    padding: 12px 24px;
    border: none;
    border-radius: 8px;
  }
  /* /show */
</style>
<button class="principal">Intra in echipa</button>
<button class="discret">Poate mai tarziu</button>
```

Acum unde merge ochiul tău? Nicăieri anume. Când totul iese în evidență, nimic nu mai iese.

---

## Misiune: Întâi Book my seat

**Ce vei vedea**: Book my seat e cel mai strălucitor și cel mai mare lucru din formular: litere mari, culorile lui, ușor de apăsat. Clear the form e mai mic și liniștit, dar se citește în continuare.

Formularul tău se termină cu două butoane care arată la fel: Book my seat și Clear the form. Unul trimite rezervarea, celălalt o aruncă toată.

- Book my seat are textul de cel puțin 18 pixeli.
- Book my seat e înalt de cel puțin 44 de pixeli.
- Book my seat are culori pe care Clear the form nu le are.
- Clear the form își păstrează textul la 16 pixeli sau mai puțin, mărimea etichetelor.
- Textul ambelor butoane are un contrast de cel puțin 4.5:1 cu fundalul lui.

CSS-ul poate alege un buton după `type`-ul lui.
