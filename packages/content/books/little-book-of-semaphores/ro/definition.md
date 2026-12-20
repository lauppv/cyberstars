# 9 Definiție {#9-definition}

Un semafor seamănă cu un număr întreg, cu trei diferențe:

1.  Când creezi semaforul, îi poți da ca valoare inițială orice număr întreg, dar după aceea singurele operații pe care ai voie să le faci sunt incrementarea (creștere cu unu) și decrementarea (scădere cu unu). Nu poți citi valoarea curentă a semaforului.

2.  Când un thread decrementează semaforul și rezultatul este negativ, thread-ul se blochează singur și nu poate continua până când alt thread nu incrementează semaforul.

3.  Când un thread incrementează semaforul și există alte thread-uri care așteaptă, unul dintre thread-urile care așteaptă este deblocat.

Când spunem că un thread se blochează singur (sau simplu, „se blochează”), înseamnă că anunță planificatorul că nu poate continua. Planificatorul nu va mai lăsa thread-ul să ruleze până nu are loc un eveniment care îl deblochează. În tradiția metaforelor amestecate din informatică, deblocarea se numește adesea „trezire”.

Asta e toată definiția, dar ea are câteva consecințe la care ai putea să te gândești.

- În general, nu ai cum să știi, înainte ca un thread să decrementeze un semafor, dacă se va bloca sau nu (în cazuri anume poate reușești să demonstrezi că se va bloca sau că nu se va bloca).

- După ce un thread incrementează un semafor și alt thread este trezit, ambele thread-uri continuă să ruleze concurent. Nu ai cum să știi care thread, dacă vreunul, va continua imediat.

- Când semnalizezi un semafor, nu știi neapărat dacă așteaptă alt thread, așa că numărul de thread-uri deblocate poate fi zero sau unu.

În sfârșit, ai putea să te gândești la ce înseamnă valoarea semaforului. Dacă valoarea este pozitivă, ea reprezintă numărul de thread-uri care pot decrementa fără să se blocheze. Dacă este negativă, reprezintă numărul de thread-uri care s-au blocat și așteaptă. Dacă valoarea este zero, înseamnă că nu așteaptă niciun thread, dar dacă un thread încearcă să decrementeze, se va bloca.
