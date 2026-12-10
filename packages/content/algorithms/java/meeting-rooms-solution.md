```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.Arrays;
import java.util.PriorityQueue;

class Meeting implements Comparable<Meeting> {
    final int start;
    final int end;

    Meeting(int start, int end) {
        this.start = start;
        this.end = end;
    }

    @Override
    public int compareTo(Meeting other) {
        return Integer.compare(start, other.start);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

        int n = Integer.parseInt(in.readLine().trim());
        Meeting[] meetings = new Meeting[n];
        for (int i = 0; i < n; i++) {
            String[] parts = in.readLine().trim().split(" ");
            meetings[i] = new Meeting(Integer.parseInt(parts[0]), Integer.parseInt(parts[1]));
        }

        // Take the meetings in the order they start.
        Arrays.sort(meetings);

        // The end times of the rooms in use, the earliest one first.
        PriorityQueue<Integer> roomEnds = new PriorityQueue<>();
        int rooms = 0;
        for (Meeting meeting : meetings) {
            // A room whose meeting has ended by now is free again.
            if (!roomEnds.isEmpty() && roomEnds.peek() <= meeting.start) {
                roomEnds.poll();
            }
            roomEnds.add(meeting.end);
            rooms = Math.max(rooms, roomEnds.size());
        }

        System.out.println(rooms);
    }
}
```
