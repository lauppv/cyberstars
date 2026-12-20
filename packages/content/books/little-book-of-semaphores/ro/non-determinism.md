# 6 Nedeterminism {#6-non-determinism}

Programele concurente sunt adesea **nedeterministe**, adică nu poți spune, uitându-te la program, ce se va întâmpla când se execută. Iată un exemplu simplu de program nedeterminist:

```text numbers title="Thread A"
print "yes"
```

```text numbers title="Thread B"
print "no"
```

Pentru că cele două thread-uri rulează concurent, ordinea execuției depinde de planificator. La oricare rulare a acestui program, rezultatul poate fi „yes no” sau „no yes”.

Nedeterminismul este unul dintre lucrurile care fac programele concurente greu de depanat. Un program poate funcționa corect de 1000 de ori la rând, iar apoi poate să cadă la a 1001-a rulare, în funcție de deciziile pe care le ia planificatorul.

Bug-urile de acest fel sunt aproape imposibil de găsit prin testare; pot fi evitate doar programând cu mare atenție.
