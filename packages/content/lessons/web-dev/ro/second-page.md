Un site nu e aproape niciodată o singură pagină. Site-ul unei școli are o pagină pentru noutăți, una pentru orar, una pentru cluburi. Fiecare pagină e un fișier separat, iar linkurile te duc de la o pagină la alta.

Stația ta are o pagină principală. Acum primește o a doua pagină: lista echipajului.

## Un al doilea fișier

O pagină nouă e un fișier `.html` nou, lângă `index.html`. Îl faci cu **New file** în lista de fișiere. Dă-i un nume care spune ce e în el, cu litere mici și fără spații: `crew.html`, `regulile-clubului.html`.

Pagina nouă e o pagină întreagă, de sine stătătoare. Are nevoie de tot ce are nevoie o pagină: doctype-ul, `<html lang="en">`, `<head>`-ul cu `<meta charset>` și `<title>`, și `<body>`. Nimic nu vine singur din `index.html`.

Ca să arate ca restul site-ului, pune în `<head>`-ul ei un link spre aceeași foaie de stil:

```html
<link rel="stylesheet" href="style.css" />
```

Un singur `style.css` pentru două pagini: au în comun toate regulile, albastrul de noapte, fonturile, culorile. Schimbi o culoare o dată și se schimbă pe ambele pagini.

## Un link spre ea

Un link spre o pagină de pe propriul tău site are nevoie doar de numele fișierului:

```html preview
<p><a href="jocuri.html">Vezi toate jocurile noastre</a></p>
```

Fără `https://`, fără numele site-ului. `jocuri.html` înseamnă „fișierul `jocuri.html` de lângă pagina asta”. În previzualizarea ta, un clic îl deschide, iar numele de deasupra previzualizării se schimbă ca să arate pe ce pagină ești.

Iar pagina nouă are nevoie de un drum înapoi:

```html preview
<p><a href="index.html">Inapoi la pagina principala</a></p>
```

## Strică-l intenționat

Pune un link spre `Jocuri.html`, cu J mare, în timp ce fișierul e `jocuri.html`. Dă clic: consola spune că pagina nu există. Pe multe servere web, numele trebuie să fie exact la fel, inclusiv literele mari. Ține numele fișierelor cu litere mici și copiază-le exact în linkuri.

---

## Misiune: Lista echipajului

**Ce vei vedea**: pe pagina principală, un link cum ar fi „Meet the crew”. Deschide o pagină nouă cu titlul Crew Directory, pe același albastru de noapte ca pagina principală. Un link de pe pagina nouă duce înapoi acasă.

Site-ul tău are o pagină. Dă-i și o a doua: `crew.html`, lista echipajului.

- `crew.html` e o pagină întreagă: începe cu `<!DOCTYPE html>`, e în engleză și poate arăta orice literă.
- `crew.html` are un nume pentru tab-ul ei.
- Folosește același `style.css` ca pagina principală.
- Cel mai mare titlu al ei spune ce e pagina.
- Un link de pe pagina principală deschide `crew.html`.
- Un link de pe `crew.html` duce înapoi la pagina principală.
