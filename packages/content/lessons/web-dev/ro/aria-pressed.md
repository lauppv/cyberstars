Într-o aplicație de scris, butonul **B** îți face textul îngroșat. Cât timp îngroșarea e pornită, butonul rămâne apăsat, ca să vezi că e pornită. Îl apeși din nou și iese înapoi. Unele butoane de pe o pagină merg așa: sunt pornite sau oprite. Un cititor de ecran ar trebui să știe care.

## Un buton pornit sau oprit

Poți face ca un buton apăsat să **arate** apăsat, cu o clasă și puțin CSS. Dar cineva care nu vede pagina aude doar „Ingrosat, buton” și nu știe dacă îngroșarea e pornită.

## `aria-pressed`

`aria-pressed` spune dacă un buton e apăsat chiar acum. E `"true"` sau `"false"`:

```html preview
<button type="button" aria-pressed="true">Ingrosat</button>
<button type="button" aria-pressed="false">Italic</button>
```

Pagina arată la fel ca fără el. Dar un cititor de ecran spune acum „Ingrosat, buton comutator, apăsat” și „Italic, buton comutator, neapăsat”. Un buton cu `aria-pressed`, chiar și `"false"`, e citit ca un buton care se pornește și se oprește.

Ca `aria-expanded`, e unul dintre puținele lucruri pentru care HTML n-are tag, așa că aici ARIA e unealta potrivită.

## Aspectul din același atribut

Un selector de atribut din CSS poate alege butonul apăsat după `aria-pressed`-ul lui. Atunci ce spune cititorul de ecran și ce vede ochiul se potrivesc mereu:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  button {
    background-color: #1e3a5f;
    color: #f0f4ff;
    padding: 8px 16px;
    border: 2px solid #2c4a7a;
    border-radius: 8px;
  }

  /* show */
  button[aria-pressed="true"] {
    background-color: #ffd166;
    color: #0b1d3a;
  }
  /* /show */
</style>
<button type="button" aria-pressed="true">Ingrosat</button>
<button type="button" aria-pressed="false">Italic</button>
```

Ingrosat e galben, iar Italic nu. Schimbă cele două valori în HTML și galbenul trece la Italic: nu e nicio clasă de uitat.

## Strică-l intenționat

Scrie `aria-pressed="yes"`. ARIA nu cunoaște cuvântul ăsta, așa că cititorul de ecran nu-și poate da seama dacă butonul e apăsat. Iar CSS-ul tău, care caută `"true"`, nu-i dă nici el o culoare. Contează doar `"true"` și `"false"`.

Apoi lasă `aria-pressed` deoparte la butoanele care nu sunt apăsate. Acum un cititor de ecran le citește ca butoane simple, nu ca întrerupătoare oprite. Dă-l fiecărui buton din grup: `"true"` pe unul, `"false"` pe celelalte.

---

## Misiune: Tema pornită

**Ce vei vedea**: butonul System e galben și apăsat, iar butoanele Light și Dark sunt simple.

Pe pagina de setări, tema System e cea care contează azi. Ar trebui să știe asta și vizitatorii, și cititoarele de ecran.

- Butonul System spune că e apăsat, cum înțelege un cititor de ecran.
- Butoanele Light și Dark spun că nu sunt apăsate.
- Butonul apăsat arată altfel decât celelalte, prin fundal, culoarea textului, bordură sau grosimea literelor.
- Aspectul ăsta vine din același atribut: orice buton e apăsat în HTML primește aspectul ăsta.
- Textul fiecărui buton de temă se citește ușor pe fundalul lui, cu un contrast de cel puțin 4.5.
