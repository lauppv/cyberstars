Căutarea, într-un singur tabel:

| Comandă                                   | Găsește                                                                   |
| ----------------------------------------- | ------------------------------------------------------------------------- |
| `grep cuvânt fișier`                      | liniile care conțin un cuvânt                                             |
| `grep -i`, `-c`, `-n`, `-v`, `-w`         | orice litere, un număr, numere de linie, celelalte linii, cuvinte întregi |
| `grep -r cuvânt folder`                   | linii din toate fișierele de sub un folder, cu căile lor                  |
| `grep -E 'model'`                         | linii care conțin text de o anumită formă                                 |
| `find folder -name 'model'`               | fișiere după nume                                                         |
| `find ... -type f -newermt ... -size ...` | fișiere după fel, dată, mărime                                            |
| `find ... -exec cmd {} \;`                | face ceva cu fiecare fișier găsit                                         |
| `file`, `which`                           | ce e de fapt un fișier, unde stă o comandă                                |

O căutare duce adesea la următoarea: o linie numește un fișier, numele fișierului duce
la folderul lui, fișierul conține răspunsul.

---

## Misiune: Cheia de backup

Adminii au scos cheia de backup a plăților din configurație înainte de audit. Unul dintre
fișierele lor spune în ce fel de fișier a ajuns; ca s-o găsești îți trebuie trei căutări,
fiecare ducând la următoarea:

1. Caută în folderele Halvenor ce au scris adminii despre cheia de backup (backup key).
2. Găsește fișierul la care trimite.
3. Arată linia cheii din el: o cheie de forma completă (`HXK-`, patru cifre, patru
   litere mari, patru cifre).

**Rezultat așteptat**

Calea fișierului care conține cheia e pe ecran, găsită după nume, și la fel linia cu
cheia, singură.
