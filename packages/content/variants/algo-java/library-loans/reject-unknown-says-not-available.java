import java.util.*;

class Library {
    private final Map<String, Integer> total = new HashMap<>();
    private final Map<String, Integer> free = new HashMap<>();

    void addBook(String id) {
        total.merge(id, 1, Integer::sum);
        free.merge(id, 1, Integer::sum);
    }

    String borrow(String id) {
        if (!total.containsKey(id)) return "Not available";
        if (free.get(id) == 0) return "Not available";
        free.merge(id, -1, Integer::sum);
        return "Borrowed " + id;
    }

    String returnBook(String id) {
        if (!total.containsKey(id) || free.get(id).equals(total.get(id))) return "Not borrowed";
        free.merge(id, 1, Integer::sum);
        return "Returned " + id;
    }

    String status(String id) {
        if (!total.containsKey(id)) return "No such book";
        return id + ": " + free.get(id) + " of " + total.get(id) + " available";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        Library lib = new Library();
        for (int i = 0; i < n; i++) {
            String[] p = in.nextLine().trim().split(" ");
            switch (p[0]) {
                case "add" -> lib.addBook(p[1]);
                case "borrow" -> System.out.println(lib.borrow(p[1]));
                case "return" -> System.out.println(lib.returnBook(p[1]));
                default -> System.out.println(lib.status(p[1]));
            }
        }
    }
}
