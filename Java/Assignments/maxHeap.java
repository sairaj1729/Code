import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;
public class maxHeap {

    public ArrayList<Integer> heap;

    public maxHeap(){
        heap=new ArrayList<>();
    }

    // insert
    public void insert(int value){
        heap.add(value);

        int index=heap.size()-1; //index of the element inserted with 1 bases indexing 

        // heapify
        while (index>0) {
            int parentIndex=(index-1)/2;
            if (heap.get(index)<= heap.get(parentIndex)) {
                break;
            }

            // swaping the  element with parent 
            Collections.swap(heap, index, parentIndex);

            // checking this conditions for parent element till root
            index=parentIndex;
        }
    }

    // get minimun element
    public int getMax(){
        if (heap.isEmpty()) {
            System.out.println("heap is Empty");
        }
        return heap.get(0);
    }

    // get maximun element
    public int getMin(){
        if (heap.isEmpty()) {
            System.out.println("heap is Empty");
        }
        int min=Integer.MAX_VALUE;
        for (int value : heap) {
            if (value<min) {
                min=value;
            }
        }
        return min;
    }

    public void display(){
        if (heap.isEmpty()) {
            System.out.println("Empty cant display");
        }
        else{
            System.out.println("heap elements:" +heap);
        }
    }

    public static void main(String[] args) {
        maxHeap maxHeap = new maxHeap();
        Scanner scanner = new Scanner(System.in);

        while (true) {
            System.out.println("\n--- Menu ---");
            System.out.println("1. Insert marks");
            System.out.println("2. Find minimum marks");
            System.out.println("3. Find maximum marks");
            System.out.println("4. Display heap");
            System.out.println("5. Exit");
            System.out.print("Enter your choice: ");
            int choice = scanner.nextInt();

            switch (choice) {
                case 1:
                    System.out.print("Enter the marks to insert: ");
                    int marks = scanner.nextInt();
                    maxHeap.insert(marks);
                    System.out.println("Marks added to the heap.");
                    break;

                case 2:
                        System.out.println("Minimum marks: " + maxHeap.getMin());
         
                    break;

                case 3:
                        System.out.println("Maximum marks: " + maxHeap.getMax());
                    break;

                case 4:
                    maxHeap.display();
                    break;

                case 5:
                    System.out.println("Exiting program...");
                    scanner.close();
                    System.exit(0);

                default:
                    System.out.println("Invalid choice. Please try again.");
            }
        }
    }
}
