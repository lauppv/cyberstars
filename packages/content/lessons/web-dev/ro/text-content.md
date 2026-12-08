Într-o gară, tabla cu trenuri se schimbă singură: ora unui tren, apoi „Întârziat”, apoi „Îmbarcare”. Nimeni nu vopsește tabla din nou. Un program schimbă cuvintele. Acum scriptul tău poate găsi un element, deci îi poate citi cuvintele și le poate și schimba.

## Citire: `textContent`

`textContent` e textul din interiorul unui element:

```js
const titlu = document.querySelector("h1");
console.log(titlu.textContent);
```

```text
Jocurile mele preferate
```

Acum consola arată cuvintele titlului, nu doar `<h1>`.

## Scriere: dă-i o valoare nouă

Pune un string nou în `textContent` și pagina se schimbă:

```js
const nota = document.querySelector("#nota");
nota.textContent = "Clubul e deschis azi";
```

Orice spunea elementul înainte, acum spune „Clubul e deschis azi”. Pagina îl arată imediat.

Un mod des folosit: un element gol în HTML, care așteaptă să fie umplut:

```html
<p id="nota"></p>
```

Paragraful nu arată nimic până nu scrie scriptul în el.

## Pagina s-a schimbat, fișierul nu

Deschide fișierul `.html`: spune tot ce spunea. JavaScript schimbă pagina **în browser**, nu fișierele tale. Reîncarcă și scriptul rulează din nou de la început.

## Strică-l intenționat

Scrie într-un element care nu există:

```js
document.querySelector("#notite").textContent = "Deschis azi";
```

```text
TypeError: Cannot set properties of null (setting 'textContent')
```

`querySelector` n-a găsit nimic, așa că a dat `null`, iar `null` nu are text de schimbat. Când vezi „of null”, verifică selectorul dinaintea lui.

Ține minte de ce au scripturile `defer`: asta merge doar după ce pagina e citită.

---

## Misiune: Rândul de stare

**Ce vei vedea**: `crew.html` arată rândul ăsta sub primul paragraf:

```text
Directory checked
```

Iar consola arată cel mai mare titlu al paginii, cuvânt cu cuvânt, pe lângă celelalte rânduri.

Lista echipajului primește un rând de stare, scris de scriptul ei.

- `crew.html` are un paragraf gol cu id-ul `status`, sub primul paragraf. Lecțiile următoare îl folosesc.
- Când se deschide pagina, scriptul scrie în el `Directory checked`.
- Consola arată textul celui mai mare titlu al paginii.
- Scriptul citește textul ăsta din pagină. Nu-l scrie el.
