struct Node *from_traversals(int preorder[], int inorder[], int n) {
    if (n == 0) {
        return NULL;
    }
    int root = preorder[0];
    struct Node *node = new_node(root);
    int *smaller = malloc(n * sizeof(int));
    int *larger = malloc(n * sizeof(int));
    int a = 0;
    int b = 0;
    for (int i = 1; i < n; i++) {
        if (preorder[i] < root) {
            smaller[a++] = preorder[i];
        } else {
            larger[b++] = preorder[i];
        }
    }
    node->left = from_traversals(smaller, inorder, a);
    node->right = from_traversals(larger, inorder, b);
    free(smaller);
    free(larger);
    return node;
}
