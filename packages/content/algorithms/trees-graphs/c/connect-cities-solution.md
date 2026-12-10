```c
#include <stdbool.h>

int connect_cities(void) {
    int best[MAX_N];
    bool linked[MAX_N] = {false};
    for (int v = 0; v < n; v++) {
        best[v] = -1;
    }
    best[0] = 0;
    int total = 0;
    for (int step = 0; step < n; step++) {
        int u = -1;
        for (int v = 0; v < n; v++) {
            if (!linked[v] && best[v] != -1 && (u == -1 || best[v] < best[u])) {
                u = v;
            }
        }
        if (u == -1) {
            return -1;
        }
        linked[u] = true;
        total += best[u];
        for (int i = 0; i < count[u]; i++) {
            int v = adj[u][i];
            if (!linked[v] && (best[v] == -1 || weight[u][i] < best[v])) {
                best[v] = weight[u][i];
            }
        }
    }
    return total;
}
```
