Scrie un mesaj pe telefon și apasă Enter de trei ori între două cuvinte. Mesajul arată trei rânduri goale, exact cum le-ai scris. Te-ai aștepta ca o pagină web să facă la fel. Nu face.

## Browserul unește spațiile

Încearcă asta în editorul tău:

```html preview
<p>Imi    place      sahul.</p>
```

Toate spațiile alea au devenit unul singur. Acum apasă Enter la mijloc:

```html preview
<p>Imi place
sahul
si jocul de carti.</p>
```

Tot un rând e. Pentru browser, un Enter e doar încă un spațiu. Iar mai multe spații la rând contează ca unul singur.

Browserul face asta intenționat. Poți așeza HTML-ul în fișier cum vrei, cu spații la începutul rândurilor și cu rânduri goale între părți, iar pagina nu se schimbă. Așa fișierul tău rămâne ușor de citit.

## Atunci cum faci rânduri noi?

Cu tag-uri. Fiecare `<p>` începe pe un rând nou. Deci dacă vrei lucruri pe rânduri diferite, pune-le în paragrafe diferite:

```html preview
<p>Fa-ti ordine in camera.</p>
<p>Da-i de mancare pisicii.</p>
<p>Fa-ti temele.</p>
```

## Strică-l intenționat

Scrie aceleași trei rânduri într-**un singur** paragraf, fiecare pe rândul lui în fișier:

```html preview
<p>
  Fa-ti ordine in camera.
  Da-i de mancare pisicii.
  Fa-ti temele.
</p>
```

Le vezi pe un rând, unul după altul. Enter-urile pe care le-ai apăsat au dispărut.

---

## Misiune: Regulile stației

**Ce vei vedea**: la finalul paginii, un titlu și trei reguli, fiecare regulă pe rândul ei. De exemplu:

```text
Station Rules

Wear your badge at all times.

Close every hatch behind you.

No running in the greenhouse.
```

Fișierul tău `index.html` are părțile lui. Mai adaugă o parte chiar la finalul paginii: regulile pe care trebuie să le respecte toată lumea de la bord.

- Pagina se termină cu o parte nouă, cu un titlu `<h2>`.
- Sub titlu sunt trei reguli.
- Fiecare regulă apare pe pagină pe rândul ei.
