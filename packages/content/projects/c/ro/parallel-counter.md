Un ziar local își pune online articolele din ultimii patruzeci de ani, iar redactorul-șef vrea cifre despre toate: câte cuvinte, câte litere, de câte ori apare numele orașului. Cu un singur procesor, asta durează mult. Serverul are mai multe procesoare, așa că munca trebuie împărțită: câteva procese de lucru numără fiecare câte o parte din text în același timp și îi trimit cifrele procesului principal, care le adună. Tu o vei scrie în C, cu uneltele pe care le dă sistemul de operare: `fork` și `pipe`.

**Datele de intrare** încep cu un rând: câte procese de lucru să folosești (de la 1 la 8) și cuvântul de căutat. Apoi vine textul, rând după rând, până se termină datele de intrare:

```text
3 a
Furtuna a venit in a treia noapte.
Deodata s-au stins luminile orasului.
Doar farul mai ardea.
Departe pe mare, o barca mica se intorcea.
Andrei a coborat scarile in fuga, cate doua odata.
Barca era aproape acum; a auzit voci.
O franghie a zburat din intuneric.
A tras pana cand barca s-a frecat de nisip.
```

**Rezultatul** pentru aceste date, când programul e gata:

```text
Randuri: 8, procese: 3, cuvantul cautat: "a"
Procesul 1, randurile 1-2: cuvinte: 13, litere: 58, "a": 2
Procesul 2, randurile 3-5: cuvinte: 21, litere: 90, "a": 1
Procesul 3, randurile 6-8: cuvinte: 23, litere: 90, "a": 4

Total: randuri: 8, cuvinte: 57, litere: 238, "a": 7
Numarat de unul singur: la fel
```

Câteva cuvinte pe care le vei întâlni:

| Cuvântul | Ce înseamnă                                                                 |
| -------- | --------------------------------------------------------------------------- |
| proces   | un program în timp ce rulează. Fiecare proces are memoria lui               |
| părinte  | procesul care pornește alte procese. Aici, cel principal                    |
| copil    | un proces pornit de părinte cu `fork`. Aici, fiecare proces de lucru        |
| pipe     | o cale prin care un proces îi trimite octeți altuia                         |
| zombie   | un copil care s-a terminat, dar pe care părintele nu l-a așteptat niciodată |

**Ca să încerci programul**, apasă Rulează, dă clic în caseta cu rezultatul și lipește datele de intrare. Apoi apasă **Termină inputul** sub caseta cu rezultatul (sau Ctrl + D), ca programul să știe că textul s-a terminat.

Construiește programul pas cu pas, într-un singur fișier C. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele îi dau programului alte texte. Dacă trec toate, ai terminat proiectul. Testele verifică și că munca e chiar împărțită: un program fără `fork`, `pipe` și `waitpid` nu trece, orice ar afișa.

## Sarcina

Citește primul rând cu `scanf` și termină acel rând cu `fgets`. Apoi citește textul cu `fgets` într-un tablou de rânduri (cel mult 2000 de rânduri de până la 500 de caractere fiecare) și scoate rândul nou de la finalul fiecărui rând.

Cu mai mult de 8 procese sau mai puțin de 1, afișează `Foloseste intre 1 si 8 procese` și oprește-te. Altfel afișează:

```text
Randuri: 8, procese: 3, cuvantul cautat: "a"
```

Literele mici și mari nu contează când compari cuvântul, așa că păstrează-l cu litere mici.

## Numără o bucată

Înainte de orice proces, scrie numărătoarea în sine: o funcție care numără un interval de rânduri și dă înapoi un struct cu patru numere: rânduri, cuvinte, litere și câte cuvinte sunt cuvântul căutat.

Un cuvânt înseamnă litere una după alta (`isalpha`). Orice altceva desparte cuvintele: `noapte.` este cuvântul `noapte`, iar `s-au` sunt două cuvinte, `s` și `au`. Transformă fiecare cuvânt în litere mici (`tolower`) înainte să-l compari.

## Un proces pentru fiecare bucată

Procesul de lucru `k` (numărat de la 0) primește rândurile de la `k * n / w` până la `(k + 1) * n / w`, fără acesta din urmă. Aici `n` este numărul de rânduri, iar `w` numărul de procese. Asta taie textul în bucăți cât de egale permit rândurile întregi.

`fork()` face o copie a programului care rulează. În copie, copilul, dă înapoi 0. În original, părintele, dă înapoi id-ul procesului copil. Fiecare copil își numără bucata și se termină cu `_exit(0)`. Doar părintele merge mai departe cu restul programului.

Ai grijă aici: părintele și-a afișat primul rând înainte de `fork`, iar `printf` ține textul o vreme într-un buffer înainte să-l scrie. Un copil care se termină cu `exit` ar scrie din nou copia lui a acelui buffer, iar rândul ar apărea de două ori. `_exit` termină copilul fără să scrie vreun buffer.

## Trimite cifrele înapoi

Variabilele unui copil sunt copia lui, așa că părintele nu poate vedea ce a numărat copilul. Ei vorbesc printr-un **pipe**. `pipe(fds)` dă doi descriptori de fișier: `fds[1]` în care scrii și `fds[0]` din care citești.

Fă un pipe pentru fiecare proces de lucru înainte să-i faci `fork`. Copilul își scrie struct-ul cu `write(fds[1], &c, sizeof c)`, iar părintele îl citește cu `read(fds[0], &c, sizeof c)`. Fiecare parte închide capătul pe care nu îl folosește.

## Așteaptă-i pe toți

Copiii rulează în același timp și se pot termina în orice ordine. Părintele citește pipe-urile proceselor în ordine, întâi procesul 1. După ce citește cifrele unui proces, îl așteaptă cu `waitpid`, ca niciun copil terminat să nu rămână în urmă ca zombie.

Doar părintele afișează, și în ordinea proceselor, așa că raportul e mereu același, oricare copil s-ar fi terminat primul:

```text
Procesul 1, randurile 1-2: cuvinte: 13, litere: 58, "a": 2
Procesul 2, randurile 3-5: cuvinte: 21, litere: 90, "a": 1
Procesul 3, randurile 6-8: cuvinte: 23, litere: 90, "a": 4
```

Aici rândurile sunt numerotate de la 1. Un proces fără rânduri afișează `Procesul 4, fara randuri: cuvinte: 0, litere: 0, "a": 0`.

## Verifică munca în echipă

Afișează un rând gol și totalurile tuturor proceselor. Apoi verifică-le: părintele numără singur tot textul, cu aceeași funcție, și compară:

```text
Total: randuri: 8, cuvinte: 57, litere: 238, "a": 7
Numarat de unul singur: la fel
```

Dacă cifrele ar ieși vreodată diferite, ar afișa `Numarat de unul singur: altfel!`. Redactorul-șef l-a rulat pe patruzeci de ani de articole.
