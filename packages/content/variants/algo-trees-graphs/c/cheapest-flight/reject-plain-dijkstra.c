#include <stdbool.h>

int cheapest_flight(int s, int t, int k) {
    int cost[MAX_N];
    bool done[MAX_N] = {false};
    for (int v = 0; v < n; v++) {
        cost[v] = -1;
    }
    cost[s] = 0;
    for (int step = 0; step < n; step++) {
        int u = -1;
        for (int v = 0; v < n; v++) {
            if (!done[v] && cost[v] != -1 && (u == -1 || cost[v] < cost[u])) {
                u = v;
            }
        }
        if (u == -1) {
            break;
        }
        done[u] = true;
        for (int i = 0; i < count[u]; i++) {
            int v = adj[u][i];
            if (cost[v] == -1 || cost[u] + price[u][i] < cost[v]) {
                cost[v] = cost[u] + price[u][i];
            }
        }
    }
    return cost[t];
}
