class Solution {
    // adj.get(u) lists the people u trusts.
    static int findJudge(ArrayList<ArrayList<Integer>> adj) {
        for (int v = 0; v < adj.size(); v++) {
            if (adj.get(v).isEmpty()) {
                return v;
            }
        }
        return -1;
    }
}
