```c
bool pot_deschide_toate(void) {
    bool deschisa[MAX_N] = {false};
    int stiva[MAX_N];
    int varf = 0;
    deschisa[0] = true;
    stiva[varf++] = 0;
    while (varf > 0) {
        int u = stiva[--varf];
        for (int i = 0; i < numar[u]; i++) {
            int v = vecini[u][i];
            if (!deschisa[v]) {
                deschisa[v] = true;
                stiva[varf++] = v;
            }
        }
    }
    for (int v = 0; v < n; v++) {
        if (!deschisa[v]) {
            return false;
        }
    }
    return true;
}
```
