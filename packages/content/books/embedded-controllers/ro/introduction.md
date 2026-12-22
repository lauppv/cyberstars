# Introducere {#introduction}

Textul acesta prezintă și dezvoltă noțiuni legate de limbajul de programare C și de controllerele embedded, mai exact de sistemul de dezvoltare Arduino și de microcontrolerele Atmel ATmega pe care se bazează. E gândit să încapă în timpul unui curs obișnuit de 3-4 credite din programele de inginerie electrică aplicată și de ingineria calculatoarelor, deși s-ar potrivi și unui curs de informatică orientat spre hardware. De aceea, textul nu încearcă să acopere *fiecare* aspect al limbajului C, al sistemului Arduino sau al microcontrolerelor Atmel AVR. Prima secțiune se ocupă de limbajul C în sine. Presupunem că studentul e relativ nou în C, dar are ceva experiență cu un alt limbaj de nivel înalt, de exemplu Python. Asta înseamnă că noțiuni precum condițiile și iterația îi sunt deja cunoscute și că se poate pune pe treabă destul de repede. De acolo trecem la mediul de dezvoltare Arduino.

Spre deosebire de puzderia de cărți despre Arduino apărute până acum, textul acesta nu se bazează pur și simplu pe bibliotecile Arduino. Oricât de comode ar fi bibliotecile, există și alte moduri de a programa plăcile, uneori mult mai eficiente. Multe dintre capitole examinează codul sursă al bibliotecilor, ca să vedem „ce e sub capotă”. Abordarea aceasta mai generală înseamnă că studentului îi va fi mai ușor să folosească alte procesoare și sisteme de dezvoltare, în loc să fie legat strâns de o singură platformă.

Toate schemele și tabelele de date Atmel provin din versiunea publicată a documentației Atmel 328P, care se găsește la [https://www.microchip.com/wwwproducts/en/ATMEGA328P](https://www.microchip.com/wwwproducts/en/ATMEGA328P) Ea are ultimul cuvânt în privința funcționării și performanțelor lui 328P și oricine e interesat ar trebui să se familiarizeze cu ea.

Textul e însoțit de un manual de laborator. Alte manuale de laborator OER (Open Educational Resource, resursă educațională deschisă) din această serie sunt Computer Programming with Python și Science of Sound. Există texte și manuale de laborator OER pentru Operational Amplifiers & Linear Integrated Circuits, Semiconductor Devices, DC Electrical Circuit Analysis și AC Electrical Circuit Analysis. Te rog să cauți pe site-urile mele cele mai noi versiuni.

## O notă din partea autorului {#a-note-from-the-author}

Textul acesta a fost conceput pentru programul nostru AAS de inginerie electrică aplicată (Electrical Engineering Technology), acreditat ABET. Mai exact, îl folosim la cursul de controllere embedded din anul al doilea. Le sunt îndatorat studenților mei, colegilor și familiei MVCC pentru sprijinul și încurajările primite în acest proiect. Aș fi putut căuta o editură tradițională pentru lucrarea aceasta, dar, fiind de multă vreme un susținător al programelor freeware și shareware, la care am și contribuit, am hotărât s-o public sub o licență Creative Commons necomercială, cu distribuire în condiții identice. Îi încurajez și pe alții să folosească acest manual în munca lor și să construiască pe baza lui. Dacă adaugi ceva la acest efort, ți-aș fi recunoscător să mă anunți.

*„Când lucrurile ajung atât de mari, n-am deloc încredere în ele*\
*Dacă vrei să ai control, trebuie să le ții mici”*

*- Peter Gabriel*
