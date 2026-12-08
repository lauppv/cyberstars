Un magazin care încă se pregătește atârnă pe ușă un semn: „Deschidem curând”. Când totul e pe rafturi, cineva întoarce semnul: „Deschis”. Sunt două momente, iar semnul se schimbă la fiecare. Lista trackerului are deja un semn ca ăsta: `aria-busy`.

## Ocupată înainte, gata după

De la lecțiile de CSS, lista trackerului pornește cu `aria-busy="true"`, iar scheletele ei apar doar cât e ocupată. Dar încă nu întoarce nimic semnul. Lista spune la nesfârșit că se încarcă, chiar și cu cardurile în ea, iar scheletele rămân.

O stare de încărcare are două momente, iar scriptul le marchează pe amândouă:

```js
async function incarcaStiri() {
  listaStiri.setAttribute("aria-busy", "true");
  const raspuns = await fetch("https://school.example/news");
  const stiri = await raspuns.json();
  // ... un card pentru fiecare stire ...
  listaStiri.setAttribute("aria-busy", "false");
}
```

- La **început**, înainte să se ceară ceva: ocupată. HTML-ul spune asta la prima încărcare, dar o funcție care încarcă din nou mai târziu trebuie să o spună din nou singură.
- La **final**, când totul e pe pagină: neocupată.

Cu CSS-ul tău de mai înainte, atributul ăsta face tot restul. Scheletele apar cât e ocupată și pleacă atunci când nu mai e. Iar un cititor de ecran așteaptă, apoi citește toată lista deodată.

## Încearcă încet

API-ul de exersat răspunde foarte repede, așa că aproape nu vezi scheletele. Adaugă `?wait=2` la adresa lui și așteaptă două secunde înainte să răspundă:

```text
https://cyberstars.app/api/practice/starships?wait=2
```

Folosește-l cât îți încerci pagina, apoi scoate-l din nou.

## Strică-l intenționat

Pune `aria-busy` pe `"false"` chiar la început, nu la final. Scheletele pleacă imediat, iar două secunde lista e goală: nicio navă, niciun schelet, nimic care să spună că vine ceva. Apoi folosește `removeAttribute("aria-busy")` la final. Lista nu mai are deloc semn, iar CSS-ul tău, care caută `"false"`, păstrează scheletele.

---

## Misiune: Gata!

**Ce vei vedea**: deschide trackerul cu `?wait=2` la adrese. Două secunde, lumina trece peste schelete. Apoi pleacă, iar cele cinci carduri de nave sunt acolo.

Lista trackerului ar trebui să spună când se încarcă și când a terminat.

- `loadShips` face lista `ships` ocupată când pornește, de fiecare dată când e apelată.
- Când toate cardurile sunt în listă, lista nu mai e ocupată (`aria-busy="false"`), așa că scheletele pleacă.

HTML-ul face lista ocupată o singură dată, când se deschide pagina.
