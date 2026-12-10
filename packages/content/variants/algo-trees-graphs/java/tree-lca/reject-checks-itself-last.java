class Solution {
    static Node find(Node node, int p, int q) {
        if (node == null) {
            return null;
        }
        Node left = find(node.left, p, q);
        Node right = find(node.right, p, q);
        if (left != null && right != null) {
            return node;
        }
        if (left != null) {
            return left;
        }
        if (right != null) {
            return right;
        }
        if (node.value == p || node.value == q) {
            return node;
        }
        return null;
    }

    static int commonAncestor(Node root, int p, int q) {
        return find(root, p, q).value;
    }
}
