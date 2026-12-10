```java
class Solutie {
    static int maxim;

    // Cea mai mare suma a unui drum care pleaca din nod in jos, 0 daca toate sunt negative
    static int castig(Nod nod) {
        if (nod == null) {
            return 0;
        }
        int stanga = castig(nod.stanga);
        int dreapta = castig(nod.dreapta);
        maxim = Math.max(maxim, nod.valoare + stanga + dreapta);
        return Math.max(0, nod.valoare + Math.max(stanga, dreapta));
    }

    static int sumaMaximaPeDrum(Nod radacina) {
        maxim = radacina.valoare;
        castig(radacina);
        return maxim;
    }
}
```
