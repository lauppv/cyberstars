Când îți cauți cheile, verifici buzunarele unul câte unul. Imediat ce le găsești, te oprești: nu mai trebuie să cauți în celelalte buzunare. Și o buclă se poate opri mai devreme, în clipa în care găsește ce caută.

## `break`

`break` termină bucla imediat, oricare ar fi tura la care e:

```js
const buzunare = ["carti", "gustari", "chei", "manusi"];
for (const buzunar of buzunare) {
  console.log("Verific", buzunar);
  if (buzunar === "chei") {
    console.log("Le-am gasit!");
    break;
  }
}
```

```text
Verific carti
Verific gustari
Verific chei
Le-am gasit!
```

Bucla nu mai verifică niciodată „manusi”: s-a oprit la chei. Scriptul merge mai departe cu ce vine după buclă.

## Cum ții minte ce ai găsit

Adesea vrei să știi mai târziu **ce** s-a găsit sau dacă s-a găsit ceva. Fă un nume înainte de buclă și umple-l când găsești lucrul:

```js
let gasit = "nimic";
for (const buzunar of buzunare) {
  if (buzunar === "chei") {
    gasit = buzunar;
    break;
  }
}
console.log(gasit);
```

Dacă niciun buzunar nu e „chei”, bucla rulează până la capăt fără `break`, iar `gasit` e tot `"nimic"`.

## Strică-l intenționat

Pune `break` în afara lui `if`:

```js
for (const buzunar of buzunare) {
  if (buzunar === "chei") {
    gasit = buzunar;
  }
  break;
}
```

Bucla verifică mereu doar primul buzunar. `break` oprește bucla oriunde ar rula. Așa că locul lui e în `if`, acolo unde e găsit lucrul.

---

## Misiune: Prima întârziere

**Ce vei vedea**: sub `#reserve`, un paragraf spune:

```text
First delay: SL-103
```

Fără niciun zbor întârziat pe tablă, spune `No delays`.

Pasagerii vor să știe repede dacă are ceva întârziere.

- Adaugă un paragraf cu id-ul `first-delay`.
- O buclă trece prin rândurile tabelului zborurilor, de sus.
- La primul rând a cărui stare e `Delayed`, bucla păstrează codul zborului din rândul acela și se oprește.
- Paragraful spune `First delay: ` și codul acela.
- Dacă niciun rând n-a fost întârziat, spune `No delays`.
