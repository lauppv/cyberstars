class Solution {
    static void printZigzag(Node root) {
        Deque<Node> current = new ArrayDeque<>();
        if (root != null) {
            current.push(root);
        }
        boolean leftToRight = true;
        while (!current.isEmpty()) {
            StringBuilder line = new StringBuilder();
            Deque<Node> following = new ArrayDeque<>();
            // Popping a stack turns the order around on every level
            while (!current.isEmpty()) {
                Node node = current.pop();
                if (line.length() > 0) {
                    line.append(" ");
                }
                line.append(node.value);
                Node first = leftToRight ? node.left : node.right;
                Node second = leftToRight ? node.right : node.left;
                if (first != null) {
                    following.push(first);
                }
                if (second != null) {
                    following.push(second);
                }
            }
            System.out.println(line);
            current = following;
            leftToRight = !leftToRight;
        }
    }
}
