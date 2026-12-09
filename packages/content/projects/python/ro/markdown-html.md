Clubul de robotică de la școala lui Tudor scrie în fiecare săptămână un buletin informativ. Membrii îl scriu ca text simplu, cu câteva semne: un `#` înaintea unui titlu, `**` în jurul cuvintelor îngroșate, un `-` înaintea fiecărui element dintr-o listă. Acest fel de a scrie se numește Markdown. Dar site-ul școlii arată doar HTML, limbajul paginilor web. În fiecare vineri seara, Tudor transformă de mână buletinul în HTML. Tu vei scrie programul care face asta în locul lui.

**Datele de intrare** sunt un buletin scris în Markdown:

````text
# Noutati de la clubul de robotica

Saptamana asta am reusit in sfarsit sa facem **robotul care urmareste linia** sa mearga.
Ne-a luat *trei* seri si un motor ars.

## Ce am facut

- Am lipit noua placa cu senzori
- Am scris codul pentru bucla **PID**
- Am testat pe [pista scolii](https://example.org/pista)

## Intalnirea urmatoare

1. Aduceti laptopurile
2. Incarcati bateriile

Codul pentru testul motorului:

```
if speed > 100 && ready:
    run(<motor>)
```

Intrebari? Intrebati-o pe doamna Pop & pe domnul Ionescu.
````

**Rezultatul** pentru aceste date, când programul e gata:

```text
<h1>Noutati de la clubul de robotica</h1>
<p>Saptamana asta am reusit in sfarsit sa facem <strong>robotul care urmareste linia</strong> sa mearga. Ne-a luat <em>trei</em> seri si un motor ars.</p>
<h2>Ce am facut</h2>
<ul>
  <li>Am lipit noua placa cu senzori</li>
  <li>Am scris codul pentru bucla <strong>PID</strong></li>
  <li>Am testat pe <a href="https://example.org/pista">pista scolii</a></li>
</ul>
<h2>Intalnirea urmatoare</h2>
<ol>
  <li>Aduceti laptopurile</li>
  <li>Incarcati bateriile</li>
</ol>
<p>Codul pentru testul motorului:</p>
<pre><code>
if speed &gt; 100 &amp;&amp; ready:
    run(&lt;motor&gt;)
</code></pre>
<p>Intrebari? Intrebati-o pe doamna Pop &amp; pe domnul Ionescu.</p>
```

În ce se transformă fiecare semn:

| Markdown                                        | HTML                                          | Pasul                       |
| ----------------------------------------------- | --------------------------------------------- | --------------------------- |
| rânduri de text, apoi un rând gol               | `<p>...</p>`, un paragraf                     | Paragrafe                   |
| `# Titlu`, `## Titlu`, `### Titlu`              | `<h1>`, `<h2>`, `<h3>`, un titlu              | Titluri                     |
| `**ingrosat**`                                  | `<strong>ingrosat</strong>`                   | Îngroșat, cursiv și linkuri |
| `*cursiv*`                                      | `<em>cursiv</em>`                             | Îngroșat, cursiv și linkuri |
| `[text](adresa)`                                | `<a href="adresa">text</a>`, un link          | Îngroșat, cursiv și linkuri |
| rânduri `- element`                             | `<ul>` cu elemente `<li>`, o listă cu buline  | Liste                       |
| rânduri `1. element`                            | `<ol>` cu elemente `<li>`, o listă numerotată | Liste                       |
| `&`, `<`, `>`                                   | `&amp;`, `&lt;`, `&gt;`                       | Caractere sigure            |
| un bloc între două rânduri cu trei backtick-uri | `<pre><code>...</code></pre>`                 | Cod                         |

**Ca să încerci programul**, apasă Rulează, dă clic în caseta cu rezultatul și lipește datele de intrare. Apoi apasă **Termină inputul** sub caseta cu rezultatul (sau Ctrl + D). Programul citește toate rândurile până se termină datele de intrare, apoi afișează HTML-ul.

Construiește programul pas cu pas, într-un singur fișier. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele îi dau programului alte buletine. Dacă trec toate, ai terminat proiectul.

## Paragrafe

Citește toate rândurile până se termină datele de intrare: când nu mai sunt rânduri, `input()` se oprește cu o eroare numită `EOFError`.

Rândurile de text unul după altul formează un paragraf, iar un rând gol îl încheie. Scoate spațiile de la ambele capete ale fiecărui rând, unește rândurile unui paragraf cu câte un spațiu și pune rezultatul între `<p>` și `</p>`:

```text
Saptamana asta am reusit in sfarsit sa facem robotul care urmareste linia sa mearga.
Ne-a luat trei seri si un motor ars.
```

devine

```text
<p>Saptamana asta am reusit in sfarsit sa facem robotul care urmareste linia sa mearga. Ne-a luat trei seri si un motor ars.</p>
```

Fiecare paragraf, și fiecare bloc de la pașii următori, stă pe rândul lui, în ordinea în care vin.

Programul tău trebuie să țină minte în mijlocul a ce se află (un paragraf, o listă, un bloc de cod) și să-l închidă când începe altceva. Păstrează într-o listă rândurile paragrafului pe care îl construiești și scrie o funcție care închide ce e deschis.

## Titluri

Un rând care începe cu unul, două sau trei `#` și apoi un spațiu este un titlu. El închide ce era deschis și devine `<h1>`, `<h2>` sau `<h3>`:

```text
## Ce am facut
```

devine

```text
<h2>Ce am facut</h2>
```

Un rând care începe cu `#` în alt fel (`#hashtag`, sau patru `#`) este text obișnuit.

## Îngroșat, cursiv și linkuri

În paragrafe, titluri și elementele listelor:

- textul dintre două `**` devine îngroșat: `<strong>robotul care urmareste linia</strong>`
- textul dintre două `*` devine cursiv: `<em>trei</em>`
- `[pista scolii](https://example.org/pista)` devine un link: `<a href="https://example.org/pista">pista scolii</a>`

Fă întâi linkurile, apoi perechile de `**`, apoi perechile de `*`, fiecare de la stânga la dreapta. Un semn fără un al doilea semn care să-l închidă rămâne așa cum e.

`text.find(semn)` găsește primul semn, iar `text.find(semn, start + len(semn))` îl găsește pe cel care îl închide.

## Liste

Un rând care începe cu `- ` este un element dintr-o listă cu buline. Un rând care începe cu un număr, un punct și un spațiu (`1. `) este un element dintr-o listă numerotată. Elementele unul după altul formează o listă: `<ul>` pentru buline, `<ol>` pentru numere. Fiecare element stă pe rândul lui, cu două spații în față:

```text
<ul>
  <li>Am lipit noua placa cu senzori</li>
  <li>Am scris codul pentru bucla <strong>PID</strong></li>
</ul>
```

O listă se termină la un rând gol, un titlu, un rând de text obișnuit sau un element de celălalt fel, care începe o listă nouă.

## Caractere sigure

În HTML, caracterele `<`, `>` și `&` au un înțeles al lor. Un buletin care spune `doamna Pop & domnul Ionescu` ar putea încurca browserul. Așa că, înainte de orice altceva într-o bucată de text, schimbă `&` în `&amp;`, apoi `<` în `&lt;`, apoi `>` în `&gt;`, în ordinea asta:

```text
<p>Intrebari? Intrebati-o pe doamna Pop &amp; pe domnul Ionescu.</p>
```

Gândește-te: de ce trebuie `&` să fie primul?

## Cod

Un rând care are doar trei backtick-uri deschide un bloc de cod, iar următorul rând la fel îl închide. În bloc nu se schimbă nimic în afară de caracterele sigure: fiecare rând rămâne așa cum e, cu toate spațiile lui. Blocul devine `<pre><code>` pe rândul lui, apoi rândurile de cod, apoi `</code></pre>`:

```text
<pre><code>
if speed &gt; 100 &amp;&amp; ready:
    run(&lt;motor&gt;)
</code></pre>
```

Un bloc de cod închide ce era deschis înaintea lui. Dacă textul se termină în interiorul unui bloc, închide oricum blocul. Acum Tudor are serile de vineri libere.
