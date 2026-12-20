# Prefață {#preface}

Majoritatea manualelor de Sisteme de operare pentru studenți au un capitol despre sincronizare, care de obicei prezintă un set de primitive (mutex-uri, semafoare, monitoare și uneori variabile de condiție) și probleme clasice precum cititori-scriitori și producători-consumatori.

Când am urmat cursul de Sisteme de operare la Berkeley, și când l-am predat la Colby College, am avut impresia că majoritatea studenților reușeau să înțeleagă soluțiile acestor probleme, dar puțini ar fi fost în stare să le scrie singuri sau să rezolve probleme asemănătoare.

Un motiv pentru care studenții nu înțeleg în profunzime acest material este că îi trebuie mai mult timp și mai multă practică decât își pot permite majoritatea cursurilor. Sincronizarea e doar unul dintre capitolele care se bat pentru loc într-un curs de Sisteme de operare și nu sunt sigur că pot susține că e cel mai important. Dar cred că e unul dintre cele mai provocatoare, mai interesante și (făcut cum trebuie) mai distractive.

Am scris prima ediție a acestei cărți cu scopul de a identifica idiomuri și pattern-uri de sincronizare care să poată fi înțelese separat și apoi asamblate pentru a rezolva probleme complexe. A fost o provocare, pentru că codul de sincronizare nu se compune bine; pe măsură ce crește numărul de componente, numărul de interacțiuni crește necontrolat.

Cu toate acestea, am găsit pattern-uri în soluțiile pe care le-am văzut și am descoperit cel puțin câteva moduri sistematice de a asambla soluții despre care se poate demonstra că sunt corecte.

Am avut ocazia să încerc această abordare când am predat Sisteme de operare la Wellesley College. Am folosit prima ediție a cărții *The Little Book of Semaphores* („Mica carte a semafoarelor”) împreună cu unul dintre manualele standard și am predat sincronizarea ca un fir concurent (thread) pe toată durata cursului. În fiecare săptămână le dădeam studenților câteva pagini din carte, care se terminau cu o provocare și uneori cu un indiciu. Le spuneam să nu se uite la indiciu decât dacă se blocau de tot.

Le-am dat și câteva unelte cu care să-și testeze soluțiile: o mică tablă magnetică pe care puteau scrie cod și un teanc de magneți care reprezentau thread-urile care execută codul.

Rezultatele au fost spectaculoase. Având mai mult timp să asimileze materialul, studenții au arătat o înțelegere profundă cum nu mai văzusem până atunci. Mai important, majoritatea au reușit să rezolve majoritatea provocărilor. În unele cazuri au reinventat soluțiile clasice; în altele au găsit abordări noi și creative.

Când m-am mutat la Olin College, am făcut pasul următor și am creat o jumătate de curs, numită Sincronizare, care acoperea *The Little Book of Semaphores* și implementarea primitivelor de sincronizare în limbaj de asamblare x86, POSIX și Python.

Studenții care au urmat cursul m-au ajutat să găsesc greșeli în prima ediție și câțiva dintre ei au venit cu soluții mai bune decât ale mele. La sfârșitul semestrului, i-am rugat pe fiecare să scrie o problemă nouă, originală (de preferat cu o soluție). Am adăugat contribuțiile lor în a doua ediție.

Tot de la apariția primei ediții, Kenneth Reek a prezentat articolul „Design Patterns for Semaphores” la ACM Special Interest Group for Computer Science Education. El prezintă o problemă, pe care am transformat-o în Problema barului de sushi, și două soluții care ilustrează pattern-uri pe care le numește „Pass the baton” („Predă ștafeta”) și „I’ll do it for you” („O fac eu pentru tine”). După ce am ajuns să apreciez aceste pattern-uri, am reușit să le aplic unor probleme din prima ediție și să scriu soluții care cred că sunt mai bune.

O altă schimbare din a doua ediție este sintaxa. După ce am scris prima ediție, am învățat Python, care nu e doar un limbaj de programare grozav; e și un limbaj de pseudocod excelent. Așa că am trecut de la sintaxa asemănătoare cu C din prima ediție la o sintaxă foarte apropiată de Python executabil[^1]. De fapt, am scris un simulator care poate executa multe dintre soluțiile din această carte.

Cititorii care nu cunosc Python o vor găsi (sper) în mare parte evidentă. Acolo unde folosesc ceva specific Python, explic sintaxa și ce înseamnă. Sper ca aceste schimbări să facă cartea mai ușor de citit.

Paginarea acestei cărți poate părea ciudată, dar spațiile mele goale au o logică. După fiecare provocare, las destul spațiu încât indiciul să apară pe foaia următoare, iar soluția pe foaia de după ea. Când folosesc cartea la curs, o împart câteva pagini o dată, iar studenții le strâng într-un dosar. Sistemul meu de paginare face posibil să dau o problemă fără să dezvălui indiciul sau soluția. Uneori împăturesc și capsez indiciul și îl dau împreună cu problema, ca studenții să poată decide dacă și când să se uite la el. Dacă tipărești cartea pe o singură față, poți arunca paginile goale și sistemul tot funcționează.

Aceasta este o Carte Liberă, ceea ce înseamnă că oricine e binevenit să o citească, să o copieze, să o modifice și să o redistribuie, în limitele licenței. Sper că oamenii vor găsi cartea utilă, dar sper și că vor ajuta la dezvoltarea ei în continuare, trimițând corecturi, sugestii și material nou. Mulțumesc!

Allen B. Downey  
Needham, MA  
1 iunie 2005

[^1]: Diferența principală este că uneori folosesc indentarea ca să arăt codul protejat de un mutex, ceea ce ar produce erori de sintaxă în Python.
