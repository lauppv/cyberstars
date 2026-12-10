```java
import java.util.ArrayDeque;
import java.util.Arrays;

class Solutie {
    // vecini.get(u) are vecinii nodului u.
    static boolean sePotImparti(ArrayList<ArrayList<Integer>> vecini) {
        int[] echipa = new int[vecini.size()];
        Arrays.fill(echipa, -1);
        for (int start = 0; start < vecini.size(); start++) {
            if (echipa[start] != -1) {
                continue;
            }
            echipa[start] = 0;
            ArrayDeque<Integer> coada = new ArrayDeque<>();
            coada.add(start);
            while (!coada.isEmpty()) {
                int u = coada.remove();
                for (int v : vecini.get(u)) {
                    if (echipa[v] == -1) {
                        echipa[v] = 1 - echipa[u];
                        coada.add(v);
                    } else if (echipa[v] == echipa[u]) {
                        return false;
                    }
                }
            }
        }
        return true;
    }
}
```
