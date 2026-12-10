class Solution {
    static void visit(Node node, int depth, ArrayList<Integer> view) {
        if (node == null) {
            return;
        }
        // Going right first, the first node met on a level is the one you see
        if (depth == view.size()) {
            view.add(node.value);
        }
        visit(node.right, depth + 1, view);
        visit(node.left, depth + 1, view);
    }

    static ArrayList<Integer> rightSideView(Node root) {
        ArrayList<Integer> view = new ArrayList<>();
        visit(root, 0, view);
        return view;
    }
}
