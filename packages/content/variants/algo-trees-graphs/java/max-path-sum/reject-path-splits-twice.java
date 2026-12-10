class Solution {
    static int best;

    static int gain(Node node) {
        if (node == null) {
            return 0;
        }
        int through = node.value + gain(node.left) + gain(node.right);
        best = Math.max(best, through);
        return Math.max(0, through);
    }

    static int maxPathSum(Node root) {
        best = root.value;
        gain(root);
        return best;
    }
}
