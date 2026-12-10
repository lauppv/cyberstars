import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int c = in.nextInt();
        int n = in.nextInt();
        Map<Integer, Integer> values = new HashMap<>();
        List<Integer> order = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            String cmd = in.next();
            int k = in.nextInt();
            if (cmd.equals("put")) {
                int v = in.nextInt();
                if (values.containsKey(k)) {
                    order.remove(Integer.valueOf(k));
                } else if (values.size() == c) {
                    values.remove(order.remove(0));
                }
                values.put(k, v);
                order.add(k);
            } else if (values.containsKey(k)) {
                order.remove(Integer.valueOf(k));
                order.add(k);
                out.append(values.get(k)).append("\n");
            } else {
                out.append(-1).append("\n");
            }
        }
        System.out.print(out);
    }
}
