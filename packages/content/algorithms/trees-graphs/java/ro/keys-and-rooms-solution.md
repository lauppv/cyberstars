```java
import java.util.ArrayDeque;

class Solutie {
    // vecini.get(u) are camerele ale caror chei sunt in camera u.
    static boolean potDeschideToate(ArrayList<ArrayList<Integer>> vecini) {
        boolean[] deschisa = new boolean[vecini.size()];
        deschisa[0] = true;
        ArrayDeque<Integer> stiva = new ArrayDeque<>();
        stiva.push(0);
        while (!stiva.isEmpty()) {
            int u = stiva.pop();
            for (int v : vecini.get(u)) {
                if (!deschisa[v]) {
                    deschisa[v] = true;
                    stiva.push(v);
                }
            }
        }
        for (boolean camera : deschisa) {
            if (!camera) {
                return false;
            }
        }
        return true;
    }
}
```
