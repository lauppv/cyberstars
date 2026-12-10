```c
#include <stdbool.h>
#include <string.h>

int ordinea_literelor(char ordine[]) {
    bool apare[26] = {false};
    int litere = 0;
    for (int i = 0; i < n; i++) {
        for (int k = 0; cuvinte[i][k] != '\0'; k++) {
            int x = cuvinte[i][k] - 'a';
            if (!apare[x]) {
                apare[x] = true;
                litere++;
            }
        }
    }
    // inainte[x][y] e true cand litera x vine inaintea literei y
    bool inainte[26][26] = {{false}};
    // asteapta[y] numara literele care mai trebuie sa vina inaintea lui y
    int asteapta[26] = {0};
    for (int i = 0; i < n - 1; i++) {
        const char *sus = cuvinte[i];
        const char *jos = cuvinte[i + 1];
        int k = 0;
        while (sus[k] != '\0' && jos[k] != '\0' && sus[k] == jos[k]) {
            k++;
        }
        if (sus[k] == '\0' || jos[k] == '\0') {
            // un cuvant e inceputul celuilalt, deci cel mai scurt trebuie sa fie sus
            if (strlen(sus) > strlen(jos)) {
                return 0;
            }
            continue;
        }
        int x = sus[k] - 'a';
        int y = jos[k] - 'a';
        if (!inainte[x][y]) {
            inainte[x][y] = true;
            asteapta[y]++;
        }
    }
    bool gata[26] = {false};
    int marime = 0;
    while (true) {
        // prima litera libera in ordinea din engleza
        int aleasa = -1;
        for (int x = 0; x < 26; x++) {
            if (apare[x] && !gata[x] && asteapta[x] == 0) {
                aleasa = x;
                break;
            }
        }
        if (aleasa == -1) {
            break;
        }
        gata[aleasa] = true;
        ordine[marime++] = 'a' + aleasa;
        for (int y = 0; y < 26; y++) {
            if (inainte[aleasa][y]) {
                asteapta[y]--;
            }
        }
    }
    if (marime < litere) {
        return 0;
    }
    return marime;
}
```
