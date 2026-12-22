# Bits & Pieces: Circuitul de intrare analogică {#bits--pieces-analog-input-circuitry}

## 25.1 Introducere {#251-introduction}

Oricât de utile ar fi porturile digitale de intrare/ieșire, e nevoie și de porturi care variază continuu, adică analogice. Controllerele sunt, desigur, dispozitive digitale prin natura lor, dar asta nu înseamnă că semnalele analogice sunt interzise. Totuși, ce găsești pe un microcontroler sau altul diferă considerabil. La unele modele, circuitele analog-digitale și digital-analogice trebuie adăugate la sistemul controllerului ca dispozitive periferice. Asta e valabil mai ales pentru controllerele mai ieftine sau pentru aplicațiile mai specializate, care cer performanțe extreme (de exemplu, un aparat de înregistrare sau redare audio digitală de înaltă definiție). Majoritatea controllerelor de uz general au un convertor analog-digital (ADC), iar unele includ și un convertor digital-analog (DAC). Rezoluția și viteza acestor convertoare pot varia destul de mult de la un controller la altul. În acest capitol ne vom concentra pe sistemul ADC din seria ATmega. Deși discuția noastră va fi destul de specifică, conceptele prezentate se aplică și la multe alte controllere, făcute de alți producători. Pot să difere doar performanțele și detaliile de funcționare.

O folosire tipică a unui ADC este captarea valorii unui senzor extern sau a unui dispozitiv de intrare al utilizatorului la un anumit moment. De pildă, poate vrem să măsurăm tensiunea de ieșire a unui senzor de temperatură sau de lumină. Cât despre un dispozitiv de interfață cu utilizatorul, o posibilitate e să măsurăm tensiunea de pe un potențiometru (cu bornele exterioare legate la alimentare și la masă, iar cursorul legat la portul de intrare analogică). Când utilizatorul rotește potențiometrul, tensiunea se schimbă. Această tensiune ar putea reprezenta tot felul de variabile, de la volumul la care se redă muzica până la viteza unui motor. Astfel de aplicații pot fi considerate „instantanee”, adică folosiri cu o singură conversie. Cu alte cuvinte, nu ne petrecem tot timpul transformând continuu tensiunea portului în valori digitale, așa cum am face, să zicem, cu un aparat care captează forme de undă. În cazul a ceva de felul unui senzor de temperatură, facem conversii pur și simplu când avem nevoie de ele. La dispozitivele de interfață cu utilizatorul, cât timp putem obține valori suficient de repede, controlul i se va părea continuu utilizatorului. În unele aplicații, asta poate să nu ceară mai mult de vreo duzină de conversii pe secundă. Compară asta cu zecile de mii de conversii pe secundă necesare pentru ceva ca digitizarea semnalelor audio.

Desigur, s-ar putea să avem nevoie de mai multe dispozitive de interfață cu utilizatorul. Gândește-te la ceva atât de obișnuit ca un receiver stereo. De regulă am găsi butoane rotative pentru volum, balans, joase, înalte și așa mai departe. Ar fi foarte nepractic să avem un singur buton rotativ care controlează totul și, lângă el, o serie de butoane care să arate funcția lui curentă. Sau, într-un mediu industrial, s-ar putea să trebuiască să monitorizăm temperaturile din mai multe locuri, împreună cu alți parametri de mediu. Deși am putea folosi câte un ADC pentru fiecare, are mult mai mult sens să folosim un singur ADC și să-l multiplexăm la mai mulți pini externi. Gândește-te la ei ca la mai multe canale de intrare. Alegem canalul (senzorul) dorit, facem măsurătoarea și mergem mai departe.

Asta nu înseamnă că folosim doar acest mod „instantaneu”. Există alte aplicații care cer monitorizarea continuă a semnalului extern și alte tehnici de a obține măsurătoarea. Prin urmare, sistemele ADC pot fi configurate pentru o singură conversie la cerere, ca mai sus, pot rula liber (free running) sau conversia poate fi declanșată de un alt eveniment. Din cauza acestor cerințe, circuitele și interfața de programare pentru intrările analogice tind să fie mult mai complicate (și mult mai flexibile) decât ce am văzut la intrările digitale. De exemplu, sistemele ADC au adesea mai multe registre și mai mulți biți dedicați unor parametri ca modul de achiziție a eșantioanelor, viteza de conversie, alinierea datelor, multiplexarea pinilor și așa mai departe.

## 25.2 Sistemul ADC de pe ATmega {#252-atmega-adc-system}

O schemă bloc a sistemului ADC de pe ATmega se găsește în Figura 25.1.

![Schema bloc a convertorului analog-digital: multiplexorul de intrare cu pinii de la ADC0 la ADC7, selecția referinței, comparatorul cu eșantionare și memorare, DAC-ul pe 10 biți, logica de conversie, prescaler-ul și registrele ADC pe magistrala de date](pictures/figure-25-1.jpg "Figura 25.1, circuitul ADC (Atmel 2014)")

Inima sistemului e un singur DAC cu aproximări succesive, cu rezoluție de 10 biți. Viteza maximă de conversie la rezoluție completă e de aproximativ 15 k eșantioane pe secundă. E clar că nu ajunge pentru aplicații ca sunetul de calitate CD sau video, dar e mai mult decât suficient de rapid pentru majoritatea senzorilor și pentru urmărirea interfeței cu utilizatorul. Specificațiile de performanță ale convertorului includ o eroare de neliniaritate integrală de 0,5 LSB și o precizie absolută de ±2 LSB. Pe cip există o tensiune de referință, dar se poate folosi și una externă. Convertorul include un sistem de eșantionare și memorare (sample-and-hold), care stabilizează măsurătoarea pentru semnale de intrare ce se schimbă rapid. Există un multiplexor cu opt canale, deși la unele capsule sunt folosite doar șase dintre ele (capsula din configurația standard a plăcii Arduino Uno folosește șase). Circuitul de intrare e optimizat pentru surse cu o impedanță de ieșire de 10 KΩ sau mai mică. E foarte important și să reții că sistemul e unipolar și va răspunde doar la tensiuni pozitive. Dacă semnalul de măsurat e bipolar, va fi nevoie de un fel de deplasare a nivelului de curent continuu.

Sistemului ADC îi sunt asociate mai multe registre. Ele apar în Figura 25.2.

| `Register` | `Bit 7` | `Bit 6` | `Bit 5` | `Bit 4` | `Bit 3` | `Bit 2` | `Bit 1` | `Bit 0` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ADCSRA` | `ADEN` | `ADSC` | `ADATE` | `ADIF` | `ADIE` | `ADPS2` | `ADPS1` | `ADPS0` |
| `ADCSRB` | `-` | `ACME` | `-` | `-` | `-` | `ADTS2` | `ADTS1` | `ADTS0` |
| `ADMUX` | `REFS1` | `REFS0` | `ADLAR` | `-` | `MUX3` | `MUX2` | `MUX1` | `MUX0` |
| `ADCH` | `ADC9/-` | `ADC8/-` | `ADC7/-` | `ADC6/-` | `ADC5/-` | `ADC4/-` | `ADC3/9` | `ADC2/8` |
| `ADCL` | `ADC1/7` | `ADC0/6` | `-/ADC5` | `-/ADC4` | `-/ADC3` | `-/ADC2` | `-/ADC1` | `-/ADC0` |

*Figura 26.2, registrele ADC*

`ADCSRA` și `ADCSRB` sunt registrele de control și stare analog-digitale (Analog-Digital Control and Status Registers). Iată descrierea biților lor:

- `ADEN`: activare (ENable). Pune-l pe unu ca să activezi sistemul analog-digital.
- `ADSC` : pornirea conversiei (Start Conversion). Pune-l pe unu ca să pornești o conversie. Când conversia s-a încheiat, hardware-ul va readuce acest bit la zero. Scrierea lui zero în acest bit nu are niciun efect.
- `ADATE`: activarea declanșării automate (Auto Trigger Enable). Pune-l pe unu pentru modul de declanșare automată. Un front crescător al semnalului de declanșare ales va porni o conversie. Sursa de declanșare se alege prin biții `ADTS` din registrul `ADCSRB` (mai jos).
- `ADIF`: flag-ul de întrerupere (Interrupt Flag). Se folosește în modul cu întreruperi. Bitul e pus pe 1 când o conversie s-a încheiat și registrele de date sunt actualizate. E pus pe 0 de hardware când se execută rutina de tratare a întreruperii. Folosește-l împreună cu `ADIE`.
- `ADIE`: întrerupere activată (Interrupt Enabled). Pune-l pe unu ca să activezi întreruperea de conversie ADC. Folosește-l împreună cu `ADIF`.
- `ADPS2-0`: biții de prescaler. Acești biți sunt folosiți ca să dividă semnalul de ceas al sistemului până la ceasul ADC-ului. 000 și 001 dau o împărțire la doi, iar valorile din ce în ce mai mari dublează divizarea ceasului, 111 dând împărțirea la 128.
- `ACME`: multiplexorul comparatorului analogic activat (Analog Comparator Multiplexer Enabled). Punerea acestor biți pe 1 permite oricăruia dintre cei opt pini ADC multiplexați să înlocuiască intrarea negativă a comparatorului analogic.
- `ADTS2-0`: sursa de declanșare (Trigger Source). Dacă `ADATE` e pus pe unu, acești biți stabilesc sursa de declanșare. 000 e modul de rulare liberă, 001 declanșează de la comparatorul analogic, 010 folosește cererea de întrerupere externă 0 (External Interrupt Request 0), iar valorile rămase stabilesc diverse surse de la timere/numărătoare.

`ADMUX` e registrul de selecție al multiplexorului analog-digital (Analog-Digital MUltipleXer). El e folosit și pentru alegerea referinței și pentru alinierea datelor. Urmează descrierea biților:

- `REFS1-0`: tensiuni de referință (REFerence). 00 dă pinul `AREF`, 01 dă `AVCC`, 11 dă referința internă de 1,1 volți, iar 10 e rezervat.
- `ADLAR`: alinierea rezultatului la stânga (Left Adjust Result). Punerea acestui bit pe 1 aliniază la stânga biții de ieșire în registrele `ADCH/ADCL`. Punerea pe zero îi aliniază la dreapta.
- `MUX3-0`: multiplexorul (MUltipleXer). Acești biți aleg pinul de intrare. 000 alege `ADC0`, 001 alege `ADC1` și tot așa până la 1000, care alege `ADC8` (senzorul de temperatură). 1110 alege referința de 1,1 volți, iar 1111 alege masa. Toate celelalte valori sunt rezervate.

În sfârșit, avem `ADCH` și `ADCL`, registrele de ieșire High și Low ale ADC-ului. Sunt două registre pentru că acesta e un convertor pe 10 biți, dar registrele țin doar câte opt biți fiecare. Există două moduri de funcționare, în legătură cu bitul `ADLAR` din registrul `ADMUX`. Dacă `ADLAR` e pe 1, atunci cei opt biți de sus vor fi puși în `ADCH`, iar cei doi biți de jos vor fi puși în partea de sus a lui `ADCL`. Dacă `ADLAR` e pe 0, atunci cei opt biți de jos se vor găsi în `ADCL`, iar cei doi biți de sus se vor găsi în partea de jos a lui `ADCH`. Gândește-te la cele două registre ca la un singur registru de 16 biți, cu biții împinși la stânga sau la dreapta, ca în Figura 26.3.

|  | `ADCH` |  |  |  |  |  |  |  | `ADCL` |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ADLAR` | `Bit 15` | `Bit 14` | `Bit 13` | `Bit 12` | `Bit 11` | `Bit 10` | `Bit 9` | `Bit 8` | `Bit 7` | `Bit 6` | `Bit 5` | `Bit 4` | `Bit 3` | `Bit 2` | `Bit 1` | `Bit 0` |
| `1` | `ADC9` | `ADC8` | `ADC7` | `ADC6` | `ADC5` | `ADC4` | `ADC3` | `ADC2` | `ADC1` | `ADC0` | `-` | `-` | `-` | `-` | `-` | `-` |
| `0` | `-` | `-` | `-` | `-` | `-` | `-` | `ADC9` | `ADC8` | `ADC7` | `ADC6` | `ADC5` | `ADC4` | `ADC3` | `ADC2` | `ADC1` | `ADC0` |

*Figura 26.3, alinierea datelor*

Dacă ai nevoie de o rezoluție de numai opt biți, poți să aliniezi la stânga și să citești doar `ADCH`, ignorând `ADCL`.

Funcționarea cu o singură conversie e destul de simplă. Mai întâi, scrie-ți secțiunea de inițializare. Ea începe cu punerea lui `ADEN` pe 1, ca să activezi sistemul. Apoi hotărăște valoarea potrivită pentru prescaler. Specificațiile cipului arată că circuitul cu aproximări succesive va funcționa cel mai bine cu un ceas ADC între 50 kHz și 200 kHz. O conversie obișnuită durează 13 cicluri de ceas ADC (prima conversie va dura 25, din cauza inițializării). Odată stabilit acest lucru, setează `ADLAR` pentru alinierea datelor și `REFS` pentru tensiunea de referință. Apoi setează biții din `ADMUX` ca să stabilești canalul de intrare. La final, pune `ADSC` pe 1 ca să pornești o conversie. Poți să aștepți după acest bit sau să revii la el mai târziu. Când conversia s-a încheiat, hardware-ul îl va readuce la zero. În acel moment, citește valoarea din `ADCL` și combin-o (deplasare și SAU) cu valoarea citită din `ADCH` într-un întreg de 16 biți. Reține că *trebuie* să citești `ADCL` înainte să citești `ADCH`. Citirea lui `ADCL` blochează registrele ADC și împiedică hardware-ul să le suprascrie la o conversie următoare. Citirea lui `ADCH` le deblochează.

Ne vom uita mai atent la partea de software în capitolul următor.
