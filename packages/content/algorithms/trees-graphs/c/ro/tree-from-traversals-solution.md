```c
struct Nod *din_parcurgeri(int preordine[], int inordine[], int n) {
    if (n == 0) {
        return NULL;
    }
    struct Nod *nod = nod_nou(preordine[0]);
    // Valorile dinaintea radacinii in inordine formeaza subarborele stang
    int k = 0;
    while (inordine[k] != preordine[0]) {
        k++;
    }
    nod->stanga = din_parcurgeri(preordine + 1, inordine, k);
    nod->dreapta = din_parcurgeri(preordine + k + 1, inordine + k + 1, n - k - 1);
    return nod;
}
```
