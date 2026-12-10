class Solution {
    // cables[i] is the cable on line i, an array {u, v}.
    static int extraCable(int[][] cables) {
        int n = cables.length;
        ArrayList<ArrayList<Integer>> adj = new ArrayList<>();
        for (int v = 0; v < n; v++) {
            adj.add(new ArrayList<>());
        }
        for (int[] cable : cables) {
            adj.get(cable[0]).add(cable[1]);
            adj.get(cable[1]).add(cable[0]);
        }
        int[] degree = new int[n];
        boolean[] removed = new boolean[n];
        ArrayDeque<Integer> leaves = new ArrayDeque<>();
        for (int v = 0; v < n; v++) {
            degree[v] = adj.get(v).size();
            if (degree[v] == 1) {
                leaves.push(v);
            }
        }
        while (!leaves.isEmpty()) {
            int u = leaves.pop();
            removed[u] = true;
            for (int v : adj.get(u)) {
                if (!removed[v]) {
                    degree[v]--;
                    if (degree[v] == 1) {
                        leaves.push(v);
                    }
                }
            }
        }
        // what is left is the circle
        for (int i = cables.length - 1; i >= 0; i--) {
            if (!removed[cables[i][0]] && !removed[cables[i][1]]) {
                return i;
            }
        }
        return -1;
    }
}
