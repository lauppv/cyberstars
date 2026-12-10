```java
class Solutie {
    static int adancimeMinima(Nod radacina) {
        if (radacina == null) {
            return 0;
        }
        if (radacina.stanga == null) {
            return 1 + adancimeMinima(radacina.dreapta);
        }
        if (radacina.dreapta == null) {
            return 1 + adancimeMinima(radacina.stanga);
        }
        return 1 + Math.min(adancimeMinima(radacina.stanga), adancimeMinima(radacina.dreapta));
    }
}
```
