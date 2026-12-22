# Arhitectura hardware {#hardware-architecture}

## 16.1 Introducere {#161-introduction}

Se poate spune că primul microprocesor comercial a fost Intel 4004, lansat în 1971. Era un procesor pe patru biți, alcătuit dintr-o serie de circuite integrate. Un an mai târziu, Intel a lansat 8008, un procesor pe opt biți într-un singur cip. În restul deceniului au apărut numeroase familii de microprocesoare și microcontrolere de la diverși producători, printre care 8088, Z80, 6502, 6809 și 68000, ca să numim doar câteva. Ele au fost inima primei generații de calculatoare personale. Performanțele lor, deși impresionante pentru vremea aceea, pălesc în comparație cu ale procesoarelor moderne. Multe foloseau frecvențe de ceas de vreo 1 până la 5 MHz și puteau accesa doar cantități modeste de memorie (de obicei sub un megabyte). Tot atunci a prins avânt integrarea controlului electronic în obiecte de zi cu zi, precum mașinile, cuptoarele cu microunde și televizoarele, iar rezultatul a fost *microcontrolerul*. Un microcontroler poate fi privit ca un microprocesor specializat. De obicei, microcontrolerele nu au puterea de calcul a microprocesoarelor, dar au în schimb alte blocuri funcționale, utile când le legi la senzori, actuatoare, dispozitive de afișare și alte asemenea componente din electronica de consum sau industrială.

Deși fiecare microcontroler e proiectat în felul lui, există anumite teme și elemente care se repetă. Spre deosebire de un microprocesor dintr-un calculator personal, un microcontroler este în general o soluție „totul într-unul”, gândită să reducă costurile și să economisească spațiu. De exemplu, spațiul necesar pentru cod și date într-o aplicație embedded tinde să fie destul de mic față de aplicațiile desktop tradiționale. Prin urmare, toată memoria este inclusă pe microcontroler (a nu se confunda cu *memoria cache* a microprocesoarelor, care există în primul rând ca să mărească viteza de calcul a unității). În plus, microcontrolerul include blocuri funcționale precum timere programabile independente, porturi digitale de intrare/ieșire de uz general (GPIO) și porturi de intrare analogică cu ADC-uri având o rezoluție de opt sau mai mulți biți. Unele controllere conțin și convertoare digital-analog, pentru generarea directă de semnale analogice, sau alte blocuri specializate, care se ocupă de comunicații seriale, comunicații wireless și așa mai departe. Cum un microcontroler poate avea un număr mare de astfel de blocuri de interfață, nu e întotdeauna rentabil să dedici câte un pin extern al circuitului integrat fiecărei funcții de intrare și de ieșire. Prin urmare, pinii sunt de obicei multiplexați, fiecare având mai multe utilizări posibile. De exemplu, un anumit pin ar putea fi programat ca intrare digitală, ca ieșire digitală sau ca ieșire cu modulare în lățime a pulsurilor (evident, nu simultan).

După cum am menționat în Capitolul Doi, procesoarele pot folosi o schemă cu memorie comună pentru cod și date (arhitectura Von Neumann) sau o schemă cu memorie separată (arhitectura Harvard). Arhitectura Harvard este ceva mai puțin flexibilă, dar permite o procesare mai rapidă, deoarece procesorul poate aduce instrucțiuni noi foarte repede și fără nicio coliziune cu accesul la date. În cazul microcontrolerelor, merită observat că memoria care ține codul trebuie să fie *nevolatilă*, altfel programul de control ar înceta să mai existe imediat ce alimentarea e oprită și repornită.

Celălalt element important în arhitectura microprocesoarelor/microcontrolerelor este tipul setului de instrucțiuni folosit. Cele două variante de bază sunt CISC (Complex Instruction Set Computing, set complex de instrucțiuni) și RISC (Reduced Instruction Set Computing, set redus de instrucțiuni). Un procesor CISC conține instrucțiuni care pot cuprinde mai mulți pași de nivel jos, strânși într-unul singur. Deși sună foarte comod, partea proastă este că execuția acestor instrucțiuni durează adesea mai multe cicluri de ceas. Prin comparație, arhitecturile RISC nu folosesc asemenea instrucțiuni complexe, ci se concentrează pe a executa fiecare instrucțiune într-un singur ciclu. De obicei, ele sunt și de tip *pipeline*, adică în timp ce o instrucțiune este executată, următoarea este deja încărcată din memoria de program. Procesoarele RISC sunt folosite peste tot, de la aplicații embedded simple la telefoane mobile și supercalculatoare. Două exemple de procesoare RISC embedded sunt Atmel AVR și ARM. Le găsești în tablete, smartphone-uri, console de jocuri, controllere de jocuri și controllere auto. AVR este nucleul procesoarelor ATmega folosite în majoritatea plăcilor Arduino. Vom examina sistemul Arduino în capitolele următoare.

## 16.2 Nucleul Atmel AVR {#162-atmel-avr-core}

Nucleul de procesor Atmel AVR folosește arhitectura Harvard, cu un pipeline simplu. Mai jos este schema bloc a nucleului din seria AVR.

![Schema bloc a nucleului AVR: memoria flash de program, numărătorul de program, registrul și decodorul de instrucțiuni, cele 32 de registre de uz general, ALU, registrul de stare, memoria SRAM de date, EEPROM-ul și modulele I/O, legate printr-o magistrală de date pe 8 biți](pictures/figure-16-1.jpg "Figura 16.1, schema bloc AVR (Atmel 2014)")

Primul lucru care sare în ochi este că majoritatea blocurilor sunt interconectate printr-o *magistrală de date* pe opt biți (adică un grup de conexiuni paralele, în cazul de față opt). Magistrala de date este bidirecțională, adică un bloc poate pune date pe ea (scriere), iar altul le poate lua de acolo (citire). Evident, e nevoie de o formă de „dirijare a traficului”, iar de asta se ocupă de obicei semnale de sincronizare potrivite și buffere cu trei stări (tri-state)[^1].

ALU, sau unitatea aritmetică și logică (Arithmetic Logic Unit), răspunde de funcțiile de calcul de bază, precum adunarea și scăderea întregilor, operațiile pe biți, comparațiile și altele asemenea. Alături de ea se află 32 de registre de uz general, de opt biți fiecare. ALU face operații cu valorile din registre, nu direct cu valorile din memoria generală. De exemplu, să zicem că vrei să aduni două variabile și să pui rezultatul într-a treia. ALU trebuie să transfere valorile din memorie în registre, unde se face calculul, și apoi să transfere rezultatul înapoi, în locația finală. Un număr mare de registre este o caracteristică frecventă a procesoarelor RISC. Primele procesoare CISC aveau foarte puține registre (de fapt, multe aveau un singur „acumulator” pentru astfel de operații). Există și multe registre specializate care nu apar aici, deoarece țin de modulele IO, de timere și așa mai departe (mai multe despre asta imediat). Trei registre specializate importante sunt *registrul de stare*, *numărătorul de program* (program counter) și *pointerul de stivă* (stack pointer). Numărătorul de program (PC) ține evidența instrucțiunii aflate în execuție (adică a locului în care a ajuns acum codul). Pointerul de stivă (SP) reține adresa de memorie curentă a vârfului stivei (adică locul din memorie folosit pentru variabile temporare și altele asemenea). Registrul de stare (SR) conține o serie de biți care reflectă rezultatele celei mai recente operații ALU și starea generală a procesorului. Registrul de stare AVR conține opt biți, toți cu citire/scriere și inițializați cu 0:

| Bit | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Funcție | I | T | H | S | V | N | Z | C |

*Figura 16.2, registrul de stare AVR (Atmel 2014)*

Biții sunt următorii, conform documentației Atmel:

> **Bit 7 – I: Global Interrupt Enable**
>
> The Global Interrupt Enable bit must be set for the interrupts to be enabled. The individual interrupt enable control is then performed in separate control registers. If the Global Interrupt Enable Register is cleared, none of the interrupts are enabled independent of the individual interrupt enable settings. The I-bit is cleared by hardware after an interrupt has occurred, and is set by the RETI instruction to enable subsequent interrupts. The I-bit can also be set and cleared by the application with the SEI and CLI instructions, as described in the instruction set reference.
>
> **Bit 6 – T: Bit Copy Storage**
>
> The Bit Copy instructions BLD (Bit LoaD) and BST (Bit STore) use the T-bit as source or destination for the operated bit. A bit from a register in the Register File can be copied into T by the BST instruction, and a bit in T can be copied into a bit in a register in the Register File by the BLD instruction.
>
> **Bit 5 – H: Half Carry Flag**
>
> The Half Carry Flag H indicates a Half Carry in some arithmetic operations. Half Carry Is useful in BCD arithmetic.
>
> **Bit 4 – S: Sign Bit, S = N ⊕ V**
>
> The S-bit is always an exclusive or between the Negative Flag N and the Two’s Complement Overflow Flag V.
>
> **Bit 3 – V: Two’s Complement Overflow Flag**
>
> The Two’s Complement Overflow Flag V supports two’s complement arithmetic.
>
> **Bit 2 – N: Negative Flag**
>
> The Negative Flag N indicates a negative result in an arithmetic or logic operation.
>
> **Bit 1 – Z: Zero Flag**
>
> The Zero Flag Z indicates a zero result in an arithmetic or logic operation.
>
> **Bit 0 – C: Carry Flag**
>
> The Carry Flag C indicates a carry in an arithmetic or logic operation.

*Figura 16.3, biții registrului de stare AVR (Atmel 2014)*

Este important să ții minte că starea registrului de stare nu e salvată la intrarea într-o rutină de întrerupere și nici restaurată la revenirea dintr-o întrerupere. De asta trebuie să se ocupe software-ul. Vom vedea cum se face în capitolele viitoare.

## 16.3 Memoria {#163-memory}

Un alt aspect important este memoria. Observă că AVR conține mai multe feluri de memorie, printre care memoria flash de program, memoria statică de date sau SRAM (Static Random Access Memory) și EEPROM (Electrically Erasable Programmable Read-Only Memory). Aplicațiile embedded tipice rulează un singur program, la nesfârșit. Programul trebuie să ruleze din clipa în care dispozitivul e pornit și până e oprit. În multe aplicații, programul nu e actualizat niciodată (un cuptor cu microunde, să zicem). În altele, poate fi actualizat, dar numai de tehnicieni calificați, nu de consumator (de exemplu, sistemul de management al motorului unei mașini). Prin urmare, memoria de program trebuie să fie nevolatilă, adică să-și păstreze conținutul fără alimentare. În trecut, asta se făcea cu ROM (Read-Only Memory) sau PROM (Programmable Read-Only Memory). În ambele, biții individuali pot fi puși pe 1 sau pe 0 cu ajutorul unor legături fuzibile/antifuzibile. Diferența este că memoriile ROM sunt programate la fabricație, iar cele PROM după fabricație. Ambele sunt permanente și nu pot fi reprogramate. ROM este mai ieftin pentru serii mari de producție, dar mai scump în cantități mici. EEPROM are avantajul că poate fi șters și este astfel o formă de stocare nevolatilă cu citire/scriere. Flash RAM este asemănător, dar mult mai ieftin. Are dezavantajul că trebuie programat pe blocuri, pe când EEPROM poate fi programat byte cu byte. De aceea, Flash RAM (numit și NVRAM) este ideal ca mediu de stocare pentru programul principal, iar EEPROM este util ca mediu pentru date care trebuie să supraviețuiască unei opriri și reporniri. Un exemplu posibil de folosire a EEPROM-ului ar fi salvarea preferințelor utilizatorului la o cameră foto digitală. Când oprește și repornește camera, utilizatorul se așteaptă să o găsească „așa cum a lăsat-o”, nu revenită la starea implicită. De obicei, scrierea în EEPROM și citirea din el cer instrucțiuni sau proceduri speciale.

Spre deosebire de Flash RAM și EEPROM, SRAM este volatilă, exact ca variantele obișnuite de DRAM (Dynamic RAM) din calculatoarele personale. RAM-ul static este făcut de obicei din șase tranzistoare aranjate ca bistabil (flip-flop) pentru fiecare bit stocat. Prin comparație, DRAM constă de obicei dintr-o singură combinație tranzistor-condensator pentru fiecare bit. SRAM este mai puțin densă și mai scumpă pe bit decât DRAM, dar e foarte rapidă și nu are nevoie de reîmprospătare (sarcina dintr-o celulă DRAM se scurge în timp, așa că celula trebuie reîmprospătată la intervale regulate). De aceea, SRAM este folosită pentru registrele de uz general și pentru registrele cu scop special/IO. ATmega 328P, folosit pe placa de dezvoltare Arduino Uno, are 32k bytes de Flash RAM, 1k de EEPROM și 2k de SRAM. Uno este prezentat în detaliu în capitolul următor. Prin comparație, ATmega 48A are 4k de Flash, 256 de bytes de EEPROM și 512 bytes de SRAM. Evident, sunt cantități foarte modeste de memorie față de calculatoarele personale, și totuși ajung pentru o gamă largă de aplicații. 328P nu e nici pe departe în vârful piramidei, ca să zicem așa. Alte controllere se laudă cu megabytes de memorie adresabilă. Totuși, nu are rost să alegi un controller supradimensionat pentru o aplicație embedded dată. Memoria în plus, rămasă nefolosită, nu va face aplicația mai rapidă, ci doar hardware-ul mai scump.

Mai departe, toate registrele din nucleul AVR sunt mapate în memorie, adică sunt legate de anumite adrese din SRAM. De exemplu, byte-ul superior (ADCH) și cel inferior (ADCL) ai ieșirii convertorului analog-digital din 328P se găsesc la adresele 0x79 și 0x78. La fel, ieșirea portului B (PORTB) se găsește la adresa 0x25, iar registrul de direcție a datelor al portului B (DDRB) la 0x24. Un tabel detaliat cu toate registrele se află în documentația Atmel 2014, la „Register Summary”. O parte dintre ele sunt în Anexă.

În fine, o serie de alte blocuri, precum unitatea de întreruperi și modulele IO, completează proiectul. Vom privi mult mai îndeaproape aceste blocuri în capitolele care urmează.

[^1]: Un buffer cu trei stări pur și simplu repetă la ieșire semnalul de la intrare, ca un buffer obișnuit, dar oferă și o a treia stare, „high Z” (impedanță mare). Când starea high Z este activată, nu există semnal de ieșire, iar impedanța de ieșire a buffer-ului ajunge la o valoare foarte mare, ceea ce practic îl deconectează de la magistrală.
