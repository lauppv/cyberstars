```java
import java.util.ArrayDeque;
import java.util.Arrays;

class Solutie {
    // vecini.get(u) are orasele in care poti zbura din u.
    static int celeMaiPutineZboruri(ArrayList<ArrayList<Integer>> vecini, int s, int t) {
        int[] zboruri = new int[vecini.size()];
        Arrays.fill(zboruri, -1);
        zboruri[s] = 0;
        ArrayDeque<Integer> coada = new ArrayDeque<>();
        coada.add(s);
        while (!coada.isEmpty()) {
            int u = coada.remove();
            for (int v : vecini.get(u)) {
                if (zboruri[v] == -1) {
                    zboruri[v] = zboruri[u] + 1;
                    coada.add(v);
                }
            }
        }
        return zboruri[t];
    }
}
```
