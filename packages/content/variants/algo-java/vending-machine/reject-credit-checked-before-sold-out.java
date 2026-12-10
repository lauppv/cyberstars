import java.util.*;

class VendingMachine {
    private final Map<String, Integer> price = new HashMap<>();
    private final Map<String, Integer> stock = new HashMap<>();
    private int credit = 0;

    void add(String code, int p, int s) {
        price.put(code, p);
        stock.put(code, s);
    }

    void insert(int amount) {
        credit += amount;
    }

    String select(String code) {
        if (!price.containsKey(code)) return "Unknown product";
        if (credit < price.get(code)) return "Insert " + (price.get(code) - credit) + " more";
        if (stock.get(code) == 0) return "Sold out";
        credit -= price.get(code);
        stock.put(code, stock.get(code) - 1);
        return "Dispensed " + code;
    }

    int refund() {
        int back = credit;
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
