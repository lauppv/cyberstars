```c
// Cea mai mare suma a unui drum care pleaca din nod in jos, 0 daca toate sunt negative; tine cel mai bun drum in maxim
int castig(struct Nod *nod, int *maxim) {
    if (nod == NULL) {
        return 0;
    }
    int stanga = castig(nod->stanga, maxim);
    int dreapta = castig(nod->dreapta, maxim);
    if (nod->valoare + stanga + dreapta > *maxim) {
        *maxim = nod->valoare + stanga + dreapta;
    }
    int in_jos = nod->valoare + (stanga > dreapta ? stanga : dreapta);
    if (in_jos > 0) {
        return in_jos;
    }
    return 0;
}

int suma_maxima_pe_drum(struct Nod *radacina) {
    int maxim = radacina->valoare;
    castig(radacina, &maxim);
    return maxim;
}
```
