```java
class Solutie {
    // Adancimea subarborelui, sau -1 cand un nod din el nu e echilibrat
    static int adancimeVerificata(Nod nod) {
        if (nod == null) {
            return 0;
        }
        int stanga = adancimeVerificata(nod.stanga);
        int dreapta = adancimeVerificata(nod.dreapta);
        if (stanga == -1 || dreapta == -1 || Math.abs(stanga - dreapta) > 1) {
            return -1;
        }
        return 1 + Math.max(stanga, dreapta);
    }

    static boolean esteEchilibrat(Nod radacina) {
        return adancimeVerificata(radacina) != -1;
    }
}
```
