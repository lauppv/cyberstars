```c
int gaseste(int grup[], int v) {
    while (grup[v] != v) {
        v = grup[v];
    }
    return v;
}

int cablul_in_plus(void) {
    // grup[v] duce spre turnul care tine locul grupului lui v
    int grup[MAX_N];
    for (int v = 0; v < n; v++) {
        grup[v] = v;
    }
    for (int i = 0; i < m; i++) {
        int a = gaseste(grup, cabluri[i][0]);
        int b = gaseste(grup, cabluri[i][1]);
        // capetele sunt deja legate, deci cablul acesta inchide cercul
        if (a == b) {
            return i;
        }
        grup[a] = b;
    }
    return -1;
}
```
