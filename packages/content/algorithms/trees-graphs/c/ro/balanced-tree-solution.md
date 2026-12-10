```c
// Adancimea subarborelui, sau -1 cand un nod din el nu e echilibrat
int adancime_verificata(struct Nod *nod) {
    if (nod == NULL) {
        return 0;
    }
    int stanga = adancime_verificata(nod->stanga);
    int dreapta = adancime_verificata(nod->dreapta);
    if (stanga == -1 || dreapta == -1 || abs(stanga - dreapta) > 1) {
        return -1;
    }
    if (stanga > dreapta) {
        return 1 + stanga;
    }
    return 1 + dreapta;
}

bool este_echilibrat(struct Nod *radacina) {
    return adancime_verificata(radacina) != -1;
}
```
