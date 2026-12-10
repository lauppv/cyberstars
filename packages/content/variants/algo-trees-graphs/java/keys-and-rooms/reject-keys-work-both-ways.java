import java.util.ArrayDeque;

class Solution {
    // adj.get(u) lists the rooms whose keys are in room u.
    static boolean canOpenAll(ArrayList<ArrayList<Integer>> adj) {
        int n = adj.size();
        ArrayList<ArrayList<Integer>> linked = new ArrayList<>();
        for (int u = 0; u < n; u++) {
            linked.add(new ArrayList<>());
        }
        for (int u = 0; u < n; u++) {
            for (int v : adj.get(u)) {
                linked.get(u).add(v);
                linked.get(v).add(u);
            }
        }
        boolean[] opened = new boolean[n];
        opened[0] = true;
        ArrayDeque<Integer> stack = new ArrayDeque<>();
        stack.push(0);
        while (!stack.isEmpty()) {
            int u = stack.pop();
            for (int v : linked.get(u)) {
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
