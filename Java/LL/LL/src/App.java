
public class App {

    public static class Node{
        int data;
        Node next;
        Node(int data){
            this.data=data;
        }
    }
    public static class SL{
        Node head=null;
        Node tail=null;
        int size=0;

        void insertAtEnd(int data){
        Node temp=new Node(data);
        if (head==null) {
          head=temp;
          tail=temp;
        }
        else{
            tail.next=temp;
            tail=temp;
        }
        size++;
     }
      // if only head is given
      void insertAtEndh(int data){
        Node t =new Node(data);
        Node temp=head;
        while (temp.next!=null) {
             temp=temp.next;
        }
        if (head==null) {
            head=temp;
        }
        else{
            temp.next=t;
            // temp=t;
        }
        size++;

    }
     void insertAtBeginnig(int data){
        Node temp=new Node(data);
        if (head==null) {
            head=temp;
            tail=temp;

        }
        else{
           temp.next=head;
           head=temp; 
        }
        size++;
     }

     void insertAt(int index,int data){
        if (index==0) {
            insertAtBeginnig(data);
                return;
        }
        if (index==size) {
            insertAtEnd(data);
            return;
        }

        Node temp=new Node(data);
        Node t=head;
        for (int i = 1; i <= index-1; i++) {
            t=t.next;  
        }
        temp.next=t.next;
        t.next=temp;
    
        size++;
     }
     int getElementAt(int index){
        Node temp=head;
        for (int i = 1; i <= index; i++) {
            temp=temp.next;
        }
        
        return temp.data;
     }
     void deleteAt(int index){
        if (index==0) {
            head=head.next;
            size--;
            return;
        }
        
        Node temp=head;
        for (int i = 1; i <= index; i++) {
            temp=temp.next;
        }  
        temp.next=temp.next.next;
        if (index==size) {
            tail=temp;
        }
        size--;

     }
        void Display(){
            Node temp=head;
            while (temp!=null) {
                System.out.print(temp.data + " ");
                temp=temp.next;

            }
            System.out.println();

        }
    }
 
    public static void main(String[] args) {
      SL s=new SL();   
      s.insertAtBeginnig(23);
      s.insertAtEnd(0);
      s.insertAtEnd(1);
      s.insertAtEnd(2);
      s.insertAtEnd(3);
      s.insertAtEnd(4);
      s.insertAt(6, 34);
      s.Display();
    }
}
