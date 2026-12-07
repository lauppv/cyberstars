Aplicația de poze din telefonul tău știe că `plaja.png` e o poză, iar `note.txt` nu e. Se uită doar la sfârșitul numelui fișierului. Multe întrebări despre un text sunt așa. Începe cu asta? Se termină cu aia? E cuvântul ăsta undeva în el?

## `includes`

`includes` răspunde `true` când textul conține bucata pe care i-o dai, oriunde ar fi:

```js
const mesaj = "Pizza dupa meci?";
console.log(mesaj.includes("meci"));
console.log(mesaj.includes("film"));
```

```text
true
false
```

## `startsWith` și `endsWith`

`startsWith` se uită doar la începutul textului, iar `endsWith` doar la sfârșitul lui:

```js
const fisier = "plaja.png";
console.log(fisier.endsWith(".png"));
console.log(fisier.startsWith("plaja"));
console.log(fisier.startsWith("png"));
```

```text
true
true
false
```

`png` e în text, dar nu la începutul lui, așa că `startsWith("png")` e `false`.

## Fiecare pune propria întrebare

Un club al școlii acceptă doar emailuri de la școală, cele care se termină cu `@scoala.example`:

```html preview
<label for="mail">Email</label>
<input type="email" id="mail" />
<p>Membru: <span id="membru">nu</span></p>
<script>
  const mail = document.querySelector("#mail");
  const membru = document.querySelector("#membru");

  mail.addEventListener("input", () => {
    if (mail.value.endsWith("@scoala.example")) {
      membru.textContent = "da";
    } else {
      membru.textContent = "nu";
    }
  });
</script>
```

Scrie `ana@scoala.example`: pagina spune `Membru: da`. Scrie `ana@scoala.example.net`: `nu`. Textul conține `@scoala.example`, dar nu se termină cu el. Cu `includes`, și emailul ăsta ar intra. Alege metoda care pune exact întrebarea ta.

## Majusculele contează

Toate trei compară literă cu literă, iar o majusculă e o altă literă:

```js
console.log("Pizza dupa meci?".includes("pizza"));
```

```text
false
```

`Pizza` începe cu un `P` mare, iar `"pizza"` nu. Când majusculele nu contează, fă întâi textul cu litere mici: `mesaj.toLowerCase().includes("pizza")` e `true`.

## Strică-l intenționat

Uită `@`:

```js
if (mail.value.endsWith("scoala.example")) {
```

Scrie `ana@scoalamea.example`: pagina spune `Membru: da`. Și emailul ăsta se termină cu `scoala.example`, dar e al altei școli. `@` se asigură că tot numele de după el e `scoala.example`.

---

## Misiune: Echipaj sau oaspete

**Ce vei vedea**: când se deschide pagina, tichetul spune `Traveling as: guest`. Scrie `mara@station.example` în căsuța pentru email, iar el spune `Traveling as: crew`.

Și membrii echipajului stației zboară acasă. Ei rezervă cu emailul de la stație, care se termină cu `@station.example`, ca `mara@station.example`. Echipajul de la poartă vrea să vadă cine face parte din echipaj.

- Pe tichet, un element cu id-ul `pass-role` spune `crew` cât timp emailul se termină cu `@station.example`.
- Pentru orice alt email, spune `guest`, pe măsură ce emailul e scris.
- Când se deschide pagina, spune `guest`.
- Un email ca `ines@station.example.com` sau `ines@mystation.example` nu e un email de la stație.
