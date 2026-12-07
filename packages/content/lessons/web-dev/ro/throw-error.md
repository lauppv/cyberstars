La școală, când ceva merge prost la oră, ca un geam spart, o bătaie sau o geantă pierdută, totul ajunge în același loc: secretariatul. Acolo e cineva care știe ce e de făcut. Trackerul tău are acum două locuri care se ocupă de probleme. Un singur secretariat ar fi mai simplu.

## Două feluri de a da greș

După ultimele lecții, `loadShips` se ocupă de probleme de două ori: de un răspuns care e o eroare într-un `if`, și de lipsa oricărui răspuns în `catch`. Fiecare scrie textul lui. Mai adaugi o problemă mai târziu și scrii un al treilea text.

Poți trimite în schimb fiecare problemă la `catch`, **aruncând** tu însuți o eroare.

## `throw new Error`

`new Error("...")` face un obiect eroare cu un mesaj. `throw` oprește codul chiar acolo, cum face un `fetch` care dă greș, și sare la cel mai apropiat `catch`:

```js
try {
  const raspuns = await fetch("https://school.example/news");
  if (!raspuns.ok) {
    throw new Error(`Scoala a raspuns ${raspuns.status}`);
  }
  // ... citeste stirile ...
} catch (eroare) {
  randStiri.textContent = `Nicio stire: ${eroare.message}`;
}
```

- Un răspuns care e o eroare aruncă eroarea ta, cu mesajul tău.
- Lipsa oricărui răspuns aruncă eroarea browserului, cu mesajul browserului.
- Amândouă ajung în același `catch`, iar `eroare.message` ține mesajul, oricare ar fi el.

Nu-ți trebuie `return` după `throw`: oricum nu mai rulează nimic de după el din `try`.

## Strică-l intenționat

Aruncă un simplu text: `throw "Scoala a raspuns 500";`. Tot sare la `catch`, dar un text n-are `message`, așa că pagina spune „Nicio stire: undefined”. Aruncă mereu `new Error(...)`. Apoi scrie `new Error(...)` fără `throw`. Eroarea e făcută și aruncată la gunoi, iar codul merge mai departe ca și cum totul ar fi în regulă.

---

## Misiune: Un secretariat pentru toate problemele

**Ce vei vedea**: când răspunsul pentru nave e `500`, rândul spune:

```text
Couldn't load the starships: The tracker answered 500
```

Fără conexiune, începe la fel, urmat de mesajul browserului.

Fiecare problemă a trackerului ar trebui să treacă prin `catch`, cu un mesaj care spune ce s-a întâmplat.

- Când un răspuns nu e ok, `loadShips` aruncă o eroare nouă cu mesajul `The tracker answered `, apoi statusul răspunsului aceluia.
- `catch` scrie în `#tracker-status` `Couldn't load the starships: `, apoi mesajul erorii, pentru fiecare eroare.
- Când totul merge, trackerul își arată cardurile și rândurile ca înainte.

Mesajul e în `eroare.message`, nu în `eroare`.
