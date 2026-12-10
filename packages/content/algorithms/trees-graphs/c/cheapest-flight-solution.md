```c
#include <stdbool.h>

int cheapest_flight(int s, int t, int k) {
    int cost[MAX_N];
    int new_cost[MAX_N];
    for (int v = 0; v < n; v++) {
        cost[v] = -1;
    }
    cost[s] = 0;
    for (int flight = 0; flight <= k; flight++) {
        bool changed = false;
        for (int v = 0; v < n; v++) {
            new_cost[v] = cost[v];
        }
        for (int u = 0; u < n; u++) {
            if (cost[u] == -1) {
                continue;
            }
            for (int i = 0; i < count[u]; i++) {
                int v = adj[u][i];
                int p = price[u][i];
                if (new_cost[v] == -1 || cost[u] + p < new_cost[v]) {
                    new_cost[v] = cost[u] + p;
                    changed = true;
                }
            }
        }
        if (!changed) {
            break;
        }
        for (int v = 0; v < n; v++) {
            cost[v] = new_cost[v];
        }
    }
    return cost[t];
}
```
