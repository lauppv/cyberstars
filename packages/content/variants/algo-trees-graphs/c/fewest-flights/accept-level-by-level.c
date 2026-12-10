#include <stdbool.h>

int fewest_flights(int s, int t) {
    bool seen[MAX_N] = {false};
    int level[MAX_N];
    int next_level[MAX_N];
    int size = 0;
    seen[s] = true;
    level[size++] = s;
    int flights = 0;
    while (size > 0) {
        int next_size = 0;
        for (int j = 0; j < size; j++) {
            int u = level[j];
            if (u == t) {
                return flights;
            }
            for (int i = 0; i < count[u]; i++) {
                int v = adj[u][i];
                if (!seen[v]) {
                    seen[v] = true;
                    next_level[next_size++] = v;
                }
            }
        }
        for (int j = 0; j < next_size; j++) {
            level[j] = next_level[j];
        }
        size = next_size;
        flights++;
    }
    return -1;
}
