Într-un joc video, apeși Escape și se deschide meniul. Într-o aplicație de chat, apeși Enter și mesajul tău e trimis. Unele taste fac mai mult decât să scrie o literă. Și o pagină le poate asculta.

## `keydown` și `event.key`

Fiecare tastă apăsată într-o căsuță e un eveniment `keydown` pe căsuța aceea. Obiectul evenimentului spune ce tastă a fost, în `event.key`:

```js
const cautare = document.querySelector("#cautare");

cautare.addEventListener("keydown", (event) => {
  console.log(event.key);
});
```

Dă click în căsuță și scrie `Da!`. Consola spune:

```text
Shift
D
a
Shift
!
```

O literă dă litera. Celelalte taste își dau numele, care începe cu literă mare: `Enter`, `Escape`, `Backspace`, `ArrowUp`, `Shift`.

## O tastă, o treabă

Un `if` alege tasta pe care o vrei. Aici, Escape golește căsuța de căutare:

```html preview
<label for="cautare">Cauta jocurile</label>
<input id="cautare" />
<script>
  const cautare = document.querySelector("#cautare");

  cautare.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      cautare.value = "";
    }
  });
</script>
```

Scrie `sah`, apoi apasă Escape: căsuța e goală. Un script poate și să scrie `.value`, ca `textContent`, iar căsuța arată imediat valoarea nouă.

## O căsuță golită de script

Evenimentul `input` vine din schimbările vizitatorului. Când scriptul tău scrie `.value`, nu se întâmplă niciun eveniment `input`. Așa că un numărător care ascultă `input` nu vede o căsuță golită de script. Pune numărătoarea într-o funcție și apeleaz-o în ambele locuri:

```html preview
<label for="cautare">Cauta jocurile</label>
<input id="cautare" />
<p id="numar">0 litere</p>
<script>
  const cautare = document.querySelector("#cautare");
  const numar = document.querySelector("#numar");

  function actualizeazaNumarul() {
    numar.textContent = `${cautare.value.length} litere`;
  }

  cautare.addEventListener("input", actualizeazaNumarul);

  cautare.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      cautare.value = "";
      actualizeazaNumarul();
    }
  });
</script>
```

Scrie `sah`: `3 litere`. Apasă Escape: căsuța e goală, iar rândul spune `0 litere`.

## Strică-l intenționat

Scrie numele tastei puțin altfel:

```js
if (event.key === "Esc") {
```

Apasă Escape: nu se întâmplă nimic, iar consola nu arată nicio eroare. Tasta se numește `"Escape"`, iar `"Esc"` e doar alt text, care nu vine niciodată. Numele tastelor sunt exacte, inclusiv litera mare.

---

## Misiune: Escape din note

**Ce vei vedea**: scrie `Vegan meal` în căsuța pentru note, apoi apasă Escape. Căsuța e goală, iar rândul de sub ea spune din nou `200 characters left`.

Un pasager care a scris o notă lungă și nu o mai vrea trebuie s-o șteargă literă cu literă.

- Escape în căsuța pentru note o golește.
- Apoi numărătorul de sub ea spune `200 characters left`.
- Escape în orice altă căsuță lasă notele cum sunt.
- Celelalte taste scriu ca de obicei în căsuța pentru note.

O căsuță golită de scriptul tău nu trimite niciun eveniment `input`.
