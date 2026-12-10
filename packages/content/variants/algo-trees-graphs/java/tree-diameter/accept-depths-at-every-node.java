class Solution {
    static int depth(Node node) {
        if (node == null) {
            return 0;
        }
        return 1 + Math.max(depth(node.left), depth(node.right));
    }

    static int diameter(Node root) {
        ArrayDeque<Node> stack = new ArrayDeque<>();
        stack.push(root);
        int best = 0;
        while (!stack.isEmpty()) {
            Node node = stack.pop();
            best = Math.max(best, depth(node.left) + depth(node.right));
            if (node.left != null) stack.push(node.left);
            if (node.right != null) stack.push(node.right);
        }
        return best;
    }
}
