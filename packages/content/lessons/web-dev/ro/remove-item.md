Când îi împrumuți tableta unui prieten, poate te deconectezi întâi din jocuri, ca el să pornească de la zero. Jocul nu uită totul pentru totdeauna: te uită doar pe **tine**. O pagină poate uita un singur lucru pe care l-a salvat și le poate păstra pe celelalte.

## `removeItem`

`removeItem` șterge ce e salvat sub o cheie:

```js
localStorage.setItem("porecla", "Fulger");
localStorage.removeItem("porecla");

console.log(localStorage.getItem("porecla"));
```

```text
null
```

După `removeItem`, cheia a dispărut, ca și cum n-ar fi fost salvată niciodată: `getItem` dă din nou `null`, ca la o primă vizită. Celelalte chei rămân unde sunt.

## Uiți, apoi o iei de la capăt

Ștergerea valorii salvate nu schimbă pagina deschisă: variabilele țin tot valorile vechi. Așa că un buton „uită” face de obicei două lucruri. Scoate valoarea salvată și pune pagina înapoi cum ar vedea-o o primă vizită:

```html preview
<p id="afisat"></p>
<button type="button" id="uita">Uita-mi numele</button>
<script>
  const arata = () => {
    const nume = localStorage.getItem("porecla") ?? "strainule";
    document.querySelector("#afisat").textContent = `Salut, ${nume}!`;
  };
  localStorage.setItem("porecla", "Fulger");
  arata();

  document.querySelector("#uita").addEventListener("click", () => {
    localStorage.removeItem("porecla");
    arata();
  });
</script>
```

Pagina spune „Salut, Fulger!”. Dă click pe buton: „Salut, strainule!”, pentru că nu mai e nimic salvat.

## Nu e același lucru cu salvarea unui text gol

`setItem("porecla", "")` salvează un text gol. Cheia e tot acolo, iar `getItem` dă `""`, nu `null`. Pentru `??`, asta e o valoare, așa că valoarea implicită nu vine niciodată. Ca să uiți, scoate cheia.

## Strică-l intenționat

Scoate cheia greșită: `removeItem("porecla ")`, cu un spațiu la final. Nimic nu dă greș: nu era nimic sub cheia aceea, așa că nu se întâmplă nimic. Dar porecla adevărată e tot salvată și revine la vizita următoare. Cheile trebuie scrise exact la fel peste tot.

---

## Misiune: Uită-mi setările

**Ce vei vedea**: sub textul setărilor, un buton ca „Forget my settings”. Dă click pe el: pagina spune `Theme: Same as my device` și `Motion: full`, iar după o reîncărcare spune tot așa.

Pe un calculator folosit de mulți oameni, un vizitator poate vrea ca site-ul să-i uite alegerile.

- Sub `#settings-text`, adaugă un buton cu id-ul `reset-settings`.
- Un click pe el șterge setările salvate.
- Pune pagina înapoi ca la o primă vizită: tema `system`, mișcarea `full`, cu butonul System apăsat și textul setărilor arătându-le.
- Nu salvează nimic.
- După o reîncărcare, nu e nimic salvat.
- O temă aleasă mai târziu e salvată din nou.

Ștergerea setărilor salvate nu schimbă ce arată pagina: fă-le pe amândouă.
