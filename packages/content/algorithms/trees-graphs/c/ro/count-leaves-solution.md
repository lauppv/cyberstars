```c
int numara_frunze(struct Nod *radacina) {
    if (radacina == NULL) {
        return 0;
    }
    if (radacina->stanga == NULL && radacina->dreapta == NULL) {
        return 1;
    }
    return numara_frunze(radacina->stanga) + numara_frunze(radacina->dreapta);
}
```
