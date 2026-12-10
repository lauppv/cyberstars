```c
#include <stdbool.h>

int cel_mai_ieftin_zbor(int s, int t, int k) {
    int cost[MAX_N];
    int cost_nou[MAX_N];
    for (int v = 0; v < n; v++) {
        cost[v] = -1;
    }
    cost[s] = 0;
    for (int zbor = 0; zbor <= k; zbor++) {
        bool schimbat = false;
        for (int v = 0; v < n; v++) {
            cost_nou[v] = cost[v];
        }
        for (int u = 0; u < n; u++) {
            if (cost[u] == -1) {
                continue;
            }
            for (int i = 0; i < numar[u]; i++) {
                int v = vecini[u][i];
                int pret = preturi[u][i];
                if (cost_nou[v] == -1 || cost[u] + pret < cost_nou[v]) {
                    cost_nou[v] = cost[u] + pret;
                    schimbat = true;
                }
            }
        }
        if (!schimbat) {
            break;
        }
        for (int v = 0; v < n; v++) {
            cost[v] = cost_nou[v];
        }
    }
    return cost[t];
}
```
