```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Nod {
    int valoare;
    struct Nod *stanga;
    struct Nod *dreapta;
};

struct Nod *nod_nou(int valoare) {
    struct Nod *nod = malloc(sizeof(struct Nod));
    nod->valoare = valoare;
    nod->stanga = NULL;
    nod->dreapta = NULL;
    return nod;
}

void elibereaza_arbore(struct Nod *nod) {
    if (nod == NULL) {
        return;
    }
    elibereaza_arbore(nod->stanga);
    elibereaza_arbore(nod->dreapta);
    free(nod);
}

// Afiseaza un arbore pe o linie, nivel cu nivel, ca la intrare.
void afiseaza_arbore(struct Nod *radacina) {
    static struct Nod *coada[1024];
    static char text[16384];
    if (radacina == NULL) {
        printf("null\n");
        return;
    }
    int inceput = 0;
    int sfarsit = 0;
    int folosit = sprintf(text, "%d", radacina->valoare);
    // Unde se termina ultima valoare: null-urile de dupa ea se lasa deoparte.
    int pastrat = folosit;
    coada[sfarsit++] = radacina;
    while (inceput < sfarsit) {
        struct Nod *nod = coada[inceput++];
        struct Nod *copii[2] = {nod->stanga, nod->dreapta};
        for (int i = 0; i < 2; i++) {
            if (copii[i] == NULL) {
                folosit += sprintf(text + folosit, " null");
            } else {
                folosit += sprintf(text + folosit, " %d", copii[i]->valoare);
                pastrat = folosit;
                coada[sfarsit++] = copii[i];
            }
        }
    }
    text[pastrat] = '\0';
    printf("%s\n", text);
}

#line 1 "main.c"
{{code: din_parcurgeri}}

int main(void) {
    int n;
    int preordine[500];
    int inordine[500];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &preordine[i]);
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &inordine[i]);
    }
    struct Nod *radacina = din_parcurgeri(preordine, inordine, n);
    afiseaza_arbore(radacina);
    elibereaza_arbore(radacina);
    return 0;
}
```
