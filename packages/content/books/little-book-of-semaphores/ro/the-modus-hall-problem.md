# 41 Problema Modus Hall {#41-the-modus-hall-problem}

Problema aceasta a fost scrisă de Nathan Karst, unul dintre studenții de la Olin care au locuit în Modus Hall[^1] în iarna lui 2005.

> După o ninsoare deosebit de abundentă în iarna aceasta, locuitorii din Modus Hall au săpat o potecă, un fel de tranșee, între mahalaua lor de carton și restul campusului. În fiecare zi, unii dintre locuitori merg pe potecă la cursuri, la masă și spre civilizație și înapoi; îi vom ignora pe studenții leneși care au ales să meargă zilnic cu mașina până la Tier 3. Vom ignora și direcția în care merg pietonii. Dintr-un motiv necunoscut, studenții care locuiau în West Hall simțeau din când în când nevoia să se aventureze până la Mods.
>
> Din păcate, poteca nu e destul de lată cât să poată merge doi oameni unul lângă altul. Dacă două persoane din Mods se întâlnesc undeva pe potecă, una dintre ele se va da bucuroasă la o parte, în nămetele care îi vine până la gât, ca să-i facă loc celeilalte. O situație asemănătoare apare dacă se întâlnesc doi locuitori din ResHall. Dacă însă se întâlnesc un păgân din Mods și un puritan din ResHall, urmează o încăierare violentă, în care învingătorii sunt hotărâți doar de numărul lor; adică tabăra cu mai mulți membri o va obliga pe cealaltă să aștepte.

Problema seamănă cu problema traversării babuinilor (în mai multe privințe), cu răsturnarea de situație că controlul secțiunii critice e hotărât prin regula majorității. Asta are potențialul de a fi o soluție eficientă și fără înfometare la problema excluderii pe categorii.

Înfometarea e evitată pentru că, în timp ce o tabără controlează secțiunea critică, membrii celeilalte tabere se adună la coadă până când ajung majoritari. Atunci le pot bloca intrarea noilor adversari în timp ce așteaptă să se elibereze secțiunea critică. Mă aștept ca soluția aceasta să fie eficientă pentru că va tinde să treacă thread-urile prin secțiunea critică în grupuri, permițând concurența maximă în ea.

Provocare: scrie cod care implementează excluderea pe categorii cu regula majorității.

## 41.1 Indiciu pentru problema Modus Hall {#411-modus-hall-problem-hint}

Iată variabilele pe care le-am folosit în soluția mea.

```text numbers title="Modus problem hint"
heathens = 0
prudes = 0
status = 'neutral'
mutex = Semaphore(1)
heathenTurn = Semaphore(1)
prudeTurn = Semaphore(1)
heathenQueue = Semaphore(0)
prudeQueue = Semaphore(0)
```

`heathens` și `prudes` sunt contoare, iar `status` reține starea terenului, care poate fi ‘neutral’, ‘heathens rule’, ‘prudes rule’, ‘transition to heathens’ sau ‘transition to prudes’ (neutru, conduc păgânii, conduc puritanii, tranziție spre păgâni, tranziție spre puritani). Toate trei sunt protejate de `mutex`, după obișnuitul pattern al tabelei de marcaj.

`heathenTurn` și `prudeTurn` controlează accesul la teren, astfel încât să putem bloca o tabără sau cealaltă în timpul unei tranziții.

`heathenQueue` și `prudeQueue` sunt locurile în care așteaptă thread-urile după ce și-au notat intrarea și înainte să intre pe teren.

## 41.2 Soluția pentru problema Modus Hall {#412-modus-hall-problem-solution}

Iată codul pentru păgâni:

```text numbers title="Modus problem solution"
heathenTurn.wait()
heathenTurn.signal()

mutex.wait()
heathens++

if status == 'neutral':
    status = 'heathens rule'
    mutex.signal()
elif status == 'prudes rule':
    if heathens > prudes:
        status = 'transition to heathens'
        prudeTurn.wait()
    mutex.signal()
    heathenQueue.wait()
elif status == 'transition to heathens':
    mutex.signal()
    heathenQueue.wait()
else
    mutex.signal()

# cross the field

mutex.wait()
heathens--

if heathens == 0:
    if status == 'transition to prudes':
        prudeTurn.signal()
    if prudes:
        prudeQueue.signal(prudes)
        status = 'prudes rule'
    else:
        status = 'neutral'
        
if status == 'heathens rule':
    if prudes > heathens:
        status = 'transition to prudes'
        heathenTurn.wait()

mutex.signal()
```

Fiecare student, când își notează intrarea, trebuie să ia în calcul următoarele cazuri:

- Dacă terenul e gol, studentul îl revendică pentru păgâni.

- Dacă păgânii conduc acum, dar cel nou-sosit a înclinat balanța, el blochează turnichetul puritanilor și sistemul trece în modul de tranziție.

- Dacă puritanii conduc, dar cel nou-sosit nu înclină balanța, el intră la coadă.

- Dacă sistemul e în tranziție spre controlul păgânilor, cel nou-sosit intră la coadă.

- Altfel, tragem concluzia că fie conduc păgânii, fie sistemul e în tranziție spre controlul puritanilor. În oricare dintre cazuri, thread-ul acesta poate continua.

La fel, fiecare studentă, când își notează ieșirea, trebuie să ia în calcul mai multe cazuri.

- Dacă e ultima păgână care își notează ieșirea, trebuie să ia în calcul următoarele:

  - Dacă sistemul e în tranziție, înseamnă că turnichetul puritanilor e blocat, așa că trebuie să-l deschidă.

  - Dacă sunt puritani care așteaptă, îi semnalizează și actualizează `status` astfel încât să conducă puritanii. Dacă nu, noua stare e ‘neutral’.

- Dacă nu e ultima păgână care își notează ieșirea, trebuie totuși să verifice posibilitatea ca plecarea ei să încline balanța. În acest caz, închide turnichetul păgânilor și începe tranziția.

O dificultate posibilă a acestei soluții este că oricâte thread-uri ar putea fi întrerupte la linia 3, unde ar fi trecut de turnichet, dar nu și-ar fi notat încă intrarea. Până când își notează intrarea, nu sunt numărate, așa că raportul de forțe s-ar putea să nu reflecte numărul de thread-uri care au trecut de turnichet. De asemenea, o tranziție se încheie când toate thread-urile care și-au notat intrarea și-au notat și ieșirea. În acel moment, s-ar putea să existe thread-uri (de ambele feluri) care au trecut de turnichet.

Aceste comportamente pot afecta eficiența (soluția aceasta nu garantează concurența maximă), dar nu afectează corectitudinea, dacă accepți că „regula majorității” se aplică doar thread-urilor care s-au înscris la vot.

[^1]: Modus Hall e una dintre mai multe porecle ale clădirilor modulare, numite și Mods, în care au locuit unii studenți cât timp se construia al doilea cămin.
