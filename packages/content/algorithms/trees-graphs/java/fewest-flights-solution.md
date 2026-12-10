```java
import java.util.ArrayDeque;
import java.util.Arrays;

class Solution {
    // adj.get(u) lists the cities you can fly to from u.
    static int fewestFlights(ArrayList<ArrayList<Integer>> adj, int s, int t) {
        int[] flights = new int[adj.size()];
        Arrays.fill(flights, -1);
        flights[s] = 0;
        ArrayDeque<Integer> queue = new ArrayDeque<>();
        queue.add(s);
        while (!queue.isEmpty()) {
            int u = queue.remove();
            for (int v : adj.get(u)) {
                if (flights[v] == -1) {
                    flights[v] = flights[u] + 1;
                    queue.add(v);
                }
            }
        }
        return flights[t];
    }
}
```
