Gândește-te din nou la o pagină de ziar: numele ziarului sus, numărul paginii jos, iar între ele știrile pe care ai venit să le citești. Partea de sus și cea de jos sunt la fel pe fiecare pagină. Știrile sunt motivul pentru care **există** pagina asta.

## `<main>`

`<main>` conține partea proprie a paginii: tot ce e între header și footer și ține doar de pagina asta.

```html preview
<header>
  <p>Clubul de sah</p>
  <nav>
    <a href="index.html">Acasa</a>
    <a href="partide.html">Partide</a>
  </nav>
</header>
<main>
  <h1>Bine ai venit</h1>
  <p>Ne vedem in fiecare vineri dupa scoala.</p>
  <p>Jucatorii noi sunt mereu bineveniti.</p>
</main>
<footer>
  <p>Clubul de sah · Sala 12 · Scoala Nord</p>
</footer>
```

Pagina arată la fel ca fără `<main>`. Dar acum browserul știe unde începe și unde se termină partea proprie a paginii. Lecția următoare îți arată cine folosește asta.

Cel mai mare titlu al paginii ține de pagină, așa că și el merge în `<main>`.

## Unul pe fiecare pagină

O pagină are un `<main>`, și doar unul. Stă lângă header și footer, niciodată în ele, iar ele nu intră niciodată în el:

```html
<body>
  <header>...</header>
  <main>...</main>
  <footer>...</footer>
</body>
```

Trei părți, una după alta: partea de sus, partea proprie a paginii, partea de jos.

## Strică-l intenționat

Mută `<header>` în `<main>`:

```html preview
<main>
  <header>
    <p>Clubul de sah</p>
    <nav>
      <a href="index.html">Acasa</a>
      <a href="partide.html">Partide</a>
    </nav>
  </header>
  <h1>Bine ai venit</h1>
  <p>Ne vedem in fiecare vineri dupa scoala.</p>
</main>
```

Tot arată la fel, așa că nimic nu te avertizează. Dar acum numele clubului și meniul contează drept conținutul propriu al paginii. O unealtă care sare direct la partea proprie a paginii ajunge din nou la meniu, pe fiecare pagină. Ține cele trei părți una lângă alta.

---

## Misiune: Partea proprie a paginii

**Ce vei vedea**: deschide lista echipajului, dă click dreapta pe titlul ei și alege **Inspect**. Găsești headerul, apoi un `<main>` cu titlul, butoanele, listele și cardurile în el, apoi footerul.

Fiecare pagină a site-ului tău are acum un header și un footer. Între ele e ce conține pagina: cardurile echipajului, zborurile, formularul de rezervare.

- Pe fiecare pagină, tot ce e între header și footer e într-un singur `<main>`.
- Și cel mai mare titlu e în el.
- Headerul și footerul rămân în afara lui: headerul înainte, iar footerul după.
