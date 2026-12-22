```message
Omar: Vreau să fac poze unui metru pătrat din toate cele patru părți. Dusty trebuie să meargă în jurul lui și să se întoarcă exact de unde a pornit.
Ines: Iar eu țin mâna pe butonul de urgență. Pentru orice eventualitate.
```

Când un rover ocolește un pătrat și vine acasă, vin acasă cu el și toate greșelile mici. O
întoarcere greșită cu trei grade, de patru ori, înseamnă douăsprezece grade la final. De
aceea le place inginerilor testul acesta. Încearcă să iasă mai bine de fiecare dată.

Ce îți trebuie din partea aceasta:

- `attachInterrupt(digitalPinToInterrupt(pin), functie, RISING)` pentru pinii 2 și 3.
- Funcția care răspunde e foarte scurtă, iar variabilele pe care le schimbă sunt `volatile`.
- Un puls înseamnă 4,08 centimetri. Un metru are între 24 și 25 de pulsuri.
- Un sfert de tură pe loc înseamnă 17 pulsuri pentru fiecare parte.
- După ce oprești curentul, Dusty mai merge puțin din inerție. Încetinește sau oprește-te
  puțin mai devreme.
- O întrerupere la schimbarea pinului lasă orice pin să sune: `PCICR`, `PCMSK0` și un `ISR`.

### Oprirea trebuie să câștige

Gândește-te la asta înainte să scrii. Butonul e apăsat în mijlocul unui `while` care
așteaptă pulsuri. Roțile se opresc, deci nu mai vin pulsuri. Unde e programul tău acum? Tot
așteaptă. Nu e rău. Dar dacă mai vine un puls, pentru că Dusty mai merge din inerție,
`while`-ul se poate termina, iar programul trece la pasul următor. Pornește iar roțile!

Deci nu ajunge să oprești roțile. Programul trebuie să **țină minte** că a fost oprit și să
se întrebe asta înainte să le pornească. Pune întrebarea unde nimeni nu poate trece pe lângă
ea: chiar în `mergi`.

### Măsoară, apoi schimbă

Rulează programul și uită-te la harta văzută de sus. Unde ajunge Dusty? Dacă privește prea
mult spre dreapta, se rotește prea mult. Schimbă un singur număr și rulează din nou. Niciodată
două odată, altfel nu vei ști care dintre ele a ajutat.

---

## Misiune: În jurul pătratului

1. Mergi în jurul unui pătrat cu laturile de **un metru**, întorcând mereu la **dreapta**.
   Folosește roțile, nu ceasul. La final, Dusty stă în locul de pornire și privește în
   aceeași direcție ca la început.
2. Dacă cineva apasă butonul, roțile se opresc imediat și rămân oprite definitiv.

**Rezultat așteptat**

Dusty merge în pătrat și vine acasă. La o apăsare se oprește oriunde ar fi și nu mai
pornește niciodată.

```found-in
Întoarcerea la punctul de pornire e cel mai greu test pentru orice se mișcă.
- robot: Un robot aspirator trebuie să-și găsească în fiecare zi drumul înapoi la încărcător.
- drone: O dronă zboară singură acasă când bateria e slabă.
- tractor: Un tractor fără șofer merge linie după linie, iar liniile nu trebuie să se încrucișeze.
```
