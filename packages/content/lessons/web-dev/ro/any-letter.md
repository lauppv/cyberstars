Ți s-a întâmplat să primești un mesaj în care o literă s-a transformat în semne ciudate? Tu scrii `café`, iar prietenul tău vede `cafÃ©`. Asta se întâmplă când două calculatoare nu se înțeleg asupra felului în care sunt păstrate literele.

Un calculator păstrează fiecare literă ca pe un număr. Un **set de caractere** e lista care spune ce număr e fiecare literă. Literele simple din engleză au același număr în aproape orice listă. Litere ca é, ñ, ö sau ă nu au, și de acolo vin semnele ciudate.

## `<meta charset="UTF-8">`

Rezolvarea e un singur rând în `<head>`:

```html preview
<!DOCTYPE html>
<html lang="ro">
  <head>
    <meta charset="UTF-8" />
    <title>Clubul de jocuri</title>
  </head>
  <body>
    <h1>Jocurile mele preferate</h1>
    <p>Dupa sah bem ciocolata calda la Café Central.</p>
  </body>
</html>
```

`<meta>` îi dă browserului o informație despre pagină. Atributul lui `charset="UTF-8"` spune „pagina asta folosește UTF-8”. UTF-8 e setul de caractere care are toate literele din toate limbile, și emoji pe deasupra. Cu el, `café` apare ca `café` pe orice calculator.

Câteva lucruri despre rândul ăsta:

- `<meta>` nu are tag de închidere. Nu pui nimic între un tag de deschidere și unul de închidere, așa că e un singur tag. `/` dinainte de `>` îți amintește că se închide singur. Merge și fără el.
- Pune-l primul în `<head>`, înainte de `<title>`. Browserul trebuie să știe setul de caractere înainte să citească vreun cuvânt, inclusiv cuvintele din titlu.

## Strică-l intenționat

În previzualizarea ta, literele pot arăta bine și fără rândul ăsta, pentru că editorul tău salvează deja fișierul ca UTF-8. Dar pe un site adevărat, un browser poate ghici greșit și atunci arată `cafÃ©`. Nu vezi mereu greșeala. De asta fiecare pagină are rândul: nu costă nimic, iar browserul nu mai trebuie să ghicească.

Acum scrie rândul fără ghilimele: `<meta charset=UTF-8>`. Tot merge, pentru că o valoare fără spații nu are nevoie de ghilimele. Dar tu le scrii oricum, ca toate atributele să arate la fel.

---

## Misiune: Orice literă

**Ce vei vedea**: previzualizarea arată la fel ca înainte. Adaugă într-unul dintre paragrafele tale un cuvânt cu accent, cum ar fi `café` sau `naïve`, și verifică dacă apare cum trebuie.

Fișierul tău `index.html` are scheletul, titlul și limba. Asigură-te că poate arăta orice literă.

- `<head>` are un tag `<meta>` cu `charset="UTF-8"`.
