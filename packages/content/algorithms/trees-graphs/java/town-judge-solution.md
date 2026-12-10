```java
class Solution {
    // adj.get(u) lists the people u trusts.
    static int findJudge(ArrayList<ArrayList<Integer>> adj) {
        int n = adj.size();
        int[] trustedBy = new int[n];
        for (int u = 0; u < n; u++) {
            for (int v : adj.get(u)) {
                trustedBy[v]++;
            }
        }
        for (int v = 0; v < n; v++) {
            if (adj.get(v).isEmpty() && trustedBy[v] == n - 1) {
                return v;
            }
        }
        return -1;
    }
}
```
