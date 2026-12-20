# 11 De ce semafoare? {#11-why-semaphores}

Când te uiți la definiția semafoarelor, nu e deloc evident de ce ar fi utile. E adevărat că nu avem *nevoie* de semafoare ca să rezolvăm probleme de sincronizare, dar folosirea lor are câteva avantaje:

- Semafoarele impun constrângeri intenționate, care îi ajută pe programatori să evite greșelile.

- Soluțiile cu semafoare sunt adesea curate și ordonate, așa că e ușor de demonstrat că sunt corecte.

- Semafoarele pot fi implementate eficient pe multe sisteme, așa că soluțiile care folosesc semafoare sunt portabile și de obicei eficiente.
