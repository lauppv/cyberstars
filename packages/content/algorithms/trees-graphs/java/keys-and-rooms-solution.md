```java
import java.util.ArrayDeque;

class Solution {
    // adj.get(u) lists the rooms whose keys are in room u.
    static boolean canOpenAll(ArrayList<ArrayList<Integer>> adj) {
        boolean[] opened = new boolean[adj.size()];
        opened[0] = true;
        ArrayDeque<Integer> stack = new ArrayDeque<>();
        stack.push(0);
        while (!stack.isEmpty()) {
            int u = stack.pop();
            for (int v : adj.get(u)) {
                if (!opened[v]) {
                    opened[v] = true;
                    stack.push(v);
                }
            }
        }
        for (boolean room : opened) {
            if (!room) {
                return false;
            }
        }
        return true;
    }
}
```
