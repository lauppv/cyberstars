Uită-te la pagina unei cărți care are un citat pe ea. Adesea e o singură linie, pe partea stângă a citatului, ca să-l scoată în evidență. Nu o cutie de jur împrejur, ci doar o parte. Și o bordură poate fi așa.

## Bordura unei singure părți

Fiecare parte are propria proprietate de bordură, scrisă ca `border`:

```css preview
<style>
  .citat {
    padding-left: 12px;
  }

  /* show */
  .citat {
    border-left: 4px solid gold;
  }
  /* /show */
</style>
<p>Bunicul meu zice mereu:</p>
<p class="citat">Gandeste de doua ori, muta o data.</p>
```

Vezi o linie aurie, groasă de 4 pixeli, doar pe partea stângă. Celelalte părți nu au bordură.

Există câte una pentru fiecare parte: `border-top`, `border-right`, `border-bottom`, `border-left`. O linie sub un titlu e adesea un `border-bottom`:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
  }

  /* show */
  h2 {
    border-bottom: 1px solid #2c4a7a;
  }
  /* /show */
</style>
<h2>Jocuri de masa</h2>
<p>Le tinem in dulapul de langa fereastra.</p>
```

Nu e ca `text-decoration: underline`. O bordură de jos merge pe toată lățimea cutiei, nu doar sub cuvinte. Și poate avea orice grosime și orice culoare.

## O parte și celelalte

Poți să-i dai unei cutii o bordură de jur împrejur, apoi să schimbi o parte după ea:

```css preview
<style>
  .citat {
    padding: 8px 12px;
  }

  /* show */
  .citat {
    border: 1px solid gray;
    border-left: 6px solid gold;
  }
  /* /show */
</style>
<p>Bunicul meu zice mereu:</p>
<p class="citat">Gandeste de doua ori, muta o data.</p>
```

Subțire și gri de jur împrejur, groasă și aurie în stânga. Pentru partea pe care o au în comun, câștigă declarația de mai târziu.

## Strică-l intenționat

Schimbă ordinea celor două rânduri:

```css preview
<style>
  .citat {
    padding: 8px 12px;
  }

  /* show */
  .citat {
    border-left: 6px solid gold;
    border: 1px solid gray;
  }
  /* /show */
</style>
<p>Bunicul meu zice mereu:</p>
<p class="citat">Gandeste de doua ori, muta o data.</p>
```

Linia aurie a dispărut. `border` setează toate cele patru părți. Vine a doua, așa că schimbă înapoi și partea stângă. Scrie întâi regula generală și după ea pe cea specială.

---

## Misiune: Marginea tablei de serviciu

**Ce vei vedea**: lista de serviciu de pe `crew.html` are o linie aurie groasă pe partea stângă și nicio bordură pe celelalte părți. Colțurile din stânga, unde e linia, sunt pătrate, iar cele din dreapta sunt rotunde.

Tabla de serviciu ar trebui să arate ca o pagină cu un citat, cu o linie pe o parte.

- Lista de serviciu are o bordură în stânga, groasă de cel puțin 3 pixeli.
- Nu are bordură sus, în dreapta și jos.
- Cele două colțuri din dreapta sunt rotunde.
- Cele două colțuri din stânga sunt pătrate.
