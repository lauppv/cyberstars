Când probezi haine într-un joc, jocul îți arată personajul în geaca nouă, dar hainele tale adevărate sunt salvate. Apeși Undo și geaca veche e înapoi. Jocul n-a desenat niciodată peste prima: a făcut o copie cu o singură schimbare.

## Când schimbi un obiect, îl schimbi pentru toată lumea

Un obiect dintr-o variabilă nu e copiat când îl dai altui cod. Schimbi o valoare și toți cei care țin obiectul ăla văd schimbarea:

```js
const ana = { nume: "Ana", echipa: "rosie" };
const jucator = ana;
jucator.echipa = "albastra";

console.log(ana.echipa);
```

```text
albastra
```

Ana a schimbat echipa, deși codul a atins doar `jucator`. Ambele nume arată spre același obiect.

## `...`: împrăștii un obiect

Trei puncte în acolade împrăștie cheile și valorile unui obiect într-un obiect **nou**. După ele, scrie cheia pe care vrei s-o schimbi:

```js
const probat = { ...ana, echipa: "albastra" };

console.log(probat.echipa);
console.log(ana.echipa);
```

```text
albastra
rosie
```

`probat` are numele Anei și o echipă nouă. `ana` nu se schimbă. Ordinea contează: o cheie scrisă mai târziu câștigă, așa că schimbarea vine **după** împrăștiere.

Cu `map`, poți face o copie schimbată a fiecărui obiect dintr-o listă:

```js
const totiAlbastri = jucatori.map((jucator) => ({ ...jucator, echipa: "albastra" }));
```

Parantezele rotunde din jurul acoladelor îi spun lui JavaScript că săgeata întoarce un obiect, nu un bloc de cod.

## Strică-l intenționat

Scrie schimbarea prima: `{ echipa: "albastra", ...ana }`. Echipa Anei, scrisă mai târziu de împrăștiere, câștigă și nu se schimbă nimic. Apoi scrie `jucator.echipa = "albastra"; return jucator;` în `map`. Pagina arată bine, dar s-au schimbat și primele obiecte, iar Undo nu mai are la ce să se întoarcă.

---

## Misiune: Andochează-le pe toate

**Ce vei vedea**: deasupra listei, două butoane, `Dock them all` și `Undo`. Dă clic pe primul: fiecare card spune `Docked`. Dă clic pe `Undo`: fiecare card își spune din nou statusul lui, Comet Runner `On the way`, Lunar Ferry `Boarding` și tot așa.

Echipajul stației vrea să vadă cum ar arăta trackerul cu toate navele andocate, apoi să se întoarcă.

- Adaugă două butoane de tipul `button`, cu id-urile `dock-all` și `undo-dock`.
- Un clic pe `#dock-all` arată din nou fiecare navă, cu statusul `Docked`.
- Pentru asta, folosește o copie a fiecărei nave cu o singură schimbare, niciodată nava însăși.
- Cardurile și titlurile lor spun `Docked`.
- Un clic pe `#undo-dock` arată fiecare navă așa cum a trimis-o API-ul.
- Fiecare clic înlocuiește cardurile, așa că nu sunt niciodată mai multe carduri decât nave.
