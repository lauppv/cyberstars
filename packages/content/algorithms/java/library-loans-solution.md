```java
import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

class Library {
    // For each book ID: how many copies there are, and how many are free.
    private final Map<String, Integer> total = new HashMap<>();
    private final Map<String, Integer> free = new HashMap<>();

    void addBook(String id) {
        total.put(id, total.getOrDefault(id, 0) + 1);
        free.put(id, free.getOrDefault(id, 0) + 1);
    }

    String borrow(String id) {
        if (!total.containsKey(id)) {
            return "No such book";
        }
        if (free.get(id) == 0) {
            return "Not available";
        }
        free.put(id, free.get(id) - 1);
        return "Borrowed " + id;
    }

    String returnBook(String id) {
        // A copy can come back only if fewer copies are free than there are in total.
        if (!total.containsKey(id) || free.get(id).equals(total.get(id))) {
            return "Not borrowed";
        }
        free.put(id, free.get(id) + 1);
        return "Returned " + id;
    }

    String status(String id) {
        if (!total.containsKey(id)) {
            return "No such book";
        }
        return id + ": " + free.get(id) + " of " + total.get(id) + " available";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());

        Library library = new Library();

        for (int i = 0; i < n; i++) {
            String[] parts = sc.nextLine().trim().split(" ");
            String command = parts[0];
            String id = parts[1];

            if (command.equals("add")) {
                library.addBook(id);
            } else if (command.equals("borrow")) {
                System.out.println(library.borrow(id));
            } else if (command.equals("return")) {
                System.out.println(library.returnBook(id));
            } else {
                System.out.println(library.status(id));
            }
        }
    }
}
```
