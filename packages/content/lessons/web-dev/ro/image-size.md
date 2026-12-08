Pe o conexiune lentă, ai văzut vreodată o pagină care sare în timp ce o citești? Începi o propoziție, apoi deasupra ei se încarcă o poză, iar textul coboară și nu-l mai vezi. Asta se întâmplă când browserul nu știe cât de mare e o poză până nu ajunge.

## `width` și `height`

Două atribute îi spun browserului mărimea unei poze înainte să se încarce:

```html preview
<img src="img/cat.svg" alt="O pisica gri adormita intr-o cutie de pantofi" width="300" height="200" />
```

Numerele sunt în **pixeli**: punctele mititele din care e făcut un ecran. Acum browserul păstrează din prima un loc de 300 pe 200 de pixeli pentru poză, iar textul din jur nu mai sare.

Ele aleg și mărimea la care **apare** poza. Aceeași poză poate apărea mai mică:

```html preview
<img src="img/cat.svg" alt="O pisica gri adormita intr-o cutie de pantofi" width="150" height="100" />
```

Pisica ocupă acum un sfert din loc: e pe jumătate de lată și pe jumătate de înaltă.

## Păstrează-i forma

O poză are o **formă**: cât de lată e față de cât de înaltă e. Poza cu pisica e de 300 pe 200, deci e de 1,5 ori mai lată decât e de înaltă. Schimbă ambele numere la fel și își păstrează forma:

- 300 pe 200: mărimea proprie a pozei;
- 150 pe 100: jumătate din fiecare, aceeași formă;
- 450 pe 300: de o dată și jumătate fiecare, aceeași formă.

## Strică-l intenționat

Schimbă doar un număr:

```html preview
<img src="img/cat.svg" alt="O pisica gri adormita intr-o cutie de pantofi" width="300" height="100" />
```

Pisica e turtită. E la fel de lată ca înainte, dar pe jumătate de înaltă. Browserul face ce spun numerele, chiar dacă strică poza. Când schimbi lățimea, calculează și înălțimea care i se potrivește.

---

## Misiune: Mărimea potrivită

**Ce vei vedea**: poza stației, puțin mai mică, cu aceeași formă. Nimic nu e turtit.

Fișierul tău `index.html` arată poza stației la mărimea ei proprie: 320 de pixeli lățime și 200 înălțime. E cam mare pentru partea de sus a paginii.

- Poza stației are un `width` și un `height`.
- Apare cu 240 de pixeli lățime.
- Își păstrează forma: înălțimea ei se potrivește cu lățimea asta.

Calculează înălțimea la fel cum a făcut lecția pentru pisică.
