Deschide un manual de școală. Pe copertă e titlul cărții, apoi capitole, iar în fiecare capitol sunt subcapitole mai mici. Vezi repede care e care: cu cât titlul e mai mare, cu atât e mai mare partea pe care o începe.

O pagină web are același fel de niveluri. Pe cel mai mare îl știi deja, `<h1>`. Mai sunt încă cinci.

## Șase niveluri

```html preview
<h1>Jocurile mele preferate</h1>
<h2>Jocuri de masa</h2>
<h3>Sah</h3>
<h4>Deschideri</h4>
<h5>Partida italiana</h5>
<h6>Prima ei mutare</h6>
```

Pagina arată șase titluri. Fiecare e puțin mai mic decât cel de deasupra.

Numărul e **nivelul**. `h1` e nivelul 1: numele întregii pagini. `h2` începe o parte mare a paginii. `h3` începe o parte mai mică într-un `h2`, și tot așa, până la `h6`. Cele mai multe pagini au nevoie doar de primele trei.

## Titluri cu text sub ele

Un titlu începe o parte, iar textul acelei părți vine după el:

```html preview
<h1>Jocurile mele preferate</h1>

<h2>Jocuri de masa</h2>
<p>Le tinem in dulapul de langa fereastra.</p>

<h3>Sah</h3>
<p>Joc cu bunicul in fiecare duminica.</p>

<h3>Monopoly</h3>
<p>Partidele noastre tin ore intregi.</p>

<h2>Jocuri video</h2>
<p>Doar in weekend.</p>
```

Citește-o ca pe cuprinsul de la începutul unei cărți:

```text
Jocurile mele preferate
  Jocuri de masa
    Sah
    Monopoly
  Jocuri video
```

Șah și Monopoly sunt amândouă `h3`, pentru că amândouă sunt părți din Jocuri de masă. Jocuri video e din nou un `h2`. E o parte mare nouă, lângă Jocuri de masă, nu în ea.

Rândurile goale dintre părți nu apar pe pagină. Ele doar fac fișierul mai ușor de citit.

## Strică-l intenționat

Fă din Jocuri video un `h3`:

```html preview
<h1>Jocurile mele preferate</h1>

<h2>Jocuri de masa</h2>
<p>Le tinem in dulapul de langa fereastra.</p>

<h3>Sah</h3>
<p>Joc cu bunicul in fiecare duminica.</p>

<!-- show -->
<h3>Jocuri video</h3>
<!-- /show -->
<p>Doar in weekend.</p>
```

Pe pagină arată doar puțin mai mic. Dar acum pagina spune că Jocuri video e o parte din Jocuri de masă, și nu e adevărat. Unii oameni ascultă pagina cu un screen reader, o aplicație care citește pagina cu voce tare. Ei sar de la un titlu la altul, așa că își fac o idee greșită despre cum e construită pagina.

---

## Misiune: Părțile stației

**Ce vei vedea**: citită ca un cuprins, pagina ta arată cam așa:

```text
Welcome aboard
  About the Station
  Today on Board
    Morning Shift
    Night Shift
```

Fișierul tău `index.html` are titlul și câteva paragrafe. Dă-i paginii niște părți.

- Sub paragrafele tale, adaugă cel puțin două părți.
- Fiecare parte începe cu un titlu `<h2>`.
- A doua parte are în ea cel puțin două părți mai mici.
- Fiecare parte mai mică începe cu un titlu `<h3>`.
- Fiecare `<h3>` are un paragraf chiar sub el.
