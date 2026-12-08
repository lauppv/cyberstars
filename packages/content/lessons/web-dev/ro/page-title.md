Uită-te acum în partea de sus a browserului. Fiecare pagină deschisă are un **tab**, iar fiecare tab are un nume scurt: „YouTube”, „Maps”, „CyberStars”. Când ai zece taburi deschise, după numele ăsta îl găsești pe cel pe care îl vrei.

Numele vine chiar din pagină, dintr-un tag numit `<title>`.

## Tag-ul `<title>`

Titlul e o informație **despre** pagină, așa că merge în `<head>`, în plic:

```html preview
<!DOCTYPE html>
<html>
  <head>
    <title>Clubul de jocuri</title>
  </head>
  <body>
    <h1>Jocurile mele preferate</h1>
  </body>
</html>
```

Pagina în sine arată la fel ca înainte. Cuvintele `Clubul de jocuri` nu apar nicăieri pe ea. Apar pe tab-ul browserului și într-un bookmark, când cineva salvează pagina.

Previzualizarea ta nu are taburi. Așa că arată titlul în bara de deasupra paginii, lângă numele fișierului: `Clubul de jocuri · index.html`.

Schimbă-l în `Coltul de sah` și se schimbă și numele tab-ului.

Titlul și `<h1>` sunt două lucruri diferite:

- `<title>` e numele de pe **tab**. E scurt, ca să încapă;
- `<h1>` e titlul **de pe pagină** și poate fi mai lung.

De multe ori spun ceva asemănător, dar nu trebuie să fie la fel.

## Strică-l intenționat

Mută `<title>` mai jos, în `<body>`:

```html preview
<body>
  <title>Clubul de jocuri</title>
  <h1>Jocurile mele preferate</h1>
</body>
```

Tab-ul își pierde numele. Un titlu merge doar în `<head>`.

Acum șterge și `</title>` și uită-te. Browserul ia tot ce vine după el ca parte din titlu, iar titlul tău mare dispare de pe pagină. Pune-l la loc.

---

## Misiune: Dă un nume tab-ului

**Ce vei vedea**: bara de deasupra previzualizării arată un nume scurt, ales de tine, pentru pagină. De exemplu:

```text
Orion Station · index.html
```

Fișierul tău `index.html` are scheletul, cu un `<head>` gol.

- `<head>` are un `<title>`.
- Titlul are un nume scurt, ales de tine, pentru pagină.
