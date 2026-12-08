Ai încercat vreodată să atingi un link mititel pe telefon și ai nimerit linkul de lângă? Degetele sunt mult mai mari decât săgeata mouse-ului. Un link care e doar cât cuvintele lui e o țintă mică. Site-urile bune fac linkurile mai mari.

## Padding pe un link

Padding-ul face o cutie mai mare fără să-i schimbe textul. Un clic oriunde pe padding contează ca un clic pe link:

```css preview
<style>
  .linkuri a {
    background-color: lightyellow;
  }

  /* show */
  .linkuri a {
    padding: 8px 12px;
  }
  /* /show */
</style>
<p class="linkuri">
  <a href="index.html">Acasa</a>
  <a href="jocuri.html">Jocuri</a>
  <a href="membri.html">Membri</a>
  <a href="reguli.html">Reguli</a>
  <a href="contact.html">Contact</a>
  <a href="poze.html">Poze</a>
  <a href="noutati.html">Noutati</a>
  <a href="inscriere.html">Intra in club</a>
</p>
```

Dar un link e **inline**, iar cutiile inline nu prea își folosesc padding-ul sus și jos. Padding-ul se vede, dar acoperă rândurile de deasupra și de dedesubt și nu împinge nimic. Rezolvarea e cutia pe care tocmai ai cunoscut-o:

```css preview
<style>
  .linkuri a {
    background-color: lightyellow;
  }

  /* show */
  .linkuri a {
    display: inline-block;
    padding: 8px 12px;
  }
  /* /show */
</style>
<p class="linkuri">
  <a href="index.html">Acasa</a>
  <a href="jocuri.html">Jocuri</a>
  <a href="membri.html">Membri</a>
  <a href="reguli.html">Reguli</a>
  <a href="contact.html">Contact</a>
  <a href="poze.html">Poze</a>
  <a href="noutati.html">Noutati</a>
  <a href="inscriere.html">Intra in club</a>
</p>
```

Acum fiecare link e o plăcuță adevărată, cu 8 pixeli de spațiu deasupra și dedesubtul cuvintelor și 12 pe laterale. Poți da clic sau poți atinge oriunde pe ea.

## Cât de mare?

O regulă bună: tot ce ating oamenii pe telefon ar trebui să aibă cel puțin cam **44 de pixeli** înălțime, cât vârful unui deget. Pentru un meniu pe calculator, puțin mai mic e în regulă, dar mai mult spațiu e mereu mai ușor.

## Strică-l intenționat

Dă-le linkurilor padding, dar lasă-le inline. Uită-te la padding-ul unui link cu Inspect: cutia e acolo. Dar pe o pagină cu mai multe rânduri de linkuri, padding-ul unui rând acoperă linkurile rândului următor. Un link care trebuie să fie o țintă adevărată e `inline-block`.

---

## Misiune: Ușor de atins

**Ce vei vedea**: orice link din meniu e o țintă mai mare, cu spațiu în jurul cuvintelor, iar spațiul ăla face parte din link.

Linkurile din meniul tău sunt doar cât cuvintele lor.

- Pe fiecare pagină, orice link din meniu are cel puțin 32 de pixeli înălțime.
- Orice link din meniu are cel puțin 8 pixeli de spațiu în stânga și în dreapta lui.
- Meniul crește ca să țină linkurile: are și el cel puțin 32 de pixeli înălțime.

Dacă padding-ul linkurilor acoperă marginile meniului, citește din nou Strică-l intenționat.
