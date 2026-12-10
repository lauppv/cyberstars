class Solution {
    static Node fromTraversals(int[] preorder, int[] inorder) {
        if (preorder.length == 0) {
            return null;
        }
        int root = preorder[0];
        Node node = new Node(root);
        node.left = fromTraversals(Arrays.stream(preorder).filter(v -> v < root).toArray(), inorder);
        node.right = fromTraversals(Arrays.stream(preorder).filter(v -> v > root).toArray(), inorder);
        return node;
    }
}
