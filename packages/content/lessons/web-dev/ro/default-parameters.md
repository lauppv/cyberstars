La o cafenea, ceri o ciocolată caldă, dar nu spui ce mărime. Primești una medie. Medie e mărimea **implicită**: ce primești când nu alegi.

Și un parametru al unei funcții poate avea o valoare implicită. Ține minte: un **parametru** e un nume dintre parantezele unei funcții. Ține valoarea pe care o dai când apelezi funcția.

## Valoarea implicită a unui parametru

După numele parametrului, scrie `=` și o valoare:

```js
const comanda = (bautura, marime = "mediu") => `Un ${bautura} ${marime}, te rog`;

console.log(comanda("ceai", "mare"));
console.log(comanda("ceai"));
```

```text
Un ceai mare, te rog
Un ceai mediu, te rog
```

Primul apel dă o mărime, așa că `marime` e `"mare"`. Al doilea apel nu dă nicio mărime, așa că `marime` primește valoarea implicită, `"mediu"`.

Când un apel nu dă nimic pentru un parametru, parametrul e `undefined`. Valoarea implicită ia locul acelui `undefined`. Fără `= "mediu"`, al doilea rând ar spune `Un ceai undefined, te rog`.

## Doar când nu vine nimic

Acum dă un text gol ca mărime:

```js
console.log(comanda("ceai", ""));
```

```text
Un ceai , te rog
```

Valoarea implicită nu vine și vezi un spațiu înainte de virgulă. De ce? Un text gol e tot o valoare. O valoare implicită ia doar locul unei valori care lipsește.

`||` e diferit. Ia locul oricărei valori falsy, iar textul gol e una dintre ele.

## Un mesaj cu valoare implicită

Aici, o singură funcție scrie fiecare mesaj de pe pagina unui joc. Când se deschide pagina, scriptul o apelează fără text, așa că scrie valoarea ei implicită:

```html preview
<p id="stare-joc"></p>
<button type="button" id="salveaza">Salveaza jocul</button>
<script>
  const stareJoc = document.querySelector("#stare-joc");

  const arataStare = (text = "Nimic salvat inca") => {
    stareJoc.textContent = text;
  };

  arataStare();

  document.querySelector("#salveaza").addEventListener("click", () => {
    arataStare("Joc salvat");
  });
</script>
```

Pagina se deschide cu `Nimic salvat inca`. Dă click pe **Salveaza jocul** și spune `Joc salvat`.

## Strică-l intenționat

Dă-i `arataStare` direct lui `addEventListener`, fără `() => { ... }` în jurul ei:

```js
document.querySelector("#salveaza").addEventListener("click", arataStare);
```

Dă click pe buton. Pagina spune:

```text
[object PointerEvent]
```

De ce? La fiecare click, browserul apelează funcția și îi dă **obiectul evenimentului**, valoarea care spune ce s-a întâmplat. Așa că `text` nu lipsește. E obiectul evenimentului, iar valoarea implicită nu vine niciodată.

Ca să apelezi o funcție cu propriul tău text sau fără text, apeleaz-o în `() => { ... }`.

---

## Misiune: Un cuvânt pentru cititor

**Ce vei vedea**: sub ultimul rând al wiki-ului, un buton pe care scrie `Thank the writers`. Sub buton, pagina spune:

```text
Happy reading!
```

Dă click pe buton și mesajul se schimbă în:

```text
Thank you! The writers will be glad.
```

Numărul de articole de deasupra rămâne cum era.

Prima pagină a wiki-ului tău își numără deja articolele. Acum îl și salută pe cititor și îl lasă să le mulțumească celor care l-au scris. Deschide `wiki.html` și `wiki.js`.

- După ultimul rând al wiki-ului, adaugă un buton cu id-ul `thank`.
- Adaugă și un element cu id-ul `wiki-message`.
- O singură funcție scrie fiecare mesaj în `wiki-message`.
- Când funcția nu primește niciun text, scrie `Happy reading!`.
- Când se deschide pagina, scriptul apelează funcția fără text.
- Un click pe buton face aceeași funcție să scrie `Thank you! The writers will be glad.`
- Numărul de articole merge în continuare.

Dacă pagina arată `[object PointerEvent]` după un click, citește din nou Strică-l intenționat.
