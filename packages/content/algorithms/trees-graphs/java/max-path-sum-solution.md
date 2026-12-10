```java
class Solution {
    static int best;

    // The largest sum of a path that starts at node and goes down, 0 if all are negative
    static int gain(Node node) {
        if (node == null) {
            return 0;
        }
        int left = gain(node.left);
        int right = gain(node.right);
        best = Math.max(best, node.value + left + right);
        return Math.max(0, node.value + Math.max(left, right));
    }

    static int maxPathSum(Node root) {
        best = root.value;
        gain(root);
        return best;
    }
}
```
