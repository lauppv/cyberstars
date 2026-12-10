```c
// Cate noduri are cel mai lung drum in jos din nod; tine in maxim cele mai multe muchii vazute
int cel_mai_lung_in_jos(struct Nod *nod, int *maxim) {
    if (nod == NULL) {
        return 0;
    }
    int stanga = cel_mai_lung_in_jos(nod->stanga, maxim);
    int dreapta = cel_mai_lung_in_jos(nod->dreapta, maxim);
    if (stanga + dreapta > *maxim) {
        *maxim = stanga + dreapta;
    }
    if (stanga > dreapta) {
        return 1 + stanga;
    }
    return 1 + dreapta;
}

int diametru(struct Nod *radacina) {
    int maxim = 0;
    cel_mai_lung_in_jos(radacina, &maxim);
    return maxim;
}
```
