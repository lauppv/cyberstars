```java
class Solutie {
    static Nod dinParcurgeri(int[] preordine, int[] inordine) {
        int n = preordine.length;
        if (n == 0) {
            return null;
        }
        Nod nod = new Nod(preordine[0]);
        // Valorile dinaintea radacinii in inordine formeaza subarborele stang
        int k = 0;
        while (inordine[k] != preordine[0]) {
            k++;
        }
        nod.stanga = dinParcurgeri(Arrays.copyOfRange(preordine, 1, k + 1), Arrays.copyOfRange(inordine, 0, k));
        nod.dreapta = dinParcurgeri(Arrays.copyOfRange(preordine, k + 1, n), Arrays.copyOfRange(inordine, k + 1, n));
        return nod;
    }
}
```
