Majoritatea serverelor din lume nu au ecran și nici mouse, iar cea mai mare parte a
webului rulează pe Linux. Oamenii ajung la aceste mașini printr-un **terminal**: o
fereastră în care scrii o comandă, iar calculatorul îți răspunde în text. O comandă
scrisă poate fi și salvată și rulată din nou mâine, sau pe o sută de mașini deodată. Un
click nu poate.

Linia pe care scrii se numește **prompt**. Scrii o comandă, apeși Enter, iar răspunsul
apare sub ea. Apoi un prompt nou așteaptă comanda următoare.

Prima comandă este **echo**. Ea afișează înapoi cuvintele pe care i le dai. Mai jos ai
un terminal de exercițiu, doar pentru încercări: pornește-l, scrie comanda și apasă
Enter.

```playground
echo
```

```bash
echo Good morning
```

```text
Good morning
```

Prima linie e ce ai scris, a doua e răspunsul. Schimbă cuvintele și rulează din nou:
`echo` afișează orice îi dai.

Cuvintele de după comandă sunt **argumentele** ei. `echo` le afișează așa cum sunt, cu
un spațiu între ele. Ca să păstrezi mai multe spații, sau semne pe care terminalul le
citește în felul lui, pune cuvintele între ghilimele:

```playground
quotes
```

```bash
echo "Two   spaces   stay"
```

```text
Two   spaces   stay
```

Acum rulează fără ghilimele, `echo Two   spaces   stay`: răspunsul este
`Two spaces stay`, cu un singur spațiu între cuvinte.

Pentru Linux, literele mari și cele mici sunt diferite: `echo` merge, `Echo` și `ECHO`
nu merg. Încearcă `Echo Good morning`: terminalul răspunde `command not found`.

### Un cuvânt înainte să începi

În acest curs joci rolul unui intrus în calculatorul unei firme inventate. În viața
reală, să intri într-un calculator fără permisiune este împotriva legii. Oamenii care
testează securitatea unei firme ca meserie o fac cu permisiunea scrisă a acelei firme.

---

## Misiune: Ești înăuntru

Halvenor este o mică bancă online. Reclamele ei spun _Your money, safe with us_ („Banii
tăi, în siguranță la noi”). Săptămâna trecută ai primit un mesaj: Halvenor mută banii
clienților unde nu ar trebui, iar contul unui stagiar care a plecat nu a fost închis
niciodată. Ai folosit acel cont, iar terminalul din dreapta este acum deschis pe unul
dintre serverele Halvenor.

Mai întâi, asigură-te că serverul primește comenzile tale: fă-l să răspundă cu linia
`Halvenor, I am in.`

**Rezultat așteptat**

Linia `Halvenor, I am in.` apare sub comanda ta, exact cum e scrisă aici.
