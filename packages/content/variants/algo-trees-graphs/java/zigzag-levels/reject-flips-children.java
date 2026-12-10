class Solution {
    static void printZigzag(Node root) {
        if (root == null) {
            return;
        }
        Queue<Node> queue = new ArrayDeque<>();
        queue.add(root);
        boolean leftToRight = true;
        while (!queue.isEmpty()) {
            int levelSize = queue.size();
            StringBuilder line = new StringBuilder();
            for (int i = 0; i < levelSize; i++) {
                Node node = queue.remove();
                if (i > 0) {
                    line.append(" ");
                }
                line.append(node.value);
                Node first = leftToRight ? node.right : node.left;
                Node second = leftToRight ? node.left : node.right;
                if (first != null) {
                    queue.add(first);
                }
                if (second != null) {
                    queue.add(second);
                }
            }
            System.out.println(line);
            leftToRight = !leftToRight;
        }
    }
}
