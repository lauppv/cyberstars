class Solution {
    static boolean isSymmetric(Node root) {
        if (root == null) {
            return true;
        }
        Queue<Node[]> pairs = new ArrayDeque<>();
        pairs.add(new Node[] {root.left, root.right});
        while (!pairs.isEmpty()) {
            Node[] pair = pairs.remove();
            Node a = pair[0];
            Node b = pair[1];
            if (a == null && b == null) {
                continue;
            }
            if (a == null || b == null || a.value != b.value) {
                return false;
            }
            pairs.add(new Node[] {a.left, b.right});
            pairs.add(new Node[] {a.right, b.left});
        }
        return true;
    }
}
