```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nod {
    int data;
    struct Nod *urmator;
} Nod;

void afiseaza_lista(Nod *cap) {
    for (Nod *curent = cap; curent != NULL; curent = curent->urmator) {
        printf("%d", curent->data);
        if (curent->urmator != NULL) {
            printf(" ");
        }
    }
    printf("\n");
}

int main(void) {
    int n;
    scanf("%d", &n);

    // Construim lista in ordinea citirii: coada ne lasa sa adaugam la final fara sa parcurgem lista.
    Nod *cap = NULL;
    Nod *coada = NULL;
    for (int i = 0; i < n; i++) {
        Nod *nod = malloc(sizeof(Nod));
        scanf("%d", &nod->data);
        nod->urmator = NULL;
        if (cap == NULL) {
            cap = nod;
        } else {
            coada->urmator = nod;
        }
        coada = nod;
    }
    afiseaza_lista(cap);

    // Inversam legaturile: urmator al fiecarui nod arata acum spre nodul dinaintea lui.
    Nod *anterior = NULL;
    Nod *curent = cap;
    while (curent != NULL) {
        Nod *urmatorul = curent->urmator;
        curent->urmator = anterior;
        anterior = curent;
        curent = urmatorul;
    }
    cap = anterior;
    afiseaza_lista(cap);

    // Eliberam fiecare nod.
    while (cap != NULL) {
        Nod *urmatorul = cap->urmator;
        free(cap);
        cap = urmatorul;
    }
    return 0;
}
```
