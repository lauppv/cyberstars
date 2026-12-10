```java
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Scanner;

class Item {
    final long price;
    int quantity;

    Item(long price, int quantity) {
        this.price = price;
        this.quantity = quantity;
    }
}

class Cart {
    // A LinkedHashMap keeps the products in the order they came into the cart.
    private final Map<String, Item> items = new LinkedHashMap<>();

    void addItem(String name, int price, int quantity) {
        Item item = items.get(name);
        if (item == null) {
            items.put(name, new Item(price, quantity));
        } else {
            item.quantity += quantity;
        }
    }

    boolean removeItem(String name, int quantity) {
        Item item = items.get(name);
        if (item == null) {
            return false;
        }
        item.quantity -= quantity;
        if (item.quantity <= 0) {
            items.remove(name);
        }
        return true;
    }

    long getTotal() {
        long total = 0;
        for (Item item : items.values()) {
            total += item.price * item.quantity;
        }
        return total;
    }

    void printList() {
        if (items.isEmpty()) {
            System.out.println("Empty cart");
            return;
        }
        for (Map.Entry<String, Item> entry : items.entrySet()) {
            Item item = entry.getValue();
            System.out.println(entry.getKey() + " x " + item.quantity + " = " + item.price * item.quantity);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());
        Cart cart = new Cart();

        for (int i = 0; i < n; i++) {
            String[] parts = sc.nextLine().trim().split(" ");
            if (parts[0].equals("add")) {
                cart.addItem(parts[1], Integer.parseInt(parts[2]), Integer.parseInt(parts[3]));
            } else if (parts[0].equals("remove")) {
                if (!cart.removeItem(parts[1], Integer.parseInt(parts[2]))) {
                    System.out.println("Not in cart");
                }
            } else if (parts[0].equals("total")) {
                System.out.println("Total: " + cart.getTotal());
            } else {
                cart.printList();
            }
        }
    }
}
```
