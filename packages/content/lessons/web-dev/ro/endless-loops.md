Ți-a rămas vreodată o melodie în cap care cântă iar și iar? Și o buclă se poate bloca. Dacă „continuă”-ul ei e mereu adevărat, nu se oprește niciodată. Asta e o **buclă infinită**, una dintre cele mai dese greșeli din programare.

## Cum se întâmplă

```js
for (let i = 3; i >= 1; i++) {
  console.log(i);
}
```

Citește-o cu atenție. `i` începe de la 3. Bucla continuă cât timp `i >= 1`. Iar după fiecare tură... `i++` îl face **mai mare**: 4, 5, 6... Nu ajunge niciodată sub 1, așa că bucla nu se oprește niciodată. Avea nevoie de `i--`.

## Ce vezi

Când un browser rulează o buclă infinită, îngheață. Pagina nu mai răspunde, butoanele nu merg, iar după o vreme browserul te întreabă dacă vrei să oprești pagina.

Previzualizarea te protejează. Când o buclă rulează mai mult de 2 secunde, previzualizarea o oprește, spune în consolă pe ce rând era și se pune pe pauză. Repară bucla, apoi apasă **Arată pagina din nou**.

## Cum găsești problema

Când o buclă nu se termină, verifică-i cele trei părți împreună:

1. de unde **începe** contorul?
2. când se **oprește**?
3. fiecare tură îl aduce mai **aproape** de oprire?

Problema e de obicei a treia: un `++` care ar trebui să fie `--`, sau un contor care nu se schimbă deloc.

## Strică-l intenționat

Lasă de tot deoparte schimbarea:

```js
for (let i = 3; i >= 1; ) {
  console.log(i);
}
```

`i` rămâne 3 pentru totdeauna. Previzualizarea o oprește după 2 secunde. Uită-te în consolă, apoi repar-o.

---

## Misiune: Răcirea motoarelor

**Ce vei vedea**: după ce repari răcirea, consola arată rândurile astea, pe lângă celelalte:

```text
Cooling: 3
Cooling: 2
Cooling: 1
Engines off
```

Site-ul tău are un fișier nou, `countdown.js`: răcirea motoarelor. Ar trebui să numere 3, 2, 1, apoi să oprească motoarele. Dar nu se termină niciodată.

- `crew.html` încarcă `countdown.js` din `<head>`, cu `defer`.
- Consola arată `Cooling: 3`, `Cooling: 2`, `Cooling: 1` și `Engines off`.
- Pagina nu se blochează.
- Consola nu arată nicio eroare.

Întreabă-te: fiecare tură aduce contorul mai aproape de oprire?
