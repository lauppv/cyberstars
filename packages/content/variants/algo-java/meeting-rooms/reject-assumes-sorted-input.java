import java.io.*;
import java.util.*;

class Meeting {
    int start;
    int end;

    Meeting(int start, int end) {
        this.start = start;
        this.end = end;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(in.readLine().trim());
        Meeting[] m = new Meeting[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(in.readLine());
            m[i] = new Meeting(Integer.parseInt(st.nextToken()), Integer.parseInt(st.nextToken()));
        }
        PriorityQueue<Integer> ends = new PriorityQueue<>();
        int best = 0;
        for (Meeting x : m) {
            if (!ends.isEmpty() && ends.peek() <= x.start) ends.poll();
            ends.add(x.end);
            best = Math.max(best, ends.size());
        }
        System.out.println(best);
    }
}
