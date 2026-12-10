```c
int adancime_minima(struct Nod *radacina) {
    if (radacina == NULL) {
        return 0;
    }
    if (radacina->stanga == NULL) {
        return 1 + adancime_minima(radacina->dreapta);
    }
    if (radacina->dreapta == NULL) {
        return 1 + adancime_minima(radacina->stanga);
    }
    int stanga = adancime_minima(radacina->stanga);
    int dreapta = adancime_minima(radacina->dreapta);
    if (stanga < dreapta) {
        return 1 + stanga;
    }
    return 1 + dreapta;
}
```
