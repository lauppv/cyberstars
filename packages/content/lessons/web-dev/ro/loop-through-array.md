Contorul unei bucle merge 0, 1, 2, 3... iar indexurile unui array merg 0, 1, 2, 3... Nu e o întâmplare. Pune-le împreună și o buclă poate vizita fiecare element al unei liste, unul câte unul, oricât de lungă ar fi.

## O buclă peste un array

```js
const jocuri = ["sah", "carti", "darts"];
for (let i = 0; i < jocuri.length; i++) {
  console.log(jocuri[i]);
}
```

```text
sah
carti
darts
```

- contorul **începe de la 0**, primul index;
- continuă **cât timp `i < jocuri.length`**. Cu 3 jocuri, `i` merge 0, 1, 2 și se oprește înainte de 3, care nu e un index;
- la fiecare tură, `jocuri[i]` e elementul de la indexul acela.

Adaugă un joc în array și bucla îl vizitează și pe el, fără nicio altă schimbare: acum `jocuri.length` e 4.

## Peste elementele de pe pagină

`querySelectorAll` dă o listă care merge la fel:

```js
const membri = document.querySelectorAll("#membri li");
for (let i = 0; i < membri.length; i++) {
  console.log(membri[i].textContent);
}
```

Primești numele fiecărui membru, în ordinea lor de pe pagină.

## Strică-l intenționat

Scrie `<=` în loc de `<`:

```js
for (let i = 0; i <= jocuri.length; i++) {
  console.log(jocuri[i]);
}
```

```text
sah
carti
darts
undefined
```

O tură în plus: `i` ajunge la 3, iar `jocuri[3]` nu e nimic. Un contor care începe de la 0 merge cu `<`, niciodată cu `<=`.

---

## Misiune: Prezența în consolă

**Ce vei vedea**: când se deschide `crew.html`, consola arată câte un rând pentru fiecare nume de pe lista echipajului, pe lângă celelalte rânduri. De exemplu:

```text
Present: Mara Vega
Present: Tomas Okafor
Present: Ines Lindqvist
Present: Kenji Arano
```

În fiecare dimineață, consola strigă fiecare membru al echipajului de pe listă.

- Pentru fiecare element al listei echipajului, consola arată `Present: ` și numele din elementul acela.
- Numele vin din pagină, așa că un nume nou pe listă primește și el rândul lui.
