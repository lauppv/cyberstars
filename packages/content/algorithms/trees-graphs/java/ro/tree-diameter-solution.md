```java
class Solutie {
    static int maxim;

    // Cate noduri are cel mai lung drum in jos din nod
    static int celMaiLungInJos(Nod nod) {
        if (nod == null) {
            return 0;
        }
        int stanga = celMaiLungInJos(nod.stanga);
        int dreapta = celMaiLungInJos(nod.dreapta);
        maxim = Math.max(maxim, stanga + dreapta);
        return 1 + Math.max(stanga, dreapta);
    }

    static int diametru(Nod radacina) {
        maxim = 0;
        celMaiLungInJos(radacina);
        return maxim;
    }
}
```
