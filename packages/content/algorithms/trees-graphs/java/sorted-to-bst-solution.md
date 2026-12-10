```java
class Solution {
    // Builds the tree of values[lo..hi]
    static Node build(int[] values, int lo, int hi) {
        if (lo > hi) {
            return null;
        }
        int mid = (lo + hi) / 2;
        Node node = new Node(values[mid]);
        node.left = build(values, lo, mid - 1);
        node.right = build(values, mid + 1, hi);
        return node;
    }

    static Node sortedToBst(int[] values) {
        return build(values, 0, values.length - 1);
    }
}
```
