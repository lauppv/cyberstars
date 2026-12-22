```message
Ines: Drumul spre stație începe după deal. Mai întâi trebuie să treci de pantă, și ai o singură direcție: drept înainte.
Omar: Și apoi urmez linia și gata?
Ines: Apoi urmezi linia și gata.
```

Mai întâi giroscopul, apoi linia. Tot ce îți trebuie e în partea asta:

- Adună viteza de rotire și știi direcția. Măsoară mai întâi deriva, cât stai pe loc.
- eroare = ce vreau - ce am. Apoi virează împotriva ei.
- Prea slab e lent, prea tare tremură. Dacă o ia razna, uită-te la semne.
- O eroare mică ce nu pleacă are nevoie de o sumă. Suma are nevoie de pereți.
- Urmează marginea liniei, nu linia. Senzorul îți spune cât de mult te-ai abătut.
- Cu cât greșești mai mult, cu atât mergi mai încet.

### Două treburi, una după alta

Aici Dusty are două feluri de a merge și are nevoie de câte unul pe rând. Mai întâi ține direcția.
Când senzorul vede linia pentru prima dată, trece la al doilea și nu se mai întoarce niciodată. Ai
mai construit astfel de programe, cu stări. Aici ajung două.

Ambele treburi sunt regulatoare și arată aproape la fel. Doar eroarea vine din alt loc. Dar uită-te
la numere: o eroare e în grade, cealaltă ajunge până la 430. Fiecare treabă are nevoie de tăria ei.

### Dacă nu merge

Construiește mai întâi o singură treabă. Lasă-l pe Dusty să treacă panta și uită-te unde ajunge.
Abia când ajunge la linie, scrie a doua treabă. Dacă le construiești pe amândouă deodată și Dusty
pleacă aiurea, nu știi pe care să dai vina.

---

## Misiune: Drumul spre stație

1. Ține direcția **0** pe toată panta, cu puterea **100**.
2. Când vezi linia, urmează-i **marginea din dreapta** până la capăt.

Linia începe cam la 3 metri în față. Tot drumul nu are voie să dureze mai mult de **20 de secunde**.

**Rezultat așteptat**

Dusty trece panta în linie dreaptă, dă de drum și îl urmează până la stație.

```found-in
Să treci la momentul potrivit de la un fel de a vira la altul: multe mașini trebuie s-o facă.
- plane: Un avion își ține mai întâi direcția, apoi urmează o undă radio în jos, până la pistă.
- tractor: Un tractor merge până la câmp cu un program, iar printre rânduri cu altul.
- ship: Un feribot traversează marea după busolă și intră în port printre două lumini.
```
