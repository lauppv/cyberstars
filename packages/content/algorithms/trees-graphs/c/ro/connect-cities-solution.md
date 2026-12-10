```c
#include <stdbool.h>

int leaga_orasele(void) {
    int cel_mai_bun[MAX_N];
    bool legat[MAX_N] = {false};
    for (int v = 0; v < n; v++) {
        cel_mai_bun[v] = -1;
    }
    cel_mai_bun[0] = 0;
    int total = 0;
    for (int pas = 0; pas < n; pas++) {
        int u = -1;
        for (int v = 0; v < n; v++) {
            if (!legat[v] && cel_mai_bun[v] != -1 && (u == -1 || cel_mai_bun[v] < cel_mai_bun[u])) {
                u = v;
            }
        }
        if (u == -1) {
            return -1;
        }
        legat[u] = true;
        total += cel_mai_bun[u];
        for (int i = 0; i < numar[u]; i++) {
            int v = vecini[u][i];
            if (!legat[v] && (cel_mai_bun[v] == -1 || costuri[u][i] < cel_mai_bun[v])) {
                cel_mai_bun[v] = costuri[u][i];
            }
        }
    }
    return total;
}
```
