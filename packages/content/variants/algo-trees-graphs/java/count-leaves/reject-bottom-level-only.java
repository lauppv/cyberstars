class Solution {
    static int countLeaves(Node root) {
        Queue<Node> level = new ArrayDeque<>();
        if (root != null) {
            level.add(root);
        }
        int count = 0;
        while (!level.isEmpty()) {
            count = level.size();
            for (int k = level.size(); k > 0; k--) {
                Node n = level.remove();
                if (n.left != null) level.add(n.left);
                if (n.right != null) level.add(n.right);
            }
        }
        return count;
    }
}
