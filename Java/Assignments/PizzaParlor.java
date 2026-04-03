import java.util.Scanner;
public  class PizzaParlor {

    public int[] queue;
    public int front,rear,size,capacity;

    public PizzaParlor(int capacity){
        this.capacity=capacity;
        queue=new int[capacity];
        front=-1;
        rear=-1;
        size=0;
    }

    public boolean isEmpty(){
        return size==0;
    }
    public boolean isFull(){
        return size==capacity;
    }


    public void placeOrder(int order){
        if (isFull()) {
            System.out.println("Cant place order queue is full");
            return;
        }
        if(isEmpty()){
            front=0;
        }
        rear=(rear+1)%capacity; 
        queue[rear]=order;
        size++;
        System.out.println("order:" + order + " placed");
    }

    public void serveOrder(){
        if(isEmpty()){
            System.out.println("No orders cant serve");
            return ;
        }
        System.out.println("serveing order: " +queue[front]);
        front=(front+1)%capacity;
        size--;

        // if queue is empty we can reswts pointer
        if (isEmpty()) {
            front=-1;
            rear=-1;
        }
    }

    public void displayOrders(){
        if (isEmpty()) {
            System.out.println("No order is queue");
        }
        for(int i=0;i<size;i++){
            System.out.print(queue[(front+i)%capacity] + " ");
        }
        System.out.println();
    }
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter max number of orders:");
        int maxOrder=sc.nextInt();
        PizzaParlor pp=new PizzaParlor(maxOrder);
        int choice;
        do {
            System.out.println("1. order");
            System.out.println("2. serve order");
            System.out.println("3. display");
            choice=sc.nextInt();
            switch (choice) {
                case 1:
                    System.out.println("Enter the order:");
                    int order=sc.nextInt();
                    pp.placeOrder(order);
                    break;
                case 2:
                    pp.serveOrder();
                    break;
                case 3:
                    pp.displayOrders();
                    break;
                case 4:
                    System.out.println("Exiting....");
                    break;
                default:
                System.out.println("Invalid choice");
                    
            }
        } while (choice!=4);
        sc.close();
    }
}
