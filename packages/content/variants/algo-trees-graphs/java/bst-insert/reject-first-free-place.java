class Solution {
    static Node insert(Node root, int value) {
        if (root == null) {
            return new Node(value);
        }
        Queue<Node> queue = new ArrayDeque<>();
        queue.add(root);
        while (!queue.isEmpty()) {
            Node node = queue.remove();
            if (node.left == null) {
                node.left = new Node(value);
                return root;
            }
            if (node.right == null) {
                node.right = new Node(value);
                return root;
            }
            queue.add(node.left);
            queue.add(node.right);
        }
        return root;
    }
}
