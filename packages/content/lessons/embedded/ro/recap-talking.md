```message
Omar: Mâine am doar zece minute cu Dusty, și apoi Marte se întoarce cu spatele la noi. Îi trimit toate ordinele deodată și vreau să știu după aceea ce a făcut.
```

Zece minute și nicio a doua șansă. Așa funcționează misiunile adevărate: urcă o listă de ordine
și coboară un raport.

Ce poți folosi:

- Literele așteaptă într-o cutie cu 64 de locuri. `Serial.available` întreabă, `Serial.read` ia una.
- Adună-le într-un array până vine linia nouă. Lasă loc pentru `'\0'`.
- `strcmp` e 0 când două texte sunt la fel. `strncmp` se uită la primele litere.
- `atoi` transformă cifrele într-un număr. Verifică numărul înainte să-l folosești.
- Fiecare rând primește exact un răspuns, mereu cu aceleași cuvinte.
- I2C: adresă, registru, cerere. Doi bytes fac un număr.

### Ce se întâmplă când nu citește nimeni?

Cât timp Dusty merge, programul tău așteaptă într-un `while` și nu citește. Următoarele ordine
așteaptă în cutie. În 64 de locuri încap cinci sau șase ordine scurte. Dacă vin mai multe,
ultimele litere se pierd, și nu-ți spune nimeni. Pentru lista de azi cutia e destul de mare. Dar
ține minte numărul.

### Rotirea

Ai învățat două moduri de a te roti cu un sfert de tură: după ceas și după roți. Ia-l pe cel în
care ai încredere. După roți sunt 17 pulsuri pe fiecare parte, iar cam unul dintre ele îl face
Dusty din inerție, după ce s-au oprit motoarele.

---

## Misiune: Lista zilei

Dusty știe patru ordine:

- `DRIVE` și un număr de la **1 la 200**: mergi înainte atâția centimetri
- `RIGHT`: un sfert de tură la dreapta, pe loc
- `LEFT`: un sfert de tură la stânga, pe loc
- `REPORT`: răspunde cu centimetrii parcurși înainte de la pornire, toți la un loc, de exemplu
  `Parcurs: 140`

Ordinele bune primesc un `OK` **când sunt terminate**. `REPORT` primește doar rândul lui. Orice
altceva primește un `ERROR`, și nimic nu se mișcă.

**Rezultat așteptat**

Dusty parcurge lista, refuză ordinele greșite și știe cât a mers.

```found-in
O listă de ordine și un raport la final: când ești departe, altfel nu se poate.
- satellite: Sateliții își primesc ordinele pe ziua respectivă când zboară pe deasupra unei antene.
- ship: Roboții care înoată pe sub gheață lucrează după o listă, pentru că acolo nu ajunge niciun semnal radio.
- tractor: Un tractor fără șofer își primește dimineața tot câmpul sub formă de listă.
```
