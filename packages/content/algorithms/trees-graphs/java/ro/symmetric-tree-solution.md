```java
class Solutie {
    // Adevarat cand arborele a e imaginea in oglinda a arborelui b
    static boolean inOglinda(Nod a, Nod b) {
        if (a == null && b == null) {
            return true;
        }
        if (a == null || b == null) {
            return false;
        }
        return a.valoare == b.valoare && inOglinda(a.stanga, b.dreapta) && inOglinda(a.dreapta, b.stanga);
    }

    static boolean esteSimetric(Nod radacina) {
        return radacina == null || inOglinda(radacina.stanga, radacina.dreapta);
    }
}
```
