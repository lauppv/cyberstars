```c
int fewest_flights(int s, int t) {
    int flights[MAX_N];
    int queue[MAX_N];
    int head = 0;
    int tail = 0;
    for (int v = 0; v < n; v++) {
        flights[v] = -1;
    }
    flights[s] = 0;
    queue[tail++] = s;
    while (head < tail) {
        int u = queue[head++];
        for (int i = 0; i < count[u]; i++) {
            int v = adj[u][i];
            if (flights[v] == -1) {
                flights[v] = flights[u] + 1;
                queue[tail++] = v;
            }
        }
    }
    return flights[t];
}
```
