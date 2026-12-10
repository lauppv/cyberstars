class Solution {
    static int commonAncestor(Node root, int p, int q) {
        // Every value's parent, found level by level
        HashMap<Integer, Integer> parent = new HashMap<>();
        parent.put(root.value, null);
        Queue<Node> queue = new ArrayDeque<>();
        queue.add(root);
        while (!queue.isEmpty()) {
            Node node = queue.remove();
            for (Node child : new Node[] {node.left, node.right}) {
                if (child != null) {
                    parent.put(child.value, node.value);
                    queue.add(child);
                }
            }
        }
        HashSet<Integer> aboveP = new HashSet<>();
        for (Integer v = p; v != null; v = parent.get(v)) {
            aboveP.add(v);
        }
        Integer v = q;
        while (!aboveP.contains(v)) {
            v = parent.get(v);
        }
        return v;
    }
}
