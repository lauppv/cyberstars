import java.util.*;

class Product {
    final int price;
    int left;

    Product(int price, int left) {
        this.price = price;
        this.left = left;
    }
}

class VendingMachine {
    private final Map<String, Product> products = new TreeMap<>();
    private long credit;

    void add(String code, int price, int left) {
        products.put(code, new Product(price, left));
    }

    void insert(int amount) {
        credit += amount;
    }

    String select(String code) {
        Product p = products.get(code);
        if (p == null) return "Unknown product";
        if (p.left <= 0) return "Sold out";
        if (credit < p.price) return String.format("Insert %d more", p.price - credit);
        credit -= p.price;
        p.left--;
        return "Dispensed " + code;
    }

    long refund() {
        long back = credit;
        credit = 0;
        return back;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        VendingMachine vm = new VendingMachine();
        int p = Integer.parseInt(in.nextLine().trim());
        for (int i = 0; i < p; i++) {
            String[] w = in.nextLine().trim().split(" ");
            vm.add(w[0], Integer.parseInt(w[1]), Integer.parseInt(w[2]));
        }
        int n = Integer.parseInt(in.nextLine().trim());
        for (int i = 0; i < n; i++) {
            String[] w = in.nextLine().trim().split(" ");
            if (w[0].equals("insert")) vm.insert(Integer.parseInt(w[1]));
            else if (w[0].equals("select")) System.out.println(vm.select(w[1]));
            else System.out.println("Refund " + vm.refund());
        }
    }
}
