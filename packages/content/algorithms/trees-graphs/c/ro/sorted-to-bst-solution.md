```c
// Construieste arborele din valori[jos..sus]
struct Nod *construieste(int valori[], int jos, int sus) {
    if (jos > sus) {
        return NULL;
    }
    int mijloc = (jos + sus) / 2;
    struct Nod *nod = nod_nou(valori[mijloc]);
    nod->stanga = construieste(valori, jos, mijloc - 1);
    nod->dreapta = construieste(valori, mijloc + 1, sus);
    return nod;
}

struct Nod *din_sir_sortat(int valori[], int n) {
    return construieste(valori, 0, n - 1);
}
```
