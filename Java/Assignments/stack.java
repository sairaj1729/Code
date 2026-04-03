 class Node{
    int data;
    Node next;

    Node(int data){
        this.data=data;
        this.next=null;
    }
}

 class sl {
    Node head=null;
    int size=0;
    
    public void push(int data){
        Node temp=new Node(data);
        if (isEmpty()) {
            head=temp;
        }
        else{
            temp.next=head;
            head=temp;
        }
        size++;
    }

    public int pop(){
        if (isEmpty()) {
            System.out.println("stack is empty cant pop element");
            return -1;
        }
        int data=head.data;
        head=head.next;
        size--;
        return data;
    }

    public void display(){
        if (isEmpty()) {
            System.out.println("Stack is Empty");
            return;
        }
        Node temp=head;
        while (temp!=null) {
            System.out.print(temp.data +" ");
            temp=temp.next;
        }
        System.out.println();
    }

    public boolean isEmpty(){
        return head==null;
    }
    
}
public class stack {

public static void main(String[] args) {
    sl stk=new sl();
    stk.push(1);
    stk.push(2);
    stk.push(3);
    stk.display();
    stk.pop();
    stk.pop();
    stk.pop();
    stk.pop();
    stk.display();


}}
