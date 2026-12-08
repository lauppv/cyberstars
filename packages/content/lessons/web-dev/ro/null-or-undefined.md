Te uiți într-un sertar și îl găsești gol. Acum gândește-te la un sertar care n-a fost construit niciodată. Amândouă îți dau nimic, dar nu e același nimic: unul e un loc care nu ține nimic, iar celălalt nu există deloc. Și JavaScript are două feluri de nimic: `null` și `undefined`.

## `undefined`: nu s-a dat niciodată nimic

`undefined` e ce primești când o valoare n-a fost pusă niciodată. Te-ai întâlnit cu el de câteva ori:

```js
let scor;
console.log(scor);

const animal = { nume: "Rex" };
console.log(animal.varsta);

const culori = ["rosu", "verde"];
console.log(culori[5]);
```

```text
undefined
undefined
undefined
```

O variabilă fără valoare, o proprietate pe care obiectul n-o are, un index de după capătul unui array: toate sunt `undefined`. O funcție care nu dă înapoi nimic dă și ea `undefined`, la fel ca `find` când nu se potrivește nimic.

## `null`: nimic, intenționat

`null` înseamnă „nicio valoare aici”, pus intenționat. Aproape niciodată nu-l scrii tu, dar ți-l dă browserul. `querySelector` dă `null` când nimic de pe pagină nu se potrivește:

```js
console.log(document.querySelector("#nu-exista"));
```

```text
null
```

Browserul a căutat și n-a găsit niciun element. Așa că, intenționat: niciun element.

## Verifici dacă sunt

Amândouă contează ca fals într-un `if`. Ca să verifici exact unul dintre ele, compară cu `===`:

```js
const buton = document.querySelector("#salveaza");
if (buton !== null) {
  buton.textContent = "Salveaza acum";
}
```

Fără verificare, pe o pagină fără `#salveaza`, `buton.textContent` ar opri scriptul cu o eroare, cum ai văzut la `find`. Verifică dacă e `null` după un `querySelector` de fiecare dată când elementul s-ar putea să nu fie acolo.

## Strică-l intenționat

Verifică nimicul greșit: `if (buton !== undefined)`. Pe o pagină fără `#salveaza`, `buton` e `null`, iar `null !== undefined` e adevărat. Așa că codul merge mai departe și se oprește cu o eroare. `querySelector` nu dă niciodată `undefined`: dă un element sau `null`.

Și citește o proprietate cu punct când numele ei e într-o variabilă: `etichete.tema` caută o proprietate numită „tema”, nu găsește niciuna și dă `undefined`. Pentru asta e `etichete[tema]`.

---

## Misiune: Tema în cuvinte, din HTML

**Ce vei vedea**: când se deschide pagina, spune:

```text
Theme: Same as my device
```

Dă click pe Light și spune `Theme: Light`.

`Theme: system` e cuvântul codului. Vizitatorii ar citi mai degrabă cuvinte adevărate. Iar pagina ar trebui să pornească cu orice buton de temă e apăsat în HTML, nu mereu cu System.

- Obiectul `settings` ține cuvintele pentru fiecare temă într-un obiect al lui: `Light` pentru light, `Dark` pentru dark și `Same as my device` pentru system.
- `#current-theme` arată `Theme: `, apoi cuvintele temei alese.
- Când se deschide pagina, tema e cea al cărei buton e apăsat în HTML: partea din id-ul lui de după `theme-`.
- Când acolo nu e apăsat niciun buton de temă, e System, iar pagina nu arată nicio eroare.

`querySelector` dă `null` când nu e apăsat nimic.
