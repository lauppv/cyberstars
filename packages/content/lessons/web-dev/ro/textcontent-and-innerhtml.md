`textContent` scrie cuvinte simple. Fiecare caracter apare exact cum l-ai scris. Scrie `<strong>Salut</strong>` și pagina arată tag-urile însele, cu parantezele unghiulare. Uneori vrei ca tag-urile să **funcționeze**, ca un cuvânt să apară îngroșat.

## `innerHTML`

`innerHTML` e ca `textContent`, dar browserul citește ce pui în el ca **HTML**:

```js
document.querySelector("#nota").innerHTML = "<strong>Ana</strong> a intrat in club";
```

```text
Ana a intrat in club        („Ana” ingrosat)
```

Browserul construiește un element `<strong>` adevărat în `#nota`, ca și cum l-ai fi scris în fișierul HTML.

Acum uită-te la `textContent`:

```js
document.querySelector("#nota").textContent = "<strong>Ana</strong> a intrat in club";
```

```text
<strong>Ana</strong> a intrat in club
```

Tag-urile apar ca niște caractere simple. Nimic nu e îngroșat.

## Cum îl citești

Când citești `innerHTML`, primești HTML-ul din element, cu tag-urile lui:

```js
console.log(document.querySelector("#nota").innerHTML);
```

```text
<strong>Ana</strong> a intrat in club
```

Dar `textContent` dă doar cuvintele: `Ana a intrat in club`.

## Strică-l intenționat

Uită să închizi un tag:

```js
nota.innerHTML = "<strong>Ana a intrat in club";
```

Browserul îl închide în locul tău, la sfârșit, așa că toată propoziția e îngroșată. Ca într-un fișier HTML, închide ce deschizi.

---

## Misiune: Ultimul sosit

**Ce vei vedea**: sub butoanele pentru recruți, după un click pe `Add a rookie`, un paragraf spune:

```text
Rookie 1 just arrived        („Rookie 1” ingrosat)
```

Lista echipajului spune cine a sosit ultimul, cu numele îngroșat.

- Sub butoanele pentru recruți, adaugă un paragraf cu id-ul `latest`.
- Fiecare click pe `Add a rookie` scrie în el numele noului recrut, într-un `<strong>`.
- După nume vine ` just arrived`.
