```java
class Solutie {
    static Nod insereaza(Nod radacina, int valoare) {
        if (radacina == null) {
            return new Nod(valoare);
        }
        if (valoare < radacina.valoare) {
            radacina.stanga = insereaza(radacina.stanga, valoare);
        } else {
            radacina.dreapta = insereaza(radacina.dreapta, valoare);
        }
        return radacina;
    }
}
```
