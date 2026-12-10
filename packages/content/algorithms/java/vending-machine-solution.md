```java
import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

class VendingMachine {
    private final Map<String, Integer> prices = new HashMap<>();
    private final Map<String, Integer> stock = new HashMap<>();
    private int credit = 0;

    void addProduct(String code, int price, int count) {
        prices.put(code, price);
        stock.put(code, count);
    }

    void insert(int amount) {
        credit = credit + amount;
    }

    String select(String code) {
        // The rules are checked in the order the statement gives.
        if (!prices.containsKey(code)) {
            return "Unknown product";
        }
        if (stock.get(code) == 0) {
            return "Sold out";
        }
        int price = prices.get(code);
        if (credit < price) {
            return "Insert " + (price - credit) + " more";
        }
        credit = credit - price;
        stock.put(code, stock.get(code) - 1);
        return "Dispensed " + code;
    }

    int refund() {
        int amount = credit;
        credit = 0;
        return amount;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        VendingMachine machine = new VendingMachine();

        int p = Integer.parseInt(sc.nextLine().trim());
        for (int i = 0; i < p; i++) {
            String[] parts = sc.nextLine().trim().split(" ");
            machine.addProduct(parts[0], Integer.parseInt(parts[1]), Integer.parseInt(parts[2]));
        }

        int n = Integer.parseInt(sc.nextLine().trim());
        for (int i = 0; i < n; i++) {
            String[] parts = sc.nextLine().trim().split(" ");

            if (parts[0].equals("insert")) {
                machine.insert(Integer.parseInt(parts[1]));
            } else if (parts[0].equals("select")) {
                System.out.println(machine.select(parts[1]));
            } else {
                System.out.println("Refund " + machine.refund());
            }
        }
    }
}
```
