class Solution {
    static int best;

    static int gain(Node node) {
        if (node == null) {
            return 0;
        }
        int left = gain(node.left);
        int right = gain(node.right);
        best = Math.max(best, node.value + left + right);
        return Math.max(0, node.value + Math.max(left, right));
    }

    static int maxPathSum(Node root) {
        best = 0;
        gain(root);
        return best;
    }
}
