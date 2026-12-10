class Solution {
    static Node sortedToBst(int[] values) {
        Node root = new Node(0);
        // Each node waits in the queue with the range of values it stands for
        Queue<Node> nodes = new ArrayDeque<>();
        Queue<int[]> ranges = new ArrayDeque<>();
        nodes.add(root);
        ranges.add(new int[] {0, values.length - 1});
        while (!nodes.isEmpty()) {
            Node node = nodes.remove();
            int[] range = ranges.remove();
            int lo = range[0];
            int hi = range[1];
            int mid = (lo + hi) / 2;
            node.value = values[mid];
            if (lo < mid) {
                node.left = new Node(0);
                nodes.add(node.left);
                ranges.add(new int[] {lo, mid - 1});
            }
            if (mid < hi) {
                node.right = new Node(0);
                nodes.add(node.right);
                ranges.add(new int[] {mid + 1, hi});
            }
        }
        return root;
    }
}
