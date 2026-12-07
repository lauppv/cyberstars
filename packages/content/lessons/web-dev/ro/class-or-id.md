Acum ai două feluri de a numi un element: o clasă și un id. Pe care îl folosești? Gândește-te iar la o echipă de fotbal. „Portar” e un rol. Orice echipă are unul, iar la anul îl poate face altcineva. „Numărul 10, Popescu” e un singur jucător. Ai scrie „Portar” pe tricoul oricărui portar, dar e un singur Popescu.

## O clasă: pentru un fel de lucru

Folosește o clasă când **mai multe** elemente au același aspect sau l-ar putea avea într-o zi:

```html preview
<p class="sfat">Adu apa la fiecare partida.</p>
<p class="sfat">Vino cu zece minute mai devreme.</p>
```

Două sfaturi azi, poate zece luna viitoare. Cu o clasă, fiecare sfat nou are nevoie doar de `class="sfat"`.

## Un id: pentru un singur loc

Folosește un id pentru **un** element care e singurul de felul lui în pagină. Mai ales pentru unul la care sare un link:

```html preview
<h2 id="reguli">Regulile clubului</h2>
```

E o singură parte Regulile clubului, iar un link duce la `#reguli`.

Dacă nu ești sigur, alege o clasă. Nu se strică niciodată când apare un al doilea element. Un id se strică.

## Un element, amândouă

Un element poate avea în același timp o clasă și un id. Poate avea chiar mai multe clase, cu spații între ele:

```html preview
<h2 id="reguli" class="important">Regulile clubului</h2>
```

## Strică-l intenționat

Dă-le la două elemente același id:

```html preview
<h3 id="meci">Meciul de sambata</h3>
<h3 id="meci">Meciul de duminica</h3>
```

Pagina poate chiar să arate bine, pentru că multe browsere tot le dau stil la amândouă. Dar un link spre `#meci` duce mereu la primul. Mai târziu, și JavaScript-ul care caută elementul numit `meci` îl găsește doar pe primul. Un id trebuie să fie singurul cu numele lui. Două lucruri de același fel au nevoie de o clasă.

---

## Misiune: Turele merg împreună

**Ce vei vedea**: Morning Shift și Night Shift apar în aceeași culoare, iar The Greenhouse nu are culoarea asta.

Pagina ta are trei titluri mici: The Greenhouse, Morning Shift și Night Shift. Două dintre ele sunt ture, iar stația ar putea adăuga într-o zi și un Evening Shift.

- Ambele titluri de tură au clasa `shift`.
- Titlurile cu clasa `shift` au o culoare pe care celelalte titluri mici n-o au.
