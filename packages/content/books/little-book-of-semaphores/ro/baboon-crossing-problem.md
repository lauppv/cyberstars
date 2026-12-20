# 40 Problema traversării babuinilor {#40-baboon-crossing-problem}

Problema aceasta e adaptată după *Operating Systems: Design and Implementation* (Sisteme de operare: proiectare și implementare) a lui Tanenbaum ([Tanenbaum 2001](references.md)). Undeva în Parcul Național Kruger, din Africa de Sud, există un canion adânc și o singură frânghie întinsă peste el. Babuinii pot traversa canionul legănându-se mână peste mână pe frânghie, dar dacă doi babuini care merg în direcții opuse se întâlnesc la mijloc, se vor bate și vor cădea în gol. Mai mult, frânghia e destul de rezistentă doar cât să țină 5 babuini. Dacă sunt mai mulți babuini pe frânghie în același timp, se va rupe.

Presupunând că îi putem învăța pe babuini să folosească semafoare, am vrea să proiectăm o schemă de sincronizare cu următoarele proprietăți:

- Odată ce un babuin a început să traverseze, are garanția că ajunge pe partea cealaltă fără să dea peste un babuin care merge în sens invers.

- Nu sunt niciodată mai mult de 5 babuini pe frânghie.

- Un șir continuu de babuini care traversează într-o direcție nu trebuie să-i blocheze la nesfârșit pe babuinii care merg în sens invers (fără înfometare).

Nu voi include o soluție la această problemă, din motive care ar trebui să fie clare.
