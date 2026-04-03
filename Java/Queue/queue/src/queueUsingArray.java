public class queueUsingArray {
    public static class queueA{
        int f=-1;
        int r=-1;
        int size=0;
        int[] arr=new int[100];
        
        public void add(int val){
            if (r==arr.length-1) {
                System.out.println("Queue is full!");
                return;
            }
            if (r==-1) {
                f=0;
                r=0;
                arr[0]=val;
            }
            
            else{
                arr[r+1]=val;
                r++;
            }     
                size++;
        }
        void remove(){
            if (size==0) {
                System.out.println("Queue is Empty!");
            }
            else{
                f++;
            }
        }
        void display(){
            if (size==0) {
                System.out.println("Queue is Empty!");
            }
            for (int i = f; i <= r; i++) {
                System.out.print(arr[i] + " ");
            }
            System.out.println();
        }
        int peek(){
            if (size==0) {
                System.out.println("Queue is Empty!");
                return -1;
            }
            else{
                return arr[f];
            }
        }
        int size(){
            return size;
        }
        boolean isEmpty(){
            if (size==0) {
                return true;
            }
            return false;
        }
    }

    public static void main(String[] args) {
        queueA q= new queueA();
        q.add(1);
        q.add(2);
        q.add(3);
        q.add(4);
        q.remove();
        q.display();
        System.out.println(q.peek());
    }
}
