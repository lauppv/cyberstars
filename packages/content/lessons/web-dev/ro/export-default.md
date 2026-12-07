Unele magazine vând sute de lucruri. Altele vând un singur lucru: o brutărie vinde pâine, iar un atelier de chei face chei. Nu ceri la atelierul de chei „serviciul de făcut chei”, te duci acolo pentru o cheie. Unele fișiere sunt ca atelierul ăsta: au un singur lucru principal.

## `export default`

`export default` marchează **lucrul principal** al unui fișier. Un fișier are cel mult unul:

```js
export default function faInsigna(nume) {
  const insigna = document.createElement("p");
  insigna.textContent = `Salut, ma numesc ${nume}`;
  return insigna;
}
```

Îl imporți fără acolade, iar numele îl alegi tu:

```js
import faInsigna from "./insigna.js";

document.body.append(faInsigna("Ana"));
```

`import faInsigna` ia lucrul implicit al fișierului, oricum s-ar fi numit în fișier. L-ai putea numi `insignaNoua` și ar fi aceeași funcție. Exporturile cu nume, în acolade, trebuie să-și păstreze numele. Unul implicit nu trebuie.

Când îl folosești pe care? Un fișier cu un singur lucru principal, o funcție sau o clasă, îl dă ca implicit. Un fișier cu mai multe lucruri la fel de importante, ca `api.js`, le dă cu nume.

## Strică-l intenționat

Scrie `export function faInsigna` fără `default` și păstrează `import faInsigna from ...`. Modulul se oprește: fișierul n-are nimic implicit. Apoi importă cu acolade, `import { faInsigna } from ...`, pentru un export implicit. Primești aceeași eroare, invers. Acoladele merg doar cu exporturile cu nume.

---

## Misiune: Un făcător de carduri

**Ce vei vedea**: cardurile arată exact ca înainte. Un fișier nou, `ship-card.js`, dă implicit un singur lucru: o funcție care primește o navă și îi întoarce cardul. Dacă `ship-card.js` ar face alte carduri, trackerul le-ar arăta pe acelea: testele îl încearcă cu propriul lor `ship-card.js`.

Să faci un card de navă e o singură treabă, făcută la fel de fiecare dată. Merită fișierul ei.

- `ship-card.js` exportă implicit o funcție care primește o navă.
- Întoarce o copie a șablonului `ship-template`, completată ca înainte: nume, clasă, status, echipaj și titlul ei.
- `tracker.js` o importă și pune în listă cardurile pe care le întoarce.
- `tracker.js` nu mai face singur carduri.
- Dock them all și Undo merg în continuare.

Funcția întoarce cardul: trackerul îl pune în listă.
