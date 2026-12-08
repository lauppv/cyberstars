Un om care merge pe sârmă la circ are o plasă sub ea. În cele mai multe seri, nimeni n-o folosește. Dar când alunecă, cade în plasă, iese din ea și spectacolul merge mai departe. Și JavaScript are o plasă.

## Când nu vine niciun răspuns

`response.ok` se ocupă de un răspuns care e o eroare. Dar uneori nu vine deloc niciun răspuns: telefonul n-are semnal, Wi-Fi-ul s-a oprit, adresa nu există. Atunci promise-ul lui `fetch` dă greș, iar `await` **aruncă** o eroare chiar acolo. Restul funcției nu mai rulează, pagina spune la nesfârșit „Loading...”, iar consola arată `Failed to fetch`.

## `try` și `catch`

Pune codul care ar putea arunca o eroare în `try { }`. Dacă ceva din el aruncă, JavaScript se oprește acolo și sare în `catch { }`, plasa:

```js
async function incarcaStiri() {
  try {
    const raspuns = await fetch("https://school.example/news");
    const stiri = await raspuns.json();
    randStiri.textContent = `${stiri.length} stiri azi`;
  } catch (eroare) {
    randStiri.textContent = "Nu e conexiune cu scoala.";
  }
}
```

- Când totul merge, `catch` nu rulează niciodată.
- Când ceva aruncă, rândurile de după el din `try` sunt sărite, iar `catch` rulează cu eroarea în parametrul lui (`eroare`, sau orice nume vrei).
- Oricum ar fi, scriptul merge mai departe după tot `try...catch`-ul, iar consola nu arată nicio eroare: a fost prinsă.

Verificarea ta `if (!response.ok)` rămâne în `try`, așa cum e. Un răspuns care e o eroare nu e aruncat, așa că `catch` nu-l vede.

Ca s-o încerci în previzualizare, greșește o literă la începutul adresei, ca `https://cyberstarz.app`. Acolo nu răspunde niciun calculator.

## Strică-l intenționat

Prinde eroarea, apoi nu face nimic cu ea: `catch (eroare) { }`. Consola tace, iar pagina tot spune la nesfârșit „Loading...”. O plasă care ascunde căderea e mai rea decât o eroare pe care o poți citi. Spune-i mereu vizitatorului. Apoi scrie `throw eroare;` la finalul lui `catch`. Eroarea cade din nou din plasă, iar consola o arată.

---

## Misiune: Fără semnal

**Ce vei vedea**: fără conexiune, rândul spune:

```text
No connection to the tracker.
```

Consola nu arată nicio eroare. Cu conexiune, totul merge ca înainte, și cu un răspuns care e o eroare.

Trackerul ar trebui să meargă în continuare când nu e deloc conexiune.

- În `loadShips`, codul care cere și citește răspunsurile e în `try`.
- Când nu vine niciun răspuns, `catch` scrie în `#tracker-status` `No connection to the tracker.`.
- Nu e aruncat nimic în afara funcției.
- Un răspuns care e o eroare spune în continuare `The tracker didn't answer: `, apoi statusul lui.

Un `catch` care nu scrie nimic lasă pagina să spună că se încarcă.
