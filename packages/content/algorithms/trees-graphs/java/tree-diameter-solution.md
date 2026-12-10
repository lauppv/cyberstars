```java
class Solution {
    static int best;

    // How many nodes the longest path down from node has
    static int longestDown(Node node) {
        if (node == null) {
            return 0;
        }
        int left = longestDown(node.left);
        int right = longestDown(node.right);
        best = Math.max(best, left + right);
        return 1 + Math.max(left, right);
    }

    static int diameter(Node root) {
        best = 0;
        longestDown(root);
        return best;
    }
}
```
