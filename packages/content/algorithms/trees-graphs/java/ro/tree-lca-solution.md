```java
class Solutie {
    // Intoarce raspunsul daca ambele valori sunt sub nod, altfel pe cea gasita acolo
    static Nod cauta(Nod nod, int p, int q) {
        if (nod == null || nod.valoare == p || nod.valoare == q) {
            return nod;
        }
        Nod stanga = cauta(nod.stanga, p, q);
        Nod dreapta = cauta(nod.dreapta, p, q);
        if (stanga != null && dreapta != null) {
            return nod;
        }
        return stanga != null ? stanga : dreapta;
    }

    static int stramosComun(Nod radacina, int p, int q) {
        return cauta(radacina, p, q).valoare;
    }
}
```
