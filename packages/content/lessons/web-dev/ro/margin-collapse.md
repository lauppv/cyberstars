Doi oameni stau la coadă. Unul zice „am nevoie de un metru de spațiu în jurul meu”. Celălalt zice „eu am nevoie de un metru și jumătate”. Cât de departe stau unul de altul? Nu doi metri și jumătate: un metru și jumătate le ajunge amândurora. Margin-urile dintre cutii merg la fel.

## Margin-urile nu se adună

Iată două cutii, una sub alta:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .membru {
    background-color: #1e3a5f;
    padding: 16px;
  }

  /* show */
  .membru {
    margin-top: 20px;
    margin-bottom: 30px;
  }
  /* /show */
</style>
<div class="membru">
  <h3>Ana Popescu</h3>
  <p>Joaca sah duminica.</p>
</div>
<div class="membru">
  <h3>Mihai Ionescu</h3>
  <p>Se ocupa de jocurile de carti.</p>
</div>
```

Te-ai aștepta la 30 + 20 = 50 de pixeli între doi membri: margin-ul de jos al primului plus margin-ul de sus al celui de-al doilea. Dar sunt doar **30**. Când margin-ul de sub o cutie se întâlnește cu margin-ul de deasupra cutiei următoare, devin un singur margin, cât cel mai mare dintre ele. Asta se numește **margin collapse**, adică margin-urile se contopesc.

Browserul face asta intenționat. Paragrafele au un margin deasupra și dedesubt. Fără contopire, spațiul dintre două paragrafe ar fi dublu față de spațiul din capul paginii.

## Când se întâmplă

Margin-urile se contopesc doar:

- **sus și jos**, între cutii puse una peste alta. Margin-urile de alături nu se contopesc niciodată;
- **margin-urile**, niciodată padding-ul. Padding-ul se adună mereu, pentru că e în fiecare cutie.

## Inspect îți arată

Inspectează prima cutie, apoi pe a doua. Amândouă își arată margin-urile cu portocaliu, iar cele două părți portocalii **se acoperă** în gol. Asta e contopirea.

## Strică-l intenționat

Vrei 50 de pixeli între membri. Să mărești ambele margin-uri nu merge cum crezi:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  .membru {
    background-color: #1e3a5f;
    padding: 16px;
  }

  /* show */
  .membru {
    margin-top: 25px;
    margin-bottom: 25px;
  }
  /* /show */
</style>
<div class="membru">
  <h3>Ana Popescu</h3>
  <p>Joaca sah duminica.</p>
</div>
<div class="membru">
  <h3>Mihai Ionescu</h3>
  <p>Se ocupa de jocurile de carti.</p>
</div>
```

Primești 25, nu 50. Ca să ai 50, dă-i totul unei singure laturi: `margin-bottom: 50px`, și deloc margin sus.

---

## Misiune: Golul potrivit

**Ce vei vedea**: golul dintre fiecare card de pe `crew.html` și următorul crește la 24 de pixeli sau mai mult.

Cardurile ar trebui să stea mai departe unul de altul. Folosește Inspect ca să vezi margin-urile cardurilor și verifică dacă două dintre ele se acoperă.

- Sunt cel puțin 24 de pixeli între fiecare card și următorul.
