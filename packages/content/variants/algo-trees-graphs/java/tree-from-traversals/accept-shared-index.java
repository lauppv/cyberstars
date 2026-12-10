class Solution {
    static int[] pre;
    static HashMap<Integer, Integer> position = new HashMap<>();
    static int nextIndex = 0;

    // Builds the subtree of inorder[lo..hi], taking roots from the preorder in turn
    static Node build(int lo, int hi) {
        if (lo > hi) {
            return null;
        }
        Node node = new Node(pre[nextIndex++]);
        int k = position.get(node.value);
        node.left = build(lo, k - 1);
        node.right = build(k + 1, hi);
        return node;
    }

    static Node fromTraversals(int[] preorder, int[] inorder) {
        pre = preorder;
        for (int i = 0; i < inorder.length; i++) {
            position.put(inorder[i], i);
        }
        return build(0, inorder.length - 1);
    }
}
