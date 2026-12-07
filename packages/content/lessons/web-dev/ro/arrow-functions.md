Într-un mesaj către un prieten, poți scrie „mâine” ca „mn”. Același înțeles, cu mai puține litere. Și JavaScript are un fel mai scurt de a scrie o funcție: **funcția săgeată** (în engleză, **arrow function**). Ai folosit-o deja, în `addEventListener("click", () => { ... })`.

## O funcție săgeată într-o variabilă

Iată o funcție pe care știi s-o scrii:

```js
function dublu(numar) {
  return numar * 2;
}
```

Aceeași funcție, scrisă cu o săgeată:

```js
const dublu = (numar) => {
  return numar * 2;
};

console.log(dublu(21));
```

```text
42
```

Citește-o de la stânga la dreapta:

- `const dublu =` face o variabilă, ca întotdeauna. Ce intră în ea e o funcție;
- `(numar)` conține parametrii, ca după numele unei funcții;
- `=>` e săgeata: „asta duce la”. O scrii ca `=` și `>`;
- între `{` și `}`: pașii, cu `return`, ca înainte.

O apelezi la fel: `dublu(21)`. Rândul se termină cu `;`, ca orice rând care face un `const`.

## Cea scurtă, care dă înapoi

Multe funcții doar calculează o valoare și o dau înapoi. Pentru ele, săgeata are o formă scurtă: fără acolade și fără `return`.

```js
const dublu = (numar) => numar * 2;

console.log(dublu(5));
```

```text
10
```

Fără acolade după săgeată, funcția dă înapoi singură valoarea de după `=>`. Merge și pentru un text:

```html preview
<p id="pret"></p>
<script>
  const randPret = (bilete) => `${bilete} bilete costa ${bilete * 20} de lei`;

  document.querySelector("#pret").textContent = randPret(3);
</script>
```

Pagina spune:

```text
3 bilete costa 60 de lei
```

Schimbă `randPret(3)` în `randPret(5)` și spune `5 bilete costa 100 de lei`. O funcție fără parametri își păstrează parantezele goale: `const salut = () => "Salut!";`.

## Strică-l intenționat

Păstrează acoladele, dar lasă deoparte `return`:

```js
const dublu = (numar) => {
  numar * 2;
};

console.log(dublu(21));
```

```text
undefined
```

Nicio eroare, dar nici vreun răspuns. Cu acolade, pașii sunt un bloc obișnuit, iar un bloc nu dă înapoi nimic fără `return`. Așa că alege una dintre cele două forme: fără acolade și fără `return` sau cu acolade și cu `return`.

---

## Misiune: Câte articole?

**Ce vei vedea**: sub primul paragraf al wiki-ului, pagina spune:

```text
3 articles in the wiki
```

Prima pagină a wiki-ului, `wiki.html`, încă nu are niciun script. Editorul are pentru ea un fișier nou, gol: `wiki.js`.

- `wiki.html` încarcă `wiki.js` din head-ul ei, cu `defer`, cum își încarcă și celelalte pagini scripturile.
- Sub primul paragraf al wiki-ului, un element cu id-ul `article-count` spune câte articole conține lista `.wiki-list`, apoi ` articles in the wiki`.
- Scriptul numără articolele de pe pagină. Când cineva adaugă un articol în listă, rândul e corect, fără nicio schimbare în `wiki.js`.
- O funcție săgeată, păstrată într-o variabilă, primește numărul și dă înapoi tot rândul.
