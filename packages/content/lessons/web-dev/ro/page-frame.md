Gândește-te la o scrisoare trimisă prin poștă. Pe plic sunt informații **despre** scrisoare: cui îi e trimisă și timbrul. Înăuntru e scrisoarea propriu-zisă, partea pe care o citește omul.

O pagină web funcționează la fel. Orice pagină adevărată stă într-un **schelet** cu două părți. O parte are informații despre pagină. Cealaltă are tot ce vezi.

## Scheletul

```html preview
<!DOCTYPE html>
<html>
  <head>
  </head>
  <body>
    <h1>Jocurile mele preferate</h1>
    <p>Joc sah cu bunicul in fiecare duminica.</p>
  </body>
</html>
```

Rând cu rând:

- `<!DOCTYPE html>` stă chiar pe primul rând. Îi spune browserului „asta e o pagină web modernă”. Nu e un tag ca celelalte și nu se închide niciodată.
- `<html>` ține toată pagina, de la început până la `</html>` de la final.
- `<head>` e plicul: informații **despre** pagină. Nimic din el nu apare pe pagină. Deocamdată e gol. Vei pune lucruri în el în lecțiile următoare.
- `<body>` e scrisoarea: tot ce **vezi**. Titlul și paragrafele tale merg aici.

Pagina arată la fel ca înainte.

Atunci de ce îți trebuie? Pentru că acum browserul știe exact ce fel de pagină e asta și unde îi e locul fiecărei părți.

## Elemente în elemente

Uită-te din nou: `<h1>` e **în** `<body>`, iar `<body>` e **în** `<html>`. Elementele stau unele în altele, ca niște cutii puse în alte cutii.

O cutie din altă cutie trebuie să se închidă înainte să se închidă cutia de afară. Așa e corect:

```html preview
<body>
  <p>Salut</p>
</body>
```

`<p>` se deschide și se închide în `<body>`.

Spațiile de la începutul rândurilor nu contează pentru browser. Sunt acolo pentru **tine**. Un rând care începe mai la dreapta e în rândul de deasupra lui. Așa vezi repede ce în ce stă.

## Strică-l intenționat

Șterge rândul `<!DOCTYPE html>` din pagina ta. De cele mai multe ori nu vezi nicio schimbare. Dar acum browserul îți arată pagina cum se arătau paginile prin anii '90. Mai târziu, unele lucruri, cum ar fi mărimile, încep să meargă altfel. Pune rândul la loc, mereu pe primul rând.

---

## Misiune: Pune scheletul paginii

**Ce vei vedea**: previzualizarea arată exact ca înainte. Se schimbă doar fișierul: scheletul e acum în jurul a ce ai scris.

Fișierul tău `index.html` are titlul și paragrafele tale. Pune scheletul în jurul lor.

- Fișierul începe cu `<!DOCTYPE html>`.
- După el vine `<html>`, cu un `<head>` și un `<body>` în el.
- `<head>` e gol deocamdată.
- Titlul și paragrafele tale sunt în `<body>`.
