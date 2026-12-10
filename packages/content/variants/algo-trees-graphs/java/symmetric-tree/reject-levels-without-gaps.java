class Solution {
    static boolean isSymmetric(Node root) {
        List<Node> level = new ArrayList<>();
        if (root != null) {
            level.add(root);
        }
        while (!level.isEmpty()) {
            for (int i = 0, j = level.size() - 1; i < j; i++, j--) {
                if (level.get(i).value != level.get(j).value) {
                    return false;
                }
            }
            List<Node> next = new ArrayList<>();
            for (Node n : level) {
                if (n.left != null) next.add(n.left);
                if (n.right != null) next.add(n.right);
            }
            level = next;
        }
        return true;
    }
}
