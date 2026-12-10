import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        int[] a = new int[2 * n + 1];
        int front = n, back = n;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            String[] p = in.nextLine().trim().split(" ");
            if (p[0].equals("addFirst")) a[--front] = Integer.parseInt(p[1]);
            else if (p[0].equals("addLast")) a[back++] = Integer.parseInt(p[1]);
            else if (p[0].equals("removeFirst")) out.append(front == back ? "Empty" : String.valueOf(a[front++])).append("\n");
            else if (p[0].equals("removeLast")) out.append(front == back ? "Empty" : String.valueOf(a[--back])).append("\n");
            else if (front == back) out.append("Empty\n");
            else {
                StringJoiner j = new StringJoiner(" ");
                for (int k = front; k < back; k++) j.add(String.valueOf(a[k]));
                out.append(j).append("\n");
            }
        }
        System.out.print(out);
    }
}
