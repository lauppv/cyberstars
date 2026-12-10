```c
#include <stdbool.h>
#include <string.h>

bool difera_o_litera(const char *a, const char *b) {
    int diferente = 0;
    for (int i = 0; a[i] != '\0'; i++) {
        if (a[i] != b[i]) {
            diferente++;
        }
    }
    return diferente == 1;
}

int lungime_scara(void) {
    // lungime[i] e numarul de cuvinte din cea mai scurta scara pana la cuvinte[i], 0 daca nu e atins inca
    int lungime[MAX_N] = {0};
    int coada[MAX_N];
    int primul = 0;
    int ultimul = 0;
    for (int i = 0; i < n; i++) {
        if (difera_o_litera(inceput, cuvinte[i])) {
            lungime[i] = 2;
            coada[ultimul++] = i;
        }
    }
    while (primul < ultimul) {
        int u = coada[primul++];
        if (strcmp(cuvinte[u], sfarsit) == 0) {
            return lungime[u];
        }
        for (int i = 0; i < n; i++) {
            if (lungime[i] == 0 && difera_o_litera(cuvinte[u], cuvinte[i])) {
                lungime[i] = lungime[u] + 1;
                coada[ultimul++] = i;
            }
        }
    }
    return -1;
}
```
