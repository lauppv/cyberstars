```java
class Solution {
    // The depth of the subtree, or -1 when some node in it isn't balanced
    static int checkedDepth(Node node) {
        if (node == null) {
            return 0;
        }
        int left = checkedDepth(node.left);
        int right = checkedDepth(node.right);
        if (left == -1 || right == -1 || Math.abs(left - right) > 1) {
            return -1;
        }
        return 1 + Math.max(left, right);
    }

    static boolean isBalanced(Node root) {
        return checkedDepth(root) != -1;
    }
}
```
