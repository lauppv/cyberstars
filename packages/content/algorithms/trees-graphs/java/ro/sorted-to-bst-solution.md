```java
class Solutie {
    // Construieste arborele din valori[jos..sus]
    static Nod construieste(int[] valori, int jos, int sus) {
        if (jos > sus) {
            return null;
        }
        int mijloc = (jos + sus) / 2;
        Nod nod = new Nod(valori[mijloc]);
        nod.stanga = construieste(valori, jos, mijloc - 1);
        nod.dreapta = construieste(valori, mijloc + 1, sus);
        return nod;
    }

    static Nod dinSirSortat(int[] valori) {
        return construieste(valori, 0, valori.length - 1);
    }
}
```
