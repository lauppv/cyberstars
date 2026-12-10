```c
void afiseaza_zigzag(struct Nod *radacina) {
    static struct Nod *coada[1024];
    if (radacina == NULL) {
        return;
    }
    int inceput = 0;
    int sfarsit = 0;
    int spre_dreapta = 1;
    coada[sfarsit++] = radacina;
    while (inceput < sfarsit) {
        int inceput_nivel = inceput;
        int sfarsit_nivel = sfarsit;
        // Afiseaza nivelul din coada, in sensul potrivit
        for (int i = 0; i < sfarsit_nivel - inceput_nivel; i++) {
            int unde = spre_dreapta ? inceput_nivel + i : sfarsit_nivel - 1 - i;
            printf("%d%s", coada[unde]->valoare, i < sfarsit_nivel - inceput_nivel - 1 ? " " : "\n");
        }
        while (inceput < sfarsit_nivel) {
            struct Nod *nod = coada[inceput++];
            if (nod->stanga != NULL) {
                coada[sfarsit++] = nod->stanga;
            }
            if (nod->dreapta != NULL) {
                coada[sfarsit++] = nod->dreapta;
            }
        }
        spre_dreapta = !spre_dreapta;
    }
}
```
