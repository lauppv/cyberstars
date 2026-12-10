```java
class Solution {
    static Node fromTraversals(int[] preorder, int[] inorder) {
        int n = preorder.length;
        if (n == 0) {
            return null;
        }
        Node node = new Node(preorder[0]);
        // The values before the root in the inorder make up the left subtree
        int k = 0;
        while (inorder[k] != preorder[0]) {
            k++;
        }
        node.left = fromTraversals(Arrays.copyOfRange(preorder, 1, k + 1), Arrays.copyOfRange(inorder, 0, k));
        node.right = fromTraversals(Arrays.copyOfRange(preorder, k + 1, n), Arrays.copyOfRange(inorder, k + 1, n));
        return node;
    }
}
```
