public class stackUsingArray {
    public static class Stack{
        int[] arr=new int[5];
        int idx=-1;

        void push(int x){
            if (isFull()) {
                System.out.println("Stack is full");
                return;
            }
            else{
                arr[idx+1]=x;
                idx++;
            }

        }
        int peek(){
            if (isEmpty()) {
                System.out.println("Stack is Empty there is no element on top");
                return -1;
            }
            else{
                return arr[idx];
            }

        }
        int pop(){
            if (isEmpty()) {
                System.out.println("Stack is Empty element can not be poped");
                return -1;
            }
            
            else{
                int top=arr[idx];
                arr[idx]=0;
                idx--;
                return top;
            }
        }
        int size(){
            return idx+1;
        }
        void display(){
            if (isEmpty()) {
                System.out.println("Stack is Empty");
            }
            else{
                for (int i = 0; i <= idx; i++) {
                    System.out.print(arr[i] + " ");
                }
                System.out.println();
            }
        }
        boolean isFull(){
            if (idx==arr.length-1) {
                return true;
            }
            return false;
        }
        boolean isEmpty(){
            if (idx==-1) {
                return true;
            }
            return false;
        }
    }
    public static void main(String[] args) {
        Stack st=new Stack();
        st.push(23);

        st.push(3);
        st.push(3);
        st.push(3);
        st.push(3);
        st.push(3);
        st.push(3);
        

        st.display();
        // st.pop();
        // st.pop();
        // st.display();
        // System.out.println(st.peek());
        // System.out.println(st.size());
    }
    
}