```java
import java.util.*; import java.io.*; {{code: fromTraversals}}

class Node {
    int value;
    Node left;
    Node right;

    Node(int value) {
        this.value = value;
    }
}

public class Main {
    // Writes a tree back as one line, level by level, like the input.
    static String treeToLine(Node root) {
        if (root == null) {
            return "null";
        }
        StringBuilder line = new StringBuilder(String.valueOf(root.value));
        // Where the last value ends: the nulls after it are left out.
        int kept = line.length();
        Queue<Node> queue = new ArrayDeque<>();
        queue.add(root);
        while (!queue.isEmpty()) {
            Node node = queue.remove();
            for (Node child : new Node[] {node.left, node.right}) {
                if (child == null) {
                    line.append(" null");
                } else {
                    line.append(" ").append(child.value);
                    kept = line.length();
                    queue.add(child);
                }
            }
        }
        return line.substring(0, kept);
    }

    // Reads n numbers from one line
    static int[] readValues(BufferedReader reader, int n) throws IOException {
        String[] tokens = reader.readLine().trim().split("\\s+");
        int[] values = new int[n];
        for (int i = 0; i < n; i++) {
            values[i] = Integer.parseInt(tokens[i]);
        }
        return values;
    }

    public static void main(String[] args) throws Exception {
        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(reader.readLine().trim());
        int[] preorder = readValues(reader, n);
        int[] inorder = readValues(reader, n);
        System.out.println(treeToLine(new Solution().fromTraversals(preorder, inorder)));
    }
}
```
