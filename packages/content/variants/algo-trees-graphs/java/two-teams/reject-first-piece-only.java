import java.util.ArrayDeque;
import java.util.Arrays;

class Solution {
    // adj.get(u) lists the neighbours of vertex u.
    static boolean canSplit(ArrayList<ArrayList<Integer>> adj) {
        int[] team = new int[adj.size()];
        Arrays.fill(team, -1);
        team[0] = 0;
        ArrayDeque<Integer> queue = new ArrayDeque<>();
        queue.add(0);
        while (!queue.isEmpty()) {
            int u = queue.remove();
            for (int v : adj.get(u)) {
                if (team[v] == -1) {
                    team[v] = 1 - team[u];
                    queue.add(v);
                } else if (team[v] == team[u]) {
                    return false;
                }
            }
        }
        return true;
    }
}
