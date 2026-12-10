class Solution {
    // adj.get(u) lists the rooms whose keys are in room u.
    static boolean canOpenAll(ArrayList<ArrayList<Integer>> adj) {
        boolean[] hasKey = new boolean[adj.size()];
        hasKey[0] = true;
        for (ArrayList<Integer> keys : adj) {
            for (int v : keys) {
                hasKey[v] = true;
            }
        }
        for (boolean room : hasKey) {
            if (!room) {
                return false;
            }
        }
        return true;
    }
}
