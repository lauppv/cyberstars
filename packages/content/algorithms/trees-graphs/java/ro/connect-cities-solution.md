```java
import java.util.PriorityQueue;

class Solutie {
    // vecini.get(u) are perechi {v, cost}: un drum intre u si v care costa cost.
    static int leagaOrasele(ArrayList<ArrayList<int[]>> vecini) {
        boolean[] legat = new boolean[vecini.size()];
        int total = 0;
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
        heap.add(new int[] {0, 0});
        while (!heap.isEmpty()) {
            int[] varf = heap.poll();
            int cost = varf[0];
            int u = varf[1];
            if (legat[u]) {
                continue;
            }
            legat[u] = true;
            total += cost;
            for (int[] drum : vecini.get(u)) {
                if (!legat[drum[0]]) {
                    heap.add(new int[] {drum[1], drum[0]});
                }
            }
        }
        for (boolean oras : legat) {
            if (!oras) {
                return -1;
            }
        }
        return total;
    }
}
```
