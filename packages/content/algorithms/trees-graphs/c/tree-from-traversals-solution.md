```c
struct Node *from_traversals(int preorder[], int inorder[], int n) {
    if (n == 0) {
        return NULL;
    }
    struct Node *node = new_node(preorder[0]);
    // The values before the root in the inorder make up the left subtree
    int k = 0;
    while (inorder[k] != preorder[0]) {
        k++;
    }
    node->left = from_traversals(preorder + 1, inorder, k);
    node->right = from_traversals(preorder + k + 1, inorder + k + 1, n - k - 1);
    return node;
}
```
