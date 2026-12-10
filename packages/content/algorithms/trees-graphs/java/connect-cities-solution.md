```java
import java.util.PriorityQueue;

class Solution {
    // adj.get(u) lists {v, c} pairs: a road between u and v that costs c.
    static int connectCities(ArrayList<ArrayList<int[]>> adj) {
        boolean[] linked = new boolean[adj.size()];
        int total = 0;
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
        heap.add(new int[] {0, 0});
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            int cost = top[0];
            int u = top[1];
            if (linked[u]) {
                continue;
            }
            linked[u] = true;
            total += cost;
            for (int[] road : adj.get(u)) {
                if (!linked[road[0]]) {
                    heap.add(new int[] {road[1], road[0]});
                }
            }
        }
        for (boolean city : linked) {
            if (!city) {
                return -1;
            }
        }
        return total;
    }
}
```
