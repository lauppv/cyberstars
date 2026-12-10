class Solution {
    static ArrayList<Integer> rightSideView(Node root) {
        ArrayList<Integer> view = new ArrayList<>();
        Node node = root;
        while (node != null) {
            view.add(node.value);
            node = node.right != null ? node.right : node.left;
        }
        return view;
    }
}
