Prietenul tău ți-a primit mesajul: „mașinuță roșie, 4 roți, un 7 pe ușă”. Când îl citește, poate construi aceeași mașinuță din cuburile lui. Un text JSON e mesajul. Ca să lucreze din nou cu datele, un program trebuie să-l citească înapoi.

## Un text JSON e doar litere

Un text JSON arată ca un obiect, dar e un text:

```js
const text = '{"nume":"Ana","scor":12}';
console.log(text.nume);
```

```text
undefined
```

Un text n-are proprietatea `nume`. Ca să folosești datele, transformă textul înapoi într-un obiect.

## `JSON.parse`

`JSON.parse` citește un text JSON și dă înapoi datele pe care le descrie:

```js
const text = '{"nume":"Ana","scor":12}';
const jucator = JSON.parse(text);

console.log(jucator.nume);
console.log(jucator.scor + 1);
```

```text
Ana
13
```

`jucator` e din nou un obiect, cu proprietățile lui. Scorul e un număr adevărat, așa că `+ 1` adună la el. `JSON.parse` e opusul lui `JSON.stringify`: unul transformă datele într-un text, iar celălalt transformă un text în date.

Uită-te la ghilimelele din primul rând. Textul JSON folosește ghilimele duble înăuntru, așa că textul JavaScript din jurul lui folosește ghilimele simple. Un text JSON pe care îl primești de pe o pagină sau dintr-o căsuță n-are nevoie de asta: e deja un text.

## Dintr-o căsuță

Ce scrie un vizitator într-o căsuță e un text, prin `.value`. Dacă e JSON, `JSON.parse` îl transformă în date:

```html preview
<textarea id="lipit">{"animal":"pisica","nume":"Tom"}</textarea>
<button type="button" id="citeste">Citeste</button>
<p id="raspuns"></p>
<script>
  document.querySelector("#citeste").addEventListener("click", () => {
    const date = JSON.parse(document.querySelector("#lipit").value);
    document.querySelector("#raspuns").textContent = `Animal: ${date.animal}, pe nume ${date.nume}`;
  });
</script>
```

Dă click pe buton: pagina spune „Animal: pisica, pe nume Tom”. Schimbă numele din căsuță și dă click din nou.

## Strică-l intenționat

Scrie JSON-ul cu ghilimele simple în căsuță: `{'animal':'pisica'}`. Dă click, iar consola spune ceva ca `SyntaxError: Expected property name or '}' in JSON`. JSON e strict: doar ghilimele duble, cheile între ghilimele și nicio virgulă după ultimul element. `JSON.parse` refuză orice altceva, iar scriptul se oprește la rândul acela.

---

## Misiune: Adu-ți setările

**Ce vei vedea**: un al treilea card, „Bring your settings”, cu o căsuță și un buton. Lipește `{"theme":"light","motion":"less"}` și dă click. Pagina spune `Theme: Light` și `Motion: less`, iar butonul Light e apăsat.

Cineva care și-a ales setările într-un browser ar trebui să le poată aduce în altul: copiază textul de sub setări și îl lipește aici.

- Printre setări, adaugă un card nou, cu un titlu.
- În el, adaugă o căsuță de scris cu id-ul `import`, cu eticheta ei.
- Adaugă un buton cu id-ul `import-button`.
- Un click pe `#import-button` citește textul JSON din `#import`.
- Păstrează mișcarea din text în obiectul `settings` și o arată în `#current-motion`.
- Apoi alege tema din text, cum ar face un click pe butonul temei aceleia.
- Textul de sub setări arată apoi și el setările noi.
