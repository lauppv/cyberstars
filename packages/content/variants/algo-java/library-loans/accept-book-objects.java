import java.util.*;

class Book {
    int copies;
    int out;
}

class Library {
    private final Map<String, Book> books = new HashMap<>();

    void addBook(String id) {
        books.computeIfAbsent(id, k -> new Book()).copies++;
    }

    String borrow(String id) {
        Book b = books.get(id);
        if (b == null) return "No such book";
        if (b.out == b.copies) return "Not available";
        b.out++;
        return "Borrowed " + id;
    }

    String returnBook(String id) {
        Book b = books.get(id);
        if (b == null || b.out == 0) return "Not borrowed";
        b.out--;
        return "Returned " + id;
    }

    String status(String id) {
        Book b = books.get(id);
        if (b == null) return "No such book";
        return id + ": " + (b.copies - b.out) + " of " + b.copies + " available";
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
