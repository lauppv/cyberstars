class Solution {
    static boolean same(Node a, Node b) {
        if (a == null && b == null) {
            return true;
        }
        if (a == null || b == null) {
            return false;
        }
        return a.value == b.value && same(a.left, b.left) && same(a.right, b.right);
    }

    static boolean isSymmetric(Node root) {
        return root == null || same(root.left, root.right);
    }
}
