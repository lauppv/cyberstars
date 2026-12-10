class Solution {
    static int countLeaves(Node root) {
        ArrayDeque<Node> stack = new ArrayDeque<>();
        if (root != null) {
            stack.push(root);
        }
        int leaves = 0;
        while (!stack.isEmpty()) {
            Node node = stack.pop();
            if (node.left == null && node.right == null) {
                leaves++;
            }
            if (node.left != null) stack.push(node.left);
            if (node.right != null) stack.push(node.right);
        }
        return leaves;
    }
}
