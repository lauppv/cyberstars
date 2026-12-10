```c
// Adevarat cand arborele a e imaginea in oglinda a arborelui b
bool in_oglinda(struct Nod *a, struct Nod *b) {
    if (a == NULL && b == NULL) {
        return true;
    }
    if (a == NULL || b == NULL) {
        return false;
    }
    return a->valoare == b->valoare && in_oglinda(a->stanga, b->dreapta) && in_oglinda(a->dreapta, b->stanga);
}

bool este_simetric(struct Nod *radacina) {
    return radacina == NULL || in_oglinda(radacina->stanga, radacina->dreapta);
}
```
