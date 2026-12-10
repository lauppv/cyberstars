import java.util.*;

class Employee {
    String name;
    int salary;

    Employee(String name, int salary) {
        this.name = name;
        this.salary = salary;
    }

    void raise(int percent) {
        salary = (int) Math.round(salary * (100 + percent) / 100.0);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        List<Employee> list = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            list.add(new Employee(in.next(), in.nextInt()));
        }
        int p = in.nextInt();
        for (Employee e : list) {
            e.raise(p);
            System.out.println(e.name + " " + e.salary);
        }
    }
}
