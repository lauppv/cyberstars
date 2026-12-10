class Solution {
    static Node insert(Node root, int value) {
        if (root == null) {
            return new Node(value);
        }
        if (value < root.value) {
            insert(root.left, value);
        } else {
            insert(root.right, value);
        }
        return root;
    }
}
