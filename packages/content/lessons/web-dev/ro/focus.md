Nu toată lumea folosește un mouse. Unii oameni se mișcă pe o pagină cu tasta **Tab**: fiecare apăsare sare la următorul link sau buton. Încearcă acum, pe orice site. De unde știi unde ești? Un inel sau un chenar apare în jurul linkului care e gata. Linkul acela are **focusul**.

## `:focus`

```css preview
<style>
  /* show */
  a:focus {
    outline: 3px solid gold;
  }
  /* /show */
</style>
<p><a href="jocuri.html">Jocurile noastre</a> · <a href="membri.html">Membri</a> · <a href="reguli.html">Reguli</a></p>
```

Asta înseamnă „un link, cât timp are focusul”. Apasă Tab până ajungi la un link: în jurul lui apare o linie aurie groasă. Apasă Enter și linkul se deschide. Exemplul ăsta e o singură pagină, așa că aici un rând de dedesubt spune ce pagină s-ar deschide.

`outline` e ca o bordură și se scrie la fel. Dar nu ocupă loc: e desenat în jurul elementului fără să mute nimic. De aceea e folosit pentru focus: nimic de pe pagină nu sare când apeși Tab.

## Nu-l lua niciodată

Browserele desenează singure un inel subțire de focus. Unii cred că arată urât și îl scot cu `outline: none`. Nu face asta! Pentru cineva care folosește tastatura, e singurul mod de a vedea unde e. Schimbă-l în ceva care se potrivește cu pagina ta și fă-l clar, dar păstrează mereu unul.

## Strică-l intenționat

Scoate outline-ul:

```css preview
<style>
  /* show */
  a:focus {
    outline: none;
  }
  /* /show */
</style>
<p><a href="jocuri.html">Jocurile noastre</a> · <a href="membri.html">Membri</a> · <a href="reguli.html">Reguli</a></p>
```

Acum apasă Tab de câteva ori. Unde ești? Nu-ți dai seama. Imaginează-ți să te miști așa pe un site întreg.

---

## Misiune: Unde sunt?

**Ce vei vedea**: apasă Tab pe orice pagină. Primul link din meniu primește un outline gros, într-o culoare aleasă de tine, iar fiecare apăsare îl mută la următorul link.

Cine se mișcă pe site-ul tău cu tasta Tab ar trebui să vadă mereu clar pe ce link e.

- Un link cu focus are un outline gros de cel puțin 2 pixeli.
- Stilul outline-ului e unul ales de tine, nu cel al browserului.
