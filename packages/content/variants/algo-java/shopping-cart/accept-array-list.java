import java.util.*;

class Product {
    String name;
    long price;
    long qty;

    Product(String name, long price, long qty) {
        this.name = name;
        this.price = price;
        this.qty = qty;
    }
}

class Cart {
    private final List<Product> products = new ArrayList<>();

    private Product find(String name) {
        for (Product p : products) {
            if (p.name.equals(name)) return p;
        }
        return null;
    }

    void addItem(String name, int price, int quantity) {
        Product p = find(name);
        if (p != null) p.qty += quantity;
        else products.add(new Product(name, price, quantity));
    }

    boolean removeItem(String name, int quantity) {
        Product p = find(name);
        if (p == null) return false;
        p.qty = Math.max(0, p.qty - quantity);
        if (p.qty == 0) products.remove(p);
        return true;
    }

    long getTotal() {
        long sum = 0;
        for (Product p : products) sum += p.price * p.qty;
        return sum;
    }

    List<String> lines() {
        List<String> out = new ArrayList<>();
        for (Product p : products) out.add(p.name + " x " + p.qty + " = " + p.price * p.qty);
        if (out.isEmpty()) out.add("Empty cart");
        return out;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        Cart cart = new Cart();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            String cmd = in.next();
            switch (cmd) {
                case "add" -> cart.addItem(in.next(), in.nextInt(), in.nextInt());
                case "remove" -> {
                    if (!cart.removeItem(in.next(), in.nextInt())) out.append("Not in cart\n");
                }
                case "total" -> out.append("Total: ").append(cart.getTotal()).append('\n');
                default -> {
                    for (String line : cart.lines()) out.append(line).append('\n');
                }
            }
        }
        System.out.print(out);
    }
}
