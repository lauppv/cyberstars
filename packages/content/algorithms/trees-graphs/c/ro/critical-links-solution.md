```c
// gasit[u] e pasul la care cautarea ajunge prima data in u, -1 pana atunci
int gasit[MAX_N];
// minim[u] e cel mai mic pas la care ajung u si nodurile de sub el printr-o muchie inapoi in sus
int minim[MAX_N];
int pas;

int viziteaza(int u, int parinte, int legaturi[][2], int marime) {
    gasit[u] = pas;
    minim[u] = pas;
    pas++;
    for (int i = 0; i < numar[u]; i++) {
        int v = vecini[u][i];
        if (v == parinte) {
            continue;
        }
        if (gasit[v] == -1) {
            marime = viziteaza(v, u, legaturi, marime);
            if (minim[v] < minim[u]) {
                minim[u] = minim[v];
            }
            // nimic de sub v nu ajunge deasupra lui, deci u v e singura cale
            if (minim[v] > gasit[u]) {
                legaturi[marime][0] = u;
                legaturi[marime][1] = v;
                marime++;
            }
        } else if (gasit[v] < minim[u]) {
            minim[u] = gasit[v];
        }
    }
    return marime;
}

int legaturi_critice(int legaturi[][2]) {
    for (int v = 0; v < n; v++) {
        gasit[v] = -1;
    }
    pas = 0;
    return viziteaza(0, -1, legaturi, 0);
}
```
