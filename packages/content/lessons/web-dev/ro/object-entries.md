La garderobă, fiecare haină stă agățată cu bonul ei. Când se termină seara, cel care lucrează acolo merge de-a lungul barei. La fiecare cârlig citește două lucruri împreună: numărul bonului și haina de pe el. Nu întâi toate numerele, apoi toate hainele: câte o pereche pe rând. `Object.entries` îți dă cheile și valorile unui obiect în perechi.

## `Object.entries`: perechi

`Object.entries` dă înapoi un array cu un element pentru fiecare cheie. Fiecare element e la rândul lui un mic array de două: cheia, apoi valoarea ei:

```js
const animale = { pisica: "Tom", caine: "Rex", peste: "Bulbuc" };

console.log(Object.entries(animale));
```

```text
[["pisica", "Tom"], ["caine", "Rex"], ["peste", "Bulbuc"]]
```

Un element ca `["pisica", "Tom"]` se numește **intrare** (în engleză, entry): o cheie și valoarea ei, una lângă alta.

## Citești o intrare

O intrare e un array, așa că îi citești cele două părți după index: `[0]` e cheia, iar `[1]` e valoarea. Într-un `for...of`, la fiecare tură primești intrarea următoare:

```js
for (const pereche of Object.entries(animale)) {
  console.log(`Animalul ${pereche[0]} se numeste ${pereche[1]}`);
}
```

```text
Animalul pisica se numeste Tom
Animalul caine se numeste Rex
Animalul peste se numeste Bulbuc
```

E la fel ca `for...in` cu `animale[cheie]`, dar aici cheia și valoarea vin împreună, gata de folosit.

## De la intrări la pagină

Cu perechile, o buclă poate construi un rând al paginii pentru fiecare cheie:

```html preview
<ul id="animale"></ul>
<script>
  const animale = { pisica: "Tom", caine: "Rex", peste: "Bulbuc" };
  for (const pereche of Object.entries(animale)) {
    const element = document.createElement("li");
    element.textContent = `${pereche[0]}: ${pereche[1]}`;
    document.querySelector("#animale").append(element);
  }
</script>
```

Pagina arată o listă: pisica: Tom, caine: Rex, peste: Bulbuc. Adaugă `papagal: "Kiwi"` în obiect și apare un al patrulea rând.

## Strică-l intenționat

Pune toată intrarea în text: `` element.textContent = `${pereche}` ``. Lista spune `pisica,Tom`: intrarea e un array, iar un array într-un text devine elementele lui cu o virgulă între ele. Apoi numără de la 1, cu `pereche[1]` și `pereche[2]`. Primești `Tom: undefined`, pentru că o intrare are doar indexurile 0 și 1.

---

## Misiune: Un rezumat pentru radio

**Ce vei vedea**: sub rândul cu valori, o listă:

```text
- Crew on board: 6
- Oxygen: 98%
- Water: 1,240 litres
- Next launch: Friday
- Power: 87%
- Days in orbit: 412
```

Echipajul citește la radio numerele de pe pagina de bord în fiecare dimineață, câte un rând pentru fiecare card.

- După `#stat-values` și înainte de săptămână, adaugă o listă cu id-ul `stat-summary`, goală în HTML.
- Scriptul adaugă un element de listă pentru fiecare cheie a obiectului cardurilor, în ordinea din obiect.
- Fiecare element are cheia, `: ` și valoarea ei.
