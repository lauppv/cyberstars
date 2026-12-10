import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        Deque<int[]> stack = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            String[] w = in.nextLine().trim().split(" ");
            if (w[0].equals("push")) {
                int v = Integer.parseInt(w[1]);
                int low = stack.isEmpty() ? v : Math.min(v, stack.peek()[1]);
                stack.push(new int[] {v, low});
            } else if (w[0].equals("pop")) {
                System.out.println(stack.isEmpty() ? "Empty" : String.valueOf(stack.pop()[0]));
            } else {
                System.out.println(stack.isEmpty() ? "Empty" : String.valueOf(stack.peek()[1]));
            }
        }
    }
}
