# 4 Modelul de execuție {#4-execution-model}

Ca să înțelegi sincronizarea în software, trebuie să ai un model despre cum rulează programele. În cel mai simplu model, calculatoarele execută o instrucțiune după alta, în ordine. În acest model, sincronizarea e banală; putem afla ordinea evenimentelor uitându-ne la program. Dacă instrucțiunea A vine înaintea instrucțiunii B, ea va fi executată prima.

Lucrurile se complică în două feluri. O posibilitate este ca calculatorul să fie paralel, adică să aibă mai multe procesoare care rulează în același timp. În acest caz nu e ușor de știut dacă o instrucțiune de pe un procesor este executată înaintea unei instrucțiuni de pe altul.

O altă posibilitate este ca un singur procesor să ruleze mai multe fire de execuție (threads). Un thread este o secvență de instrucțiuni care se execută una după alta. Dacă există mai multe thread-uri, procesorul poate lucra o vreme la unul, apoi poate trece la altul și tot așa.

În general, programatorul nu controlează când rulează fiecare thread; sistemul de operare (mai exact, planificatorul, adică scheduler-ul) ia aceste decizii. Prin urmare, din nou, programatorul nu poate ști când vor fi executate instrucțiunile din thread-uri diferite.

Din punctul de vedere al sincronizării, nu există nicio diferență între modelul paralel și modelul cu mai multe thread-uri. Problema e aceeași. În cadrul unui procesor (sau al unui thread) știm ordinea execuției, dar între procesoare (sau thread-uri) e imposibil de spus.

Un exemplu din viața reală ar putea lămuri lucrurile. Imaginează-ți că tu și prietenul tău Bob locuiți în orașe diferite și într-o zi, pe la ora cinei, începi să te întrebi cine a mâncat primul de prânz în ziua aceea, tu sau Bob. Cum ai putea afla?

Evident, l-ai putea suna și l-ai putea întreba la ce oră a mâncat de prânz. Dar dacă tu ai început prânzul la 11:59 după ceasul tău, iar Bob la 12:01 după ceasul lui? Poți fi sigur cine a început primul? Doar dacă amândoi aveți mare grijă să țineți ceasurile exacte, altfel nu.

Sistemele de calcul au aceeași problemă pentru că, deși ceasurile lor sunt de obicei exacte, precizia lor are întotdeauna o limită. În plus, de cele mai multe ori calculatorul nu ține evidența orei la care se întâmplă lucrurile. Se întâmplă pur și simplu prea multe lucruri, prea repede, ca să se înregistreze ora exactă a fiecăruia.

Provocare: Presupunând că Bob e dispus să urmeze instrucțiuni simple, există vreo cale prin care să poți *garanta* că mâine vei mânca de prânz înaintea lui Bob?
