Laptopul Luciei merge greu, iar de vină e dosarul ei de descărcări: poze, facturi, muzică, descărcări care nu s-au terminat niciodată și o copie a CV-ului ei, toate amestecate într-o grămadă. Ți-a cerut să faci ordine înainte să înceapă să-și caute un loc de muncă nou.

**Cu ce pornești.** Totul e în `~/descarcari`, într-o singură grămadă, fără dosare.

**Ce lași la final.**

- în `descarcari`, cinci dosare, rafturile: `imagini`, `documente`, `muzica`, `video` și `arhive`, cu fiecare fișier pe raftul lui și nimic răzleț lângă ele
- nicio descărcare neterminată, niciun fișier de cache, nicio a doua copie a CV-ului
- trei liste în dosarul tău de acasă: `inainte.txt`, `fisiere-mari.txt` și `dupa.txt`

Câteva cuvinte pe care le vei întâlni:

| Cuvântul      | Ce înseamnă                                                                                                      |
| ------------- | ---------------------------------------------------------------------------------------------------------------- |
| extensie      | sfârșitul numelui unui fișier după ultimul punct, ca `.jpg`: spune ce fel de fișier e                            |
| resturi       | fișiere de care Lucia n-are nevoie: o descărcare care nu s-a terminat sau un fișier de cache făcut de un program |
| kilobyte (KB) | o mărime: cam o mie de bytes                                                                                     |
| drum          | unde e un fișier, cu dosarele lui, ca `descarcari/muzica/melodie.mp3`                                            |

**Cum lucrezi.** Faci totul în terminalul din dreapta, pas cu pas. Fiecare pas lasă ceva (un fișier, un dosar, o grămadă mai mică) pe care se sprijină următorul. Bifează un pas când fișierele arată cum cere el. Când toți pașii sunt gata, apasă **Rulează testele**: ele verifică fișierele din acest terminal. Dacă trec, ai terminat proiectul.

Terminalul pornește din nou de la primele fișiere de fiecare dată când deschizi pagina sau apeși Resetează. Așa că fă pașii dintr-o dată, iar după o resetare fă din nou pașii de dinainte (fiecare e o comandă sau două).

## Numără ce e acolo

Salvează lista cu ce e în `descarcari` în `~/inainte.txt`, câte un nume pe fiecare rând, ca să poți compara la final. Câte fișiere are Lucia?

## Aruncă gunoiul

Unele fișiere sunt resturi: descărcări care nu s-au terminat și un fișier de cache. Numele lor îți spun care sunt. Șterge-le pe toate cu o singură comandă, fără să scrii vreun nume întreg.

## Fă rafturile

În `descarcari`, fă cinci dosare cu o singură comandă: `imagini`, `documente`, `muzica`, `video` și `arhive`.

## Sortează după fel

Mută fiecare fișier pe raftul lui după extensie, cu cât mai puține comenzi:

| Extensia                | Raftul      |
| ----------------------- | ----------- |
| `.jpg`, `.png` (poze)   | `imagini`   |
| `.pdf`, `.docx`, `.txt` | `documente` |
| `.mp3`                  | `muzica`    |
| `.mp4`                  | `video`     |
| `.zip`                  | `arhive`    |

Când ai terminat, în `descarcari` rămân doar cele cinci dosare.

## Șterge copia

Lucia și-a salvat CV-ul de două ori: unul dintre fișiere are `-copie` în nume, undeva pe rafturi. Găsește-l după nume.

Înainte să ștergi ceva, asigură-te că e chiar același CV ca primul: același text și aceeași mărime. Apoi șterge copia și păstrează-l pe primul.

## Găsește fișierele mari

Câteva fișiere ocupă aproape tot locul. Salvează în `~/fisiere-mari.txt` fiecare fișier din `descarcari` mai mare de 20 de kilobytes, câte un drum pe fiecare rând, așa cum se vede din interiorul lui `descarcari`, deci fiecare începe cu `./`. Lucia va hotărî singură dacă le păstrează, așa că lasă-le unde sunt.

## Înainte și după

Întoarce-te în dosarul tău de acasă. Salvează fiecare fișier rămas în `descarcari` în `~/dupa.txt`: câte unul pe fiecare rând, cu dosarele lui, începând cu `descarcari/`, în ordine de la A la Z.

Apoi numără ambele liste cu o singură comandă: câte fișiere erau în grămadă și câte sunt acum pe rafturi?
