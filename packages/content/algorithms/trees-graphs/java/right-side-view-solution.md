```java
class Solution {
    static ArrayList<Integer> rightSideView(Node root) {
        ArrayList<Integer> view = new ArrayList<>();
        ArrayDeque<Node> queue = new ArrayDeque<>();
        if (root != null) {
            queue.add(root);
        }
        while (!queue.isEmpty()) {
            // The last node in the queue is the rightmost on its level
            view.add(queue.peekLast().value);
            int levelSize = queue.size();
            for (int i = 0; i < levelSize; i++) {
                Node node = queue.remove();
                if (node.left != null) {
                    queue.add(node.left);
                }
                if (node.right != null) {
                    queue.add(node.right);
                }
            }
        }
        return view;
    }
}
```
