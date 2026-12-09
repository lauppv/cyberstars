Vărul tău mai mic, Matei, iubește jocurile vechi de aventură în mod text: tastezi `mergi nord`, iar calculatorul îți spune ce vezi. El și-a desenat pe hârtie propriul joc: o brutărie noaptea, o pivniță încuiată și o rețetă de salvat. Vrea să-l joace pe calculator, iar săptămâna viitoare va desena altul.

Așa că nu vei scrie brutăria lui în program. Vei scrie un motor de joc: un program care citește orice lume din datele de intrare și te lasă să te joci în ea.

**Datele de intrare** încep cu lumea. Iată brutăria lui Matei:

```text
5
bucatarie|Bucatarie
Faina acopera fiecare masa. Cuptorul e inca cald.
iesiri: nord=hol, est=camara
obiecte: nimic
camara|Camara
Rafturi cu borcane de dulceata si o lampa intr-un carlig.
iesiri: vest=bucatarie
obiecte: lampa
hol|Hol
Un hol lung, cu portrete de brutari de altadata.
iesiri: sud=bucatarie, jos=pivnita, vest=magazin
obiecte: cheia
pivnita|Pivnita
Saci de faina si o carte de retete prafuita pe un butoi.
iesiri: sus=hol
obiecte: reteta
magazin|Magazin
Partea din fata a brutariei. Usa spre strada e chiar aici.
iesiri: est=hol
obiecte: nimic
1
hol jos cheia
intuneric: pivnita
tinta: reteta magazin
start bucatarie
```

După lume, jucătorul tastează comenzi. Iată un joc întreg, așa cum îl vezi în caseta cu rezultatul când rulezi un program terminat. Comenzile tastate de jucător și răspunsurile jocului vin una după alta:

```text
Camere in lume: 5
== Bucatarie ==
Faina acopera fiecare masa. Cuptorul e inca cald.
Iesiri: est, nord
mergi nord
== Hol ==
Un hol lung, cu portrete de brutari de altadata.
Iesiri: jos, sud, vest
Vezi: cheia
mergi jos
Drumul spre jos e incuiat.
ia cheia
Iei cheia.
descuie jos
Descui drumul spre jos cu cheia.
mergi sud
== Bucatarie ==
Faina acopera fiecare masa. Cuptorul e inca cald.
Iesiri: est, nord
mergi est
== Camara ==
Rafturi cu borcane de dulceata si o lampa intr-un carlig.
Iesiri: vest
Vezi: lampa
ia lampa
Iei lampa.
mergi vest
== Bucatarie ==
Faina acopera fiecare masa. Cuptorul e inca cald.
Iesiri: est, nord
mergi nord
== Hol ==
Un hol lung, cu portrete de brutari de altadata.
Iesiri: jos, sud, vest
mergi jos
== Pivnita ==
Saci de faina si o carte de retete prafuita pe un butoi.
Iesiri: sus
Vezi: reteta
ia reteta
Iei reteta.
mergi sus
== Hol ==
Un hol lung, cu portrete de brutari de altadata.
Iesiri: jos, sud, vest
mergi vest
== Magazin ==
Partea din fata a brutariei. Usa spre strada e chiar aici.
Iesiri: est
Ai reusit! Ti-au trebuit 8 mutari.
```

Câteva cuvinte pe care le vei întâlni:

| Cuvântul | Ce înseamnă                                                       |
| -------- | ----------------------------------------------------------------- |
| cameră   | un loc din lume, ca bucătăria                                     |
| ieșire   | un drum afară dintr-o cameră, într-o direcție: `nord`, `jos`, ... |
| obiect   | un lucru care stă într-o cameră și poate fi luat, ca cheia        |
| inventar | obiectele pe care le are jucătorul la el                          |
| țintă    | obiectul de adus și camera în care trebuie adus, ca să câștigi    |

Comenzile:

| Comanda              | Ce face                                         |
| -------------------- | ----------------------------------------------- |
| `priveste`           | descrie din nou camera                          |
| `mergi <directie>`   | trece printr-o ieșire                           |
| `ia <obiect>`        | ia un obiect                                    |
| `lasa <obiect>`      | lasă un obiect jos, în cameră                   |
| `inventar`           | arată ce are jucătorul la el                    |
| `descuie <directie>` | deschide o ieșire încuiată cu obiectul potrivit |
| `iesire`             | oprește jocul                                   |

**Ca să încerci programul**, apasă Rulează și lipește lumea în caseta cu rezultatul. Apoi tastează comenzi ca să te joci.

Construiește programul pas cu pas, într-un singur fișier. Bifează un pas când programul tău face ce cere pasul. Când crezi că jocul merge, apasă **Rulează testele**: testele joacă brutăria lui Matei și alte lumi. Dacă trec toate, ai terminat proiectul.

## Citește lumea

Lumea vine în ordinea asta:

1. câte camere sunt
2. patru rânduri pentru fiecare cameră: id-ul și numele ei (`bucatarie|Bucatarie`), descrierea, ieșirile și obiectele din ea
3. ieșirile încuiate: câte sunt, apoi câte una pe rând: camera, direcția și obiectul care o deschide (`hol jos cheia`)
4. camerele întunecate (`intuneric: pivnita`)
5. ținta: un obiect și camera în care trebuie adus (`tinta: reteta magazin`)
6. camera în care pornește jucătorul (`start bucatarie`)

O listă de ieșiri, obiecte sau camere întunecate poate fi `nimic`.

Păstrează lumea în dicționare. Găsește fiecare cameră după id-ul ei și păstrează-i numele, descrierea, un dicționar cu ieșirile ei (direcția duce la id-ul unei camere) și o listă cu obiectele ei. După ce ai citit lumea, afișează `Camere in lume: 5`. Fiecare rând de după e o comandă a jucătorului.

## Privește în jur

Jocul începe prin a descrie camera în care e jucătorul, iar `priveste` o descrie din nou:

```text
== Bucatarie ==
Faina acopera fiecare masa. Cuptorul e inca cald.
Iesiri: est, nord
```

Ordonează ieșirile după direcție, de la A la Z. Când în cameră sunt obiecte, adaugă încă un rând cu ele, în ordinea în care stau acolo: `Vezi: lampa`. O cameră fără ieșiri spune `Iesiri: niciuna`.

Apoi citește comenzi până când jucătorul tastează `iesire`, și atunci afișează `La revedere`. Pentru o comandă pe care jocul nu o știe, afișează `Nu inteleg.`. Sari peste rândurile goale.

## Plimbă-te

`mergi <directie>` îl duce pe jucător printr-o ieșire și descrie camera nouă, la fel ca `priveste`. Când camera nu are nicio ieșire în acea direcție, afișează `Nu poti merge pe acolo.` și jucătorul rămâne pe loc.

Numără fiecare mutare care a reușit: ai nevoie de acest număr la final.

## Ia lucruri

- `ia <obiect>` ia un obiect din cameră: `Iei cheia.`, sau `Aici nu e cheia.` când obiectul nu e acolo
- `lasa <obiect>` lasă jos, în cameră, un obiect din inventar: `Lasi cheia jos.`, sau `Nu ai cheia.`
- `inventar` arată ce are jucătorul la el, în ordinea în care a luat lucrurile: `Ai la tine: cheia, lampa`, sau `Ai la tine: nimic`

Un obiect lăsat jos rămâne în camera nouă, la finalul listei ei.

## Drumuri încuiate

O ieșire încuiată nu poate fi folosită până nu e deschisă cu obiectul potrivit. `mergi` prin ea afișează `Drumul spre jos e incuiat.`, iar jucătorul rămâne pe loc.

`descuie <directie>` o deschide când jucătorul are obiectul la el:

```text
descuie jos
Iti trebuie cheia.
ia cheia
Iei cheia.
descuie jos
Descui drumul spre jos cu cheia.
```

Când acea ieșire nu e încuiată, afișează `Nimic nu e incuiat spre jos.`. O ieșire rămâne deschisă după ce a fost descuiată, chiar dacă jucătorul lasă jos cheia.

## Camere întunecate

Într-o cameră întunecată jucătorul nu vede nimic, decât dacă are la el `lampa`. Atunci `priveste`, sau intrarea în cameră, afișează doar numele și rândul acesta:

```text
== Pivnita ==
E prea intuneric ca sa vezi ceva.
```

În întuneric, `ia` afișează `Nu vezi nimic de luat.` Jucătorul poate totuși să iasă dintr-o cameră întunecată: își amintește pe unde a venit.

## Câștigă jocul

Jucătorul câștigă când intră în camera țintă având la el obiectul țintă. După descrierea camerei, afișează câte mutări i-au trebuit. Jocul se termină chiar acolo:

```text
mergi vest
== Magazin ==
Partea din fata a brutariei. Usa spre strada e chiar aici.
Iesiri: est
Ai reusit! Ti-au trebuit 8 mutari.
```

Pentru o singură mutare, scrie `1 mutare`. De la 20 în sus punem „de”: `20 de mutari`. Regula ține de ultimele două cifre: `101 mutari`, dar `120 de mutari`. Acum desenează-i lui Matei o lume a ta și vezi dacă o poate câștiga.
