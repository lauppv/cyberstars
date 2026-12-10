import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        LinkedHashMap<String, long[]> cart = new LinkedHashMap<>();
        for (int i = 0; i < n; i++) {
            String cmd = in.next();
            if (cmd.equals("add")) {
                String name = in.next();
                long price = in.nextLong();
                long qty = in.nextLong();
                if (cart.containsKey(name)) cart.get(name)[1] += qty;
                else cart.put(name, new long[] {price, qty});
            } else if (cmd.equals("remove")) {
                String name = in.next();
                long qty = in.nextLong();
                if (!cart.containsKey(name)) {
                    System.out.println("Not in cart");
                } else {
                    cart.get(name)[1] -= qty;
                    if (cart.get(name)[1] <= 0) cart.remove(name);
                }
            } else if (cmd.equals("total")) {
                long t = 0;
                for (long[] v : cart.values()) t += v[0] * v[1];
                System.out.println("Total: " + t);
            } else {
                if (cart.isEmpty()) System.out.println("Empty cart");
                for (Map.Entry<String, long[]> e : cart.entrySet()) {
                    long[] v = e.getValue();
                    System.out.println(e.getKey() + " x " + v[1] + " = " + v[0] * v[1]);
                }
            }
        }
    }
}
