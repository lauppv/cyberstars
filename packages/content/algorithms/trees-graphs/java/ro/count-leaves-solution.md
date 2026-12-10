```java
class Solutie {
    static int numaraFrunze(Nod radacina) {
        if (radacina == null) {
            return 0;
        }
        if (radacina.stanga == null && radacina.dreapta == null) {
            return 1;
        }
        return numaraFrunze(radacina.stanga) + numaraFrunze(radacina.dreapta);
    }
}
```
