Să adaugi e doar jumătate din treabă. Notificările de pe telefon dispar când le tragi cu degetul. O aplicație de sarcini le taie pe cele terminate. Un joc scoate monedele pe care le aduni. Și elementele pot pleca de pe pagină.

## `remove()`

Fiecare element are o metodă `remove`, care îl scoate de pe pagină:

```js
document.querySelector("#reclama").remove();
```

Elementul cu id-ul `reclama` a dispărut, ca și cum n-ar fi fost niciodată în HTML. Tot ce vine după el urcă în locul lui.

## Cum scoți ultimul element

Un selector poate alege ultimul element dintr-o listă, ca în CSS:

```js
document.querySelector("#jocuri li:last-child").remove();
```

`li:last-child` e `li`-ul care e ultimul în lista lui. Pune asta pe un buton și fiecare click scoate elementul care e ultimul **în momentul acela**: întâi darts, apoi carti, apoi sah.

## Dispărut de pe pagină, nu din fișier

Ca de obicei, scriptul schimbă pagina în browser. Fișierul HTML are în continuare toate elementele. Reîncarcă și sunt toate înapoi.

## Strică-l intenționat

Continuă să scoți după ce lista e goală:

```js
document.querySelector("#jocuri li:last-child").remove();
```

Când nu mai rămâne niciun `li`, `querySelector` dă `null`, iar consola spune:

```text
TypeError: Cannot read properties of null (reading 'remove')
```

`null` nu are `remove`. Vei învăța să verifici asta în partea 3. Deocamdată e destul să știi ce înseamnă eroarea.

---

## Misiune: Scoate-l pe ultimul

**Ce vei vedea**: lângă `Add a rookie`, un buton spune `Remove the last`. Adaugă doi recruți, apoi dă click pe el: `Rookie 2` a dispărut, iar `Rookie 1` e din nou ultimul nume.

Uneori un recrut a fost adăugat din greșeală și trebuie să plece.

- Adaugă un buton cu id-ul `remove-last`.
- Butonul spune `Remove the last`.
- Fiecare click scoate ultimul element al listei echipajului, oricare ar fi el în momentul acela.

Ultimul element poate fi altul la fiecare click, așa că găsește-l din nou de fiecare dată.
