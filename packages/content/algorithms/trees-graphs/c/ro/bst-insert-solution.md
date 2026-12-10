```c
struct Nod *insereaza(struct Nod *radacina, int valoare) {
    if (radacina == NULL) {
        return nod_nou(valoare);
    }
    if (valoare < radacina->valoare) {
        radacina->stanga = insereaza(radacina->stanga, valoare);
    } else {
        radacina->dreapta = insereaza(radacina->dreapta, valoare);
    }
    return radacina;
}
```
