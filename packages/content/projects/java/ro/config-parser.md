Matei și doi prieteni fac un mic joc spațial, Star Miner. Toate setările lui sunt într-un singur fișier text: numele jucătorului, sunetul, ecranul, jocurile salvate. Fișierul are grupuri în grupuri în liste, scrise în JSON, un format folosit peste tot pe internet. Prietenii nu vor o bibliotecă gata făcută pentru asta: vor să-l înțeleagă. Așa că tu vei scrie în Java cititorul: un parser **recursiv** care transformă textul în obiecte Java, găsește orice setare după calea ei și spune pe ce rând e stricat un fișier stricat.

**Datele de intrare** sunt fișierul de setări, apoi un rând `---`, apoi întrebări, câte una pe fiecare rând, până la `iesire`:

```text
# Setarile pentru Star Miner
{
  "jucator": "Ioana",
  "volum": 0.8,
  "grafica": {
    "ecran_complet": true,
    "rezolutie": { "latime": 1920, "inaltime": 1080 },
    "umbre": "multe"
  },
  "controale": ["W", "A", "S", "D"],
  "salvari": [
    { "nume": "Baza de pe Luna", "nivel": 4 },
    { "nume": "Asteroid", "nivel": 7, "greu": true }
  ],
  "trucuri": null,
  "moduri": []
}
---
vezi jucator
vezi grafica.rezolutie.latime
vezi controale[2]
vezi salvari[1].nume
vezi salvari
tip volum
tip trucuri
tip grafica
vezi grafica.culoare
vezi salvari[5].nume
afiseaza grafica
afiseaza moduri
afiseaza salvari[0]
zboara departe
iesire
```

**Rezultatul** pentru aceste date, când programul e gata:

```text
Valori citite: 16
"Ioana"
1920
"S"
"Asteroid"
[2 elemente]
volum este un numar zecimal
trucuri este gol (null)
grafica este un grup de 3 setari
Nu exista setarea: grafica.culoare
Nu exista setarea: salvari[5].nume
{
  "ecran_complet": true,
  "rezolutie": {
    "latime": 1920,
    "inaltime": 1080
  },
  "umbre": "multe"
}
[]
{
  "nume": "Baza de pe Luna",
  "nivel": 4
}
Foloseste vezi, tip sau afiseaza cu o cale
La revedere
```

Ce poate fi o valoare în fișier:

| În fișier                  | Ce este                   | În Java         |
| -------------------------- | ------------------------- | --------------- |
| `"Ioana"`                  | un text, între ghilimele  | `String`        |
| `1920`                     | un număr întreg           | `Long`          |
| `0.8`                      | un număr zecimal, cu `.`  | `Double`        |
| `true`, `false`            | da sau nu                 | `Boolean`       |
| `null`                     | gol                       | `null`          |
| `{ "nume": valoare, ... }` | un grup de valori cu nume | `LinkedHashMap` |
| `[ valoare, ... ]`         | o listă de valori         | `ArrayList`     |

Un `#` începe un comentariu, până la finalul rândului.

Întrebările:

| Întrebarea        | Ce face                                |
| ----------------- | -------------------------------------- |
| `vezi <cale>`     | afișează valoarea unei setări          |
| `tip <cale>`      | spune ce fel de valoare e o setare     |
| `afiseaza <cale>` | scrie o setare înapoi, frumos aranjată |
| `iesire`          | oprește programul                      |

O cale e făcută din nume cu puncte între ele, ca `grafica.rezolutie.latime`, și `[n]` după un nume pentru elementul `n` dintr-o listă, numărat de la 0: `salvari[1].nume`.

**Ca să încerci programul**, apasă Rulează, dă clic în caseta cu rezultatul și lipește datele de intrare. Programul răspunde la întrebări una câte una și se oprește la `iesire`.

Construiește programul pas cu pas, într-un singur `Main.java`. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele îi dau parserului tău alte fișiere de setări, și stricate. Dacă trec toate, ai terminat proiectul.

## Fișierul și întrebările

Citește rândurile fișierului până la rândul `---`. Apoi citește întrebările, câte una pe fiecare rând, până la `iesire`, și atunci afișează `La revedere`.

## Tokenuri

Întâi taie fișierul în tokenuri și ține minte numărul rândului fiecărui token. Un token este:

- fiecare dintre `{ } [ ] : ,`, singur
- un text, fără ghilimele. Ține minte că a fost un text, ca `"true"` să rămână diferit de `true`
- orice alt grup de litere, cifre, `.`, `-` și `_` (numere, `true`, `false`, `null`)

Un record cu textul tokenului, rândul lui și dacă avea ghilimele e tot ce-ți trebuie.

## Cititorul recursiv

Acum scrie o singură metodă, `value()`, care citește o valoare din tokenurile următoare și o dă înapoi ca obiect Java (vezi tabelul de mai sus):

- `{` începe un grup. Citește un nume între ghilimele, un `:`, apoi o **valoare**: cheamă din nou `value()`. Apoi fie o `,` și numele următor, fie `}`, care încheie grupul. Păstrează valorile într-un `LinkedHashMap`, care păstrează ordinea din fișier
- `[` începe o listă. Citește o **valoare**, apoi fie o `,` și valoarea următoare, fie `]`. Păstrează valorile într-un `ArrayList`

Valorile unui grup sunt citite chiar de `value()`, așa că grupurile din liste din grupuri merg la orice adâncime, fără alt cod. Tot fișierul trebuie să fie un singur grup.

După ce l-ai citit, afișează câte valori simple are (fără grupuri și liste), la orice adâncime:

```text
Valori citite: 16
```

## Găsește o setare

`vezi <cale>` găsește o valoare după calea ei:

```text
vezi jucator
"Ioana"
vezi grafica.rezolutie.latime
1920
vezi salvari[1].nume
"Asteroid"
```

Afișează textele între ghilimele, iar numerele zecimale cu cel puțin o zecimală (`2.0`). Un grup sau o listă se afișează ca mărimea lor: `{3 setari}`, `[2 elemente]`. Pentru unul scrie `1 setare` și `1 element`, iar de la 20 în sus punem „de”: `20 de elemente`.

Când o cale nu duce nicăieri, afișează `Nu exista setarea: grafica.culoare`. Pentru un rând care nu e `vezi`, `tip` sau `afiseaza` cu o cale, afișează `Foloseste vezi, tip sau afiseaza cu o cale`.

## Ce fel de valoare e

`tip <cale>` spune ce ține o setare:

```text
volum este un numar zecimal
trucuri este gol (null)
grafica este un grup de 3 setari
```

Celelalte feluri sunt `un text`, `da sau nu`, `un numar intreg` și `o lista de 4 elemente`.

## Fișiere stricate

Un fișier cu o greșeală trebuie să spună unde e greșeala, apoi să nu mai răspundă la nicio întrebare. Oprește-te la prima problemă și afișeaz-o cu rândul ei:

| Eroarea                                                      | Când                                                      |
| ------------------------------------------------------------ | --------------------------------------------------------- |
| `Randul 7: am gasit "umbre" in loc de , sau }`               | un grup continuă fără `,` (și la fel cu `]` într-o listă) |
| `Randul 7: am gasit ... in loc de :`                         | un nume fără `:` după el                                  |
| `Randul 3: am gasit volum in loc de un nume intre ghilimele` | un nume fără ghilimele                                    |
| `Randul 4: "volum" de doua ori`                              | același nume de două ori într-un grup                     |
| `Randul 2: un text care nu se termina`                       | un `"` fără alt `"` care să-l închidă                     |
| `Randul 5: neasteptat: @`                                    | un caracter care nu poate fi în fișier                    |
| `Randul 9: fisierul se termina inainte de }`                 | fișierul se oprește la mijlocul unei valori               |
| `Randul 1: setarile trebuie sa fie un obiect intre { }`      | fișierul nu e un singur grup                              |
| `Randul 12: mai e ceva dupa final: {`                        | ceva după ultima `}`                                      |

Parserele adevărate fac așa: aruncă o clasă de excepție a lor din adâncul recursivității și o prind o singură dată, sus.

## Scrie-o înapoi

`afiseaza <cale>` scrie o setare înapoi, frumos aranjată:

- un grup sau o listă are câte un element pe fiecare rând, cu încă două spații în față pentru fiecare nivel
- fiecare element în afară de ultimul are o `,` după el
- un grup gol este `{}`, iar o listă goală este `[]`

```text
afiseaza grafica
{
  "ecran_complet": true,
  "rezolutie": {
    "latime": 1920,
    "inaltime": 1080
  },
  "umbre": "multe"
}
```

`afiseaza .` afișează tot fișierul. Și afișarea e recursivă: o metodă care afișează o valoare se cheamă pe ea însăși pentru fiecare element, cu un nivel mai adânc. Acum echipa lui Matei își poate schimba setările fără grijă.
