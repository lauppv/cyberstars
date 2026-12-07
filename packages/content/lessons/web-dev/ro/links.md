Web înseamnă pânză de păianjen, pentru că paginile duc unele la altele, ca firele unei pânze. Citești despre un joc, dai clic pe numele lui și ajungi pe site-ul jocului. Ce te duce acolo e un **link**.

## Tag-ul `<a>`

Un link e un element `a`. `a` vine de la **anchor**, adică ancoră:

```html preview
<a href="https://en.wikipedia.org/wiki/Chess">Citeste despre sah</a>
```

Are două părți:

- atributul `href` spune **unde** duce linkul. Aici e o **adresă completă**: începe cu `https://`, apoi vine numele site-ului, apoi pagina de pe site;
- cuvintele dintre tag-uri sunt ce **vede și apasă** vizitatorul.

Browserele arată linkurile albastre și subliniate, ca oamenii să știe că pot da clic pe ele.

Un link e **inline**, ca `<strong>`. Merge în paragraf, ca parte dintr-o propoziție:

```html preview
<p>Esti nou in joc? <a href="https://en.wikipedia.org/wiki/Chess">Citeste despre sah</a> inainte sa incepi.</p>
```

În previzualizarea ta, un link spre alt site nu se deschide. În schimb, consola îți spune unde ar duce. Pe un site adevărat, deschide pagina.

## Cuvinte care spun unde duce

Uită-te la astea două:

```html preview
<p>Ca sa inveti regulile, <a href="https://en.wikipedia.org/wiki/Chess">apasa aici</a>.</p>
<p>Invata <a href="https://en.wikipedia.org/wiki/Chess">regulile sahului</a>.</p>
```

Amândouă merg. Dar un screen reader poate face o listă cu toate linkurile dintr-o pagină, fără propozițiile din jurul lor. (Un screen reader e o aplicație care citește pagina cu voce tare.) Zece linkuri care se numesc toate „apasă aici” nu-i spun nimic celui care ascultă. „Regulile șahului” spune exact unde duce linkul. Și motoarele de căutare citesc cuvintele linkurilor.

## Strică-l intenționat

Lasă deoparte `https://`:

```html preview
<a href="en.wikipedia.org/wiki/Chess">Citeste despre sah</a>
```

Acum browserul nu știe că e alt site. Caută un fișier numit `en.wikipedia.org` în site-ul **tău** și nu găsește nimic. Linkurile spre alte site-uri au nevoie mereu de adresa completă.

Acum uită `</a>` de la final. Tot ce vine după devine un singur link lung. Încearcă, apoi închide-l.

---

## Misiune: Află mai mult

**Ce vei vedea**: o propoziție cu un link care îi trimite pe vizitatori să citească despre stațiile spațiale. De exemplu:

```text
Curious how real stations work? Read about space stations        ("Read about space stations" e un link)
```

Fișierul tău `index.html` are partea About the Station. Unii vizitatori vor să știe cum funcționează stațiile spațiale adevărate. Trimite-i undeva unde pot citi despre asta.

- Un paragraf are un link spre o pagină de pe alt site.
- Adresa linkului e o adresă completă, care începe cu `https://`.
- Cuvintele linkului spun unde duce.
