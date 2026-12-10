```java
class Solution {
    // cables[i] is the cable on line i, an array {u, v}.
    static int extraCable(int[][] cables) {
        // group[v] leads to the tower that stands for v's group
        int[] group = new int[cables.length];
        for (int v = 0; v < cables.length; v++) {
            group[v] = v;
        }
        for (int i = 0; i < cables.length; i++) {
            int a = find(group, cables[i][0]);
            int b = find(group, cables[i][1]);
            // both ends already linked, so this cable closes the circle
            if (a == b) {
                return i;
            }
            group[a] = b;
        }
        return -1;
    }

    static int find(int[] group, int v) {
        while (group[v] != v) {
            v = group[v];
        }
        return v;
    }
}
```
