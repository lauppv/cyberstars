O pagină lungă pe telefon înseamnă mult scroll. De asta multe pagini au sus un mic cuprins. Atingi „Program”, iar pagina sare direct acolo. Astea sunt **linkuri de salt**: linkuri spre alt loc din aceeași pagină.

## Dă-i un nume locului: `id`

Mai întâi, locul la care sari are nevoie de un nume. Îi dai un nume cu atributul `id`:

```html preview
<h2 id="reguli">Regulile clubului</h2>
```

Un id e numele unui **singur** element din pagină, ca un ecuson:

- două elemente din aceeași pagină nu pot avea același id;
- un id nu are spații. Pune `-` între cuvinte: `id="regulile-clubului"`.

Id-ul nu schimbă cum arată titlul. E doar un nume.

## Link spre el cu `#`

Apoi scrie un link al cărui `href` e `#` urmat de id:

```html preview scroll
<p><a href="#reguli">Vezi regulile</a></p>

<h2>Membri</h2>
<p>Doisprezece elevi se intalnesc in fiecare vineri dupa ore.</p>
<p>Membrii noi sunt mereu bineveniti.</p>

<h2 id="reguli">Regulile clubului</h2>
<p>Strangeti-va mana inainte de fiecare partida.</p>
<p>Piesa atinsa, piesa mutata.</p>
<p>Vorbiti incet: altii se gandesc.</p>
```

Dă clic pe **Vezi regulile**, iar pagina coboară la titlul Regulile clubului. `#` înseamnă „un loc din pagina asta”.

O să mai vezi `id` curând: CSS-ul și JavaScript-ul îl folosesc ca să găsească un element după numele lui.

## Strică-l intenționat

Fă numele diferite:

```html preview scroll
<p><a href="#regula">Vezi regulile</a></p>

<h2>Membri</h2>
<p>Doisprezece elevi se intalnesc in fiecare vineri dupa ore.</p>
<p>Membrii noi sunt mereu bineveniti.</p>

<h2 id="reguli">Regulile clubului</h2>
<p>Strangeti-va mana inainte de fiecare partida.</p>
<p>Piesa atinsa, piesa mutata.</p>
<p>Vorbiti incet: altii se gandesc.</p>
```

`regula` nu e `reguli`, așa că clicul nu găsește nimic și pagina nu se mișcă. Numele trebuie să fie exact la fel, inclusiv literele mari: nici `#Reguli` nu găsește `id="reguli"`.

Acum lasă deoparte `#`:

```html preview
<a href="reguli">Vezi regulile</a>
```

Acum browserul caută pe site-ul tău o pagină numită `reguli`, nu un loc din pagina asta.

---

## Misiune: Sari la ziua de azi

**Ce vei vedea**: aproape de începutul paginii, un link. Un clic pe el coboară la Today on Board. De exemplu:

```text
Welcome aboard

...

Jump to today        (un link; un clic coboara la Today on Board)
```

Fișierul tău `index.html` se face lung. Cineva pe telefon vrea să vadă ce se întâmplă azi la bord, fără să treacă prin tot restul.

- Titlul Today on Board are id-ul `today`. Lecțiile următoare folosesc numele ăsta.
- Sub primele tale paragrafe, înainte de prima parte, un link sare la el.
