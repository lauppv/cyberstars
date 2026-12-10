```java
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

class Employee {
    private final String name;
    private int salary;

    Employee(String name, int salary) {
        this.name = name;
        this.salary = salary;
    }

    void raise(int percent) {
        // Integer division rounds down, which is what we want.
        salary = salary * (100 + percent) / 100;
    }

    @Override
    public String toString() {
        return name + " " + salary;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());
        List<Employee> employees = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            String[] parts = sc.nextLine().trim().split(" ");
            employees.add(new Employee(parts[0], Integer.parseInt(parts[1])));
        }

        int percent = Integer.parseInt(sc.nextLine().trim());

        for (Employee employee : employees) {
            employee.raise(percent);
            System.out.println(employee);
        }
    }
}
```
