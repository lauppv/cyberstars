Un oraș are un singur castel de apă, iar fiecare casă își ia apa de acolo. Nimeni nu-și construiește castelul lui de apă. Dacă apa trebuie curățată, e curățată o singură dată, la castel, iar fiecare robinet din oraș primește apă curată. Un modul pe care îl folosesc multe pagini e castelul de apă al site-ului.

## Un modul, mai multe pagini

Un modul nu aparține unei singure pagini. Orice pagină își poate încărca propriul modul, iar modulul acela poate importa același fișier:

```js
// stiri.js, pe pagina principala
import { getJson } from "./api.js";

// scoruri.js, pe pagina de jocuri
import { getJson } from "./api.js";
```

Ambele pagini cer acum la fel, cu aceleași verificări și aceleași erori. Schimbă cum merge `getJson`, de exemplu ca să adaugi o limită de timp, și ambele pagini primesc schimbarea. Nu atingi niciuna dintre ele.

Browserul încarcă `api.js` o singură dată pe pagină, oricâte module ale paginii l-ar importa. Și fiecare modul își păstrează în continuare numele: `stiri.js` și `scoruri.js` pot avea amândouă un `arataLista` și nu se strică nimic.

## Fiecare pagină cu modulul ei

Fiecare pagină își păstrează modulul ei pentru treaba ei și importă ce împarte cu celelalte. Asta e forma unui site ordonat: fișiere mici, fiecare cu o singură treabă, și câteva fișiere comune la mijloc.

## Strică-l intenționat

Încarcă modulul paginii principale fără `type="module"`. Browserul îi citește primul rând, `import`, ca pe o eroare: `Cannot use import statement outside a module`. Apoi, în modulul paginii principale, scrie din nou adresa și `fetch`-ul, în loc să le imporți. Merge, până se schimbă adresa. Atunci pagina principală e singurul loc pe care l-ai uitat.

---

## Misiune: Nave pe pagina principală

**Ce vei vedea**: la finalul lui `main` de pe pagina principală, un rând:

```text
5 starships near the station right now
```

Când trackerul nu poate fi găsit, rândul spune `The tracker can't be reached right now.`

Vizitatorii care deschid pagina principală ar trebui să vadă imediat cât de aglomerat e cerul.

- În `main`-ul paginii principale, adaugă un paragraf cu id-ul `nearby`.
- Un modul nou, `nearby.js`, e încărcat doar de pagina principală.
- Ia navele cu `getJson` din `api.js`.
- Scrie numărul lor, apoi ` starships near the station right now`, în paragraful cu id-ul `nearby`.
- Când nu le poate lua, paragraful spune `The tracker can't be reached right now.` și nu e aruncată nicio eroare.
- Trackerul merge în continuare ca înainte.

`import` merge doar într-un script încărcat ca modul.
