```c
bool can_split(void) {
    int team[MAX_N];
    int queue[MAX_N];
    for (int v = 0; v < n; v++) {
        team[v] = -1;
    }
    for (int start = 0; start < n; start++) {
        if (team[start] != -1) {
            continue;
        }
        int head = 0;
        int tail = 0;
        team[start] = 0;
        queue[tail++] = start;
        while (head < tail) {
            int u = queue[head++];
            for (int i = 0; i < count[u]; i++) {
                int v = adj[u][i];
                if (team[v] == -1) {
                    team[v] = 1 - team[u];
                    queue[tail++] = v;
                } else if (team[v] == team[u]) {
                    return false;
                }
            }
        }
    }
    return true;
}
```
