class Solution {
    static Node insert(Node root, int value) {
        Node fresh = new Node(value);
        if (root == null) {
            return fresh;
        }
        Node node = root;
        while (true) {
            if (value < node.value) {
                if (node.left == null) {
                    node.left = fresh;
                    return root;
                }
                node = node.left;
            } else {
                if (node.right == null) {
                    node.right = fresh;
                    return root;
                }
                node = node.right;
            }
        }
    }
}
