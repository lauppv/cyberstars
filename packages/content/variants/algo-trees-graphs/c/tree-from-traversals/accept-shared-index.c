static int *pre;
static int position[20001];
static int next_index = 0;

// Builds the subtree of inorder[lo..hi], taking roots from the preorder in turn
struct Node *build(int lo, int hi) {
    if (lo > hi) {
        return NULL;
    }
    struct Node *node = new_node(pre[next_index++]);
    int k = position[node->value + 10000];
    node->left = build(lo, k - 1);
    node->right = build(k + 1, hi);
    return node;
}

struct Node *from_traversals(int preorder[], int inorder[], int n) {
    pre = preorder;
    for (int i = 0; i < n; i++) {
        position[inorder[i] + 10000] = i;
    }
    return build(0, n - 1);
}
