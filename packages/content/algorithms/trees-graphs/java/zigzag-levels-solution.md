```java
class Solution {
    static void printZigzag(Node root) {
        if (root == null) {
            return;
        }
        Queue<Node> queue = new ArrayDeque<>();
        queue.add(root);
        boolean leftToRight = true;
        while (!queue.isEmpty()) {
            int levelSize = queue.size();
            int[] values = new int[levelSize];
            for (int i = 0; i < levelSize; i++) {
                Node node = queue.remove();
                values[leftToRight ? i : levelSize - 1 - i] = node.value;
                if (node.left != null) {
                    queue.add(node.left);
                }
                if (node.right != null) {
                    queue.add(node.right);
                }
            }
            StringBuilder line = new StringBuilder();
            for (int i = 0; i < levelSize; i++) {
                if (i > 0) {
                    line.append(" ");
                }
                line.append(values[i]);
            }
            System.out.println(line);
            leftToRight = !leftToRight;
        }
    }
}
```
