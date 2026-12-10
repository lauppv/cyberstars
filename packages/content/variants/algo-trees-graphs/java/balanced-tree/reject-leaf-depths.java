class Solution {
    static int deepestLeaf(Node node) {
        if (node.left == null && node.right == null) {
            return 1;
        }
        int best = 0;
        if (node.left != null) best = Math.max(best, deepestLeaf(node.left));
        if (node.right != null) best = Math.max(best, deepestLeaf(node.right));
        return 1 + best;
    }

    static int nearestLeaf(Node node) {
        if (node.left == null && node.right == null) {
            return 1;
        }
        int best = Integer.MAX_VALUE;
        if (node.left != null) best = Math.min(best, nearestLeaf(node.left));
        if (node.right != null) best = Math.min(best, nearestLeaf(node.right));
        return 1 + best;
    }

    static boolean isBalanced(Node root) {
        return root == null || deepestLeaf(root) - nearestLeaf(root) <= 1;
    }
}
