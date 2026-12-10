```java
class Solution {
    // True when tree a is the mirror image of tree b
    static boolean mirrors(Node a, Node b) {
        if (a == null && b == null) {
            return true;
        }
        if (a == null || b == null) {
            return false;
        }
        return a.value == b.value && mirrors(a.left, b.right) && mirrors(a.right, b.left);
    }

    static boolean isSymmetric(Node root) {
        return root == null || mirrors(root.left, root.right);
    }
}
```
