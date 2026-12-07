Într-un joc, bara ta de viață se scurtează de fiecare dată când ești lovit. Nimeni n-a desenat câte o poză pentru fiecare lungime. Jocul calculează un număr și pune lățimea barei după el. Un script poate pune la fel un stil al unui element.

## `element.style`

Fiecare element are o proprietate `style`. Dă-i o valoare unuia dintre stilurile ei și elementul se schimbă imediat:

```html preview
<p id="nota">Intalnirea clubului la cinci</p>
<button type="button" id="marcheaza">Marcheaz-o</button>
<script>
  document.querySelector("#marcheaza").addEventListener("click", () => {
    document.querySelector("#nota").style.color = "orange";
  });
</script>
```

Dă click pe **Marcheaz-o** și nota se face portocalie. Valoarea e un text, scris ca în CSS: `"orange"`, `"bold"`, `"16px"`.

## Două cuvinte devin unul

În CSS, `background-color` are o cratimă. În JavaScript, o cratimă e un minus. Așa că numele își pierde cratima, iar cuvântul următor începe cu literă mare, în camelCase, ca numele variabilelor tale:

| CSS                | JavaScript              |
| ------------------ | ----------------------- |
| `color`            | `style.color`           |
| `background-color` | `style.backgroundColor` |
| `font-size`        | `style.fontSize`        |
| `text-decoration`  | `style.textDecoration`  |

## O mărime dintr-un număr

Bara de viață: un număr scade la fiecare lovitură, iar lățimea barei îl urmează.

```html preview
<style>
  #viata {
    background-color: lightgray;
  }

  #bara {
    background-color: green;
    height: 20px;
    width: 100%;
  }
</style>
<div id="viata"><div id="bara"></div></div>
<button type="button" id="lovit">Au!</button>
<script>
  const bara = document.querySelector("#bara");
  let viata = 100;

  document.querySelector("#lovit").addEventListener("click", () => {
    viata = viata - 10;
    bara.style.width = `${viata}%`;
  });
</script>
```

Dă click pe **Au!**: bara are 90% lățime. Încă un click: 80%. O mărime are nevoie de unitatea ei, ca în CSS. Aici, template literal-ul unește numărul și `%` într-un singur text: `"90%"`.

## Strică-l intenționat

Păstrează cratima:

```js
bara.style.background-color = "red";
```

Imediat ce se deschide pagina, consola arată:

```text
SyntaxError: Invalid left-hand side in assignment
```

JavaScript citește `bara.style.background - color`, o scădere, și nu poate pune o valoare în ea. Tot scriptul se oprește, așa că nimic de pe pagină nu mai merge. Scrie `backgroundColor`.

Acum uită unitatea:

```js
bara.style.width = viata;
```

Nicio eroare, dar bara nu se mișcă niciodată. O mărime fără unitatea ei nu înseamnă nimic pentru browser, așa că păstrează mărimea veche. Scrie `` `${viata}%` ``.

---

## Misiune: Text mai mare

**Ce vei vedea**: sub numărul de articole, pagina spune `Text size:`, cu două butoane. Dă click o dată pe **Bigger** și tot textul de pe pagină e puțin mai mare.

O parte din echipaj citește wiki-ul de departe, pe ecranul mare din sala de mese. Prima pagină primește două butoane care schimbă mărimea întregului ei text.

Fiecare mărime de text din `style.css` e în `rem`, iar `1rem` e mărimea fontului elementului `html` al paginii: 16px la început. Schimbă mărimea fontului elementului `html` și tot textul crește odată cu ea.

- Adaugă două butoane, cu id-urile `text-bigger` și `text-smaller`.
- Mărimea pornește de la 16px.
- Fiecare click pe `#text-bigger` face mărimea fontului elementului `html` cu 2px mai mare: 18px, apoi 20px și așa mai departe.
- Fiecare click pe `#text-smaller` o face cu 2px mai mică.
- Click-urile se adună, în orice ordine: bigger, bigger, smaller dă 18px.
