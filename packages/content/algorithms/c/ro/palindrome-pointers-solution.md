```c
#include <stdio.h>
#include <string.h>

int main(void) {
    static char cuvant[100001];
    scanf("%100000s", cuvant);

    // stanga arata spre primul caracter, dreapta spre ultimul.
    char *stanga = cuvant;
    char *dreapta = cuvant + strlen(cuvant) - 1;

    // Mutam ambii pointeri spre mijloc si comparam caracterele lor.
    while (stanga < dreapta) {
        if (*stanga != *dreapta) {
            printf("false\n");
            return 0;
        }
        stanga++;
        dreapta--;
    }

    printf("true\n");
    return 0;
}
```
