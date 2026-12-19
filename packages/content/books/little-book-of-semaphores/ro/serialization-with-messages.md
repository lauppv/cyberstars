# 5 Serializare cu mesaje {#5-serialization-with-messages}

O soluție este să-i spui lui Bob să nu mănânce de prânz până nu-l suni. Apoi, ai grijă să nu-l suni decât după ce ai mâncat. Abordarea poate părea banală, dar ideea din spatele ei, transmiterea de mesaje, este o soluție reală pentru multe probleme de sincronizare. Cu riscul de a insista pe ceva evident, uită-te la această cronologie.

```text numbers title="Thread A (You)"
Eat breakfast 
Work          
Eat lunch     
Call Bob
```

```text numbers title="Thread B (Bob)"
Eat breakfast
Wait for a call
Eat lunch
```

Prima coloană este o listă de acțiuni pe care le faci tu; cu alte cuvinte, firul tău de execuție (thread-ul tău). A doua coloană este thread-ul lui Bob. În cadrul unui thread, putem spune întotdeauna în ce ordine se întâmplă lucrurile. Putem nota ordinea evenimentelor

$$
\begin{aligned}
a1 < a2 < a3 < a4  \\
b1 < b2 < b3
\end{aligned}
$$

unde relația $a1 < a2$ înseamnă că a1 s-a întâmplat înainte de a2.

În general însă, nu avem cum să comparăm evenimente din thread-uri diferite; de exemplu, habar n-avem cine a mâncat primul micul dejun (este $a1
< b1$?).

Dar cu transmiterea de mesaje (apelul telefonic) *putem* spune cine a mâncat primul de prânz ($a3 < b3$). Presupunând că Bob nu are alți prieteni, nu va primi niciun apel până nu suni tu, deci $b2 > a4$ . Combinând toate relațiile, obținem

$$
\begin{aligned}
b3 > b2 > a4 > a3
\end{aligned}
$$

ceea ce demonstrează că tu ai mâncat de prânz înaintea lui Bob.

În acest caz, am spune că tu și Bob ați mâncat de prânz **secvențial**, pentru că știm ordinea evenimentelor, și că ați mâncat micul dejun **concurent**, pentru că nu o știm.

Când vorbim despre evenimente concurente, e tentant să spunem că se întâmplă în același timp, sau simultan. Ca prescurtare e în regulă, atât timp cât îți amintești definiția strictă:

> Două evenimente sunt concurente dacă nu putem spune, uitându-ne la program, care se va întâmpla primul.

Uneori putem spune, după ce programul a rulat, care s-a întâmplat primul, dar adesea nu, și chiar dacă putem, nu există nicio garanție că vom obține același rezultat data viitoare.
