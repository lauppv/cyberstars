Deschide un ziar la orice pagină. Numele ziarului e sus, iar jos sunt data și numărul paginii. Fiecare pagină arată la fel sus și jos, așa că știi mereu ce ziar citești. Site-urile fac la fel, iar HTML are un tag pentru partea de sus și unul pentru partea de jos.

## `<header>`

Un **header** e partea de sus a unei pagini: numele site-ului și, de multe ori, meniul lui. Stă chiar la începutul lui `<body>`:

```html preview
<header>
  <p>Clubul de sah</p>
  <nav>
    <a href="index.html">Acasa</a>
    <a href="partide.html">Partide</a>
  </nav>
</header>
<h1>Bine ai venit</h1>
<p>Ne vedem in fiecare vineri dupa scoala.</p>
```

Vezi numele clubului, meniul, apoi pagina. Arată exact cum ar arăta și fără `<header>`. Ca `<nav>`, un header nu are un aspect al lui. Îi spune browserului ce **este** partea asta: partea de sus a paginii, cea care e la fel peste tot.

## `<footer>`

Un **footer** e partea de jos a unei pagini: cine a făcut site-ul, o adresă, un fel de a le scrie. Stă chiar la sfârșitul lui `<body>`, după tot restul:

```html preview
<h1>Bine ai venit</h1>
<p>Ne vedem in fiecare vineri dupa scoala.</p>
<footer>
  <p>Clubul de sah · Sala 12 · Scoala Nord</p>
  <p>Facut de membrii clubului.</p>
</footer>
```

Din nou, nu e nimic nou de văzut. Dar acum pagina are un sfârșit clar, iar browserul știe că ultimele două rânduri sunt despre site, nu despre pagina asta.

## La fel pe fiecare pagină

Ca meniul, headerul și footerul sunt copiate pe fiecare pagină a site-ului. Vizitatorii învață o dată unde sunt numele și adresa și le găsesc în același loc pe fiecare pagină.

Un header conține mai mult decât un meniu, așa că meniul merge **în** el:

```html
<header>
  <p>Clubul de sah</p>
  <nav>...</nav>
</header>
```

## Strică-l intenționat

`<header>` și `<head>` seamănă, dar sunt foarte diferite. `<head>` e partea ascunsă a paginii, cu titlul și `<meta>`. Scrie `<head>` în body în loc de `<header>`. Pagina arată la fel, dar browserul aruncă tagul, așa că acum nu mai e niciun header.

Apoi pune înapoi `<header>`, dar uită tagul lui de închidere, `</header>`. Pagina tot arată la fel. Dă click dreapta pe ea și alege **Inspect**: acum headerul conține **toată pagina**, până la footer. Browserul închide un tag doar unde îi spui tu sau chiar la sfârșit.

---

## Misiune: Același sus și același jos

**Ce vei vedea**: fiecare pagină arată așa sus și jos, cu propriul conținut între ele:

```text
Orbital Station 7
Home  Crew  Schedule  Boarding

(pagina)

Orbital Station 7 · Docking Ring B · Low Earth Orbit
Written by the crew, for everyone on board and back on Earth.
```

Fiecare pagină a site-ului tău începe cu meniul, dar nimic nu spune ce site e ăsta. Iar paginile se opresc pur și simplu după ultimul lor rând.

- Fiecare pagină începe cu un header.
- Headerul conține numele stației, `Orbital Station 7`, într-un element cu clasa `site-name`, și meniul.
- Fiecare pagină se termină cu un footer.
- Footerul conține adresa stației (Orbital Station 7, Docking Ring B, Low Earth Orbit) și un rând al tău despre site.
- Linkurile din meniu merg în continuare, pe fiecare pagină.

Headerul merge în `<body>`, nu în `<head>`.
