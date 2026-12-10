class Solution {
    static int depth(Node node) {
        if (node == null) {
            return 0;
        }
        return 1 + Math.max(depth(node.left), depth(node.right));
    }

    static int diameter(Node root) {
        return depth(root.left) + depth(root.right);
    }
}
