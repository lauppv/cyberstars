```c
// Intoarce raspunsul daca ambele valori sunt sub nod, altfel pe cea gasita acolo
struct Nod *cauta(struct Nod *nod, int p, int q) {
    if (nod == NULL || nod->valoare == p || nod->valoare == q) {
        return nod;
    }
    struct Nod *stanga = cauta(nod->stanga, p, q);
    struct Nod *dreapta = cauta(nod->dreapta, p, q);
    if (stanga != NULL && dreapta != NULL) {
        return nod;
    }
    return stanga != NULL ? stanga : dreapta;
}

int stramos_comun(struct Nod *radacina, int p, int q) {
    return cauta(radacina, p, q)->valoare;
}
```
