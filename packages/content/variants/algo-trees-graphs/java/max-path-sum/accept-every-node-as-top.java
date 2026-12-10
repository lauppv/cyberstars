class Solution {
    static int down(Node node) {
        if (node == null) {
            return 0;
        }
        return Math.max(0, node.value + Math.max(down(node.left), down(node.right)));
    }

    static int maxPathSum(Node root) {
        ArrayDeque<Node> stack = new ArrayDeque<>();
        stack.push(root);
        int best = root.value;
        while (!stack.isEmpty()) {
            Node node = stack.pop();
            best = Math.max(best, node.value + down(node.left) + down(node.right));
            if (node.left != null) stack.push(node.left);
            if (node.right != null) stack.push(node.right);
        }
        return best;
    }
}
