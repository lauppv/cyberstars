O oră pe un ceas arată mereu la fel: două cifre, două puncte, două cifre, ca `09:45`. Vezi imediat că `9:4` sau `09:450` nu e o oră, chiar dacă n-ai mai văzut niciodată numerele astea. Îi știi **forma**. Și un regex poate descrie o formă.

## `\d`: orice cifră

`\d` se potrivește cu o cifră, oricare de la `0` la `9`:

```js
console.log(/\d/.test("Sala 7"));
console.log(/\d/.test("Sala sapte"));
```

```text
true
false
```

## `[ ]`: una dintre astea

Parantezele drepte se potrivesc cu **o singură** literă dintr-o listă. `[abc]` se potrivește cu un `a`, un `b` sau un `c`. O cratimă dă un interval: `[A-Z]` e orice literă mare, `[a-z]` e orice literă mică, iar `[0-9]` e orice cifră, ca `\d`:

```js
console.log(/[A-Z]/.test("salut"));
console.log(/[A-Z]/.test("salut Ana"));
```

```text
false
true
```

## `{ }`: de câte ori

Un număr între acolade spune de câte ori vine lucrul dinaintea lui, unul imediat după altul. `\d{4}` înseamnă patru cifre:

```js
console.log(/\d{4}/.test("Nascut in 2011"));
console.log(/\d{4}/.test("Sala 12"));
```

```text
true
false
```

## `^` și `$`: tot textul

Până acum, un tipar caută o potrivire **oriunde** în text. Asta lasă de multe ori să treacă prea multe:

```js
console.log(/\d{2}:\d{2}/.test("09:45"));
console.log(/\d{2}:\d{2}/.test("109:450"));
```

```text
true
true
```

`109:450` conține `09:45` în el, așa că se potrivește. `^` înseamnă „începutul textului”, iar `$` înseamnă „sfârșitul textului”. Între ele, tiparul trebuie să fie **tot** textul:

```js
console.log(/^\d{2}:\d{2}$/.test("09:45"));
console.log(/^\d{2}:\d{2}$/.test("109:450"));
```

```text
true
false
```

## Într-o pagină

Codurile poștale din România au șase cifre, ca `400001`:

```html preview
<label for="cod">Codul postal</label>
<input id="cod" />
<p id="forma">Sase cifre, te rog</p>
<script>
  const cod = document.querySelector("#cod");
  const forma = document.querySelector("#forma");

  cod.addEventListener("input", () => {
    if (/^\d{6}$/.test(cod.value)) {
      forma.textContent = "Arata ca un cod postal";
    } else {
      forma.textContent = "Sase cifre, te rog";
    }
  });
</script>
```

Scrie `40000`: `Sase cifre, te rog`. Mai scrie o cifră: `Arata ca un cod postal`. O a șaptea cifră sau o literă oriunde și spune din nou `Sase cifre, te rog`.

## Strică-l intenționat

Scoate `^` și `$`:

```js
if (/\d{6}/.test(cod.value)) {
```

Scrie `4000012345`: pagina spune `Arata ca un cod postal`. În el sunt șase cifre la rând, iar nimic nu spune că textul trebuie să se oprească acolo. Când un tipar verifică un răspuns întreg, începe cu `^` și se termină cu `$`.

---

## Misiune: Ecusonul tău

**Ce vei vedea**: sub căsuța pentru email, o căsuță nouă cere numărul ecusonului. Când se deschide pagina, tichetul spune `Badge: No valid badge yet`. Scrie `OS4821`, iar el spune `Badge: OS4821`. Scrie `OS482`: din nou `No valid badge yet`.

Toată lumea de pe stație poartă un ecuson, iar fiecare ecuson are un număr: două litere mari și patru cifre, ca `OS4821`. Stația îl vrea pe rezervare.

- În formular, imediat după căsuța pentru email, adaugă o căsuță cu id-ul `badge-number` și numele `badge`, cu eticheta ei.
- Pe tichet, un element cu id-ul `pass-badge` arată numărul pe măsură ce e scris, când are exact două litere mari și patru cifre.
- Altfel, și cât timp căsuța e goală, spune `No valid badge yet`.
- `os4821`, `OS48215` și `XOS4821` nu sunt numere de ecuson.
