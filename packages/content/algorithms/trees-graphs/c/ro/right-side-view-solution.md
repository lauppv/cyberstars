```c
int vedere_din_dreapta(struct Nod *radacina, int vedere[]) {
    static struct Nod *coada[1024];
    int inceput = 0;
    int sfarsit = 0;
    int marime = 0;
    if (radacina != NULL) {
        coada[sfarsit++] = radacina;
    }
    while (inceput < sfarsit) {
        // Ultimul nod din coada e cel mai din dreapta de pe nivelul lui
        vedere[marime++] = coada[sfarsit - 1]->valoare;
        int sfarsit_nivel = sfarsit;
        while (inceput < sfarsit_nivel) {
            struct Nod *nod = coada[inceput++];
            if (nod->stanga != NULL) {
                coada[sfarsit++] = nod->stanga;
            }
            if (nod->dreapta != NULL) {
                coada[sfarsit++] = nod->dreapta;
            }
        }
    }
    return marime;
}
```
