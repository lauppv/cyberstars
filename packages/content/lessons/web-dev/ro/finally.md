Când ieși dintr-o cameră, stingi lumina. O faci fie că întâlnirea a mers bine sau prost, fie că s-a terminat la timp sau mai devreme. E ce faci la final, orice s-ar fi întâmplat. Și JavaScript are un loc pentru asta.

## Ocupată la nesfârșit

Încearcă trackerul cu adresa stricată, `https://cyberstars.app/api/practice/broken`. Rândul spune ce a mers prost, dar sub el lumina încă trece peste schelete. Lista e încă ocupată: `aria-busy="false"` e scris după carduri, în `try`, iar o eroare sare peste el.

L-ai putea scrie și în `catch`. Dar atunci e scris de două ori, iar fiecare problemă nouă e încă un loc în care să-l uiți.

## `finally`

După `try` și `catch`, o a treia parte, `finally`, rulează **mereu**: după `try` când totul a mers bine și după `catch` când ceva a aruncat o eroare.

```js
async function incarcaStiri() {
  listaStiri.setAttribute("aria-busy", "true");
  try {
    const raspuns = await fetch("https://school.example/news");
    // ... citeste stirile, cate un card pentru fiecare ...
  } catch (eroare) {
    randStiri.textContent = `Nicio stire: ${eroare.message}`;
  } finally {
    listaStiri.setAttribute("aria-busy", "false");
  }
}
```

Orice s-ar întâmpla, lista nu mai e ocupată. Cele două momente ale unei stări de încărcare stau acum chiar la începutul și chiar la finalul funcției, ușor de găsit. `finally` rulează chiar și după un `return` din `try`.

## Strică-l intenționat

Pune rândul înapoi în `try`, după carduri, și lasă `finally` gol. Totul merge cu răspunsuri bune. Dar la o eroare, lumina trece din nou la nesfârșit peste schelete. Apoi scrie rândul înainte de `try`: lista nu e ocupată nici măcar o clipă, așa că scheletele nu apar niciodată.

---

## Misiune: Stinge lumina

**Ce vei vedea**: cu adresa stricată, rândul spune ce a mers prost, iar scheletele au plecat. Cu răspunsuri bune, scheletele apar până vin cardurile, ca înainte.

Lista trackerului ar trebui să nu mai fie ocupată la finalul fiecărei încărcări, orice s-ar fi întâmplat.

- `loadShips` face lista `ships` neocupată în `finally`, o singură dată, după `try` și `catch`.
- După o eroare, sau fără conexiune, lista nu e ocupată, iar scheletele au plecat.
- Cu răspunsuri bune, lista e ocupată până ajung cardurile în ea.
