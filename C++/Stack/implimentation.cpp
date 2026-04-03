#include<iostream>
using namespace std;

class stack{
    public:
    int *arr;
    int top;
    int size;
    stack(int capacity){
        this->size=capacity;
        arr=new int[size];
        top=-1;
    }

    public:
    bool isEmpty(){
        return top==-1;
    }
    bool isFull(){
        return top==size-1;
    }
    void push(int data){
        if (top==size-1){
            cout << "Stack is full cant insert element" << endl;
            return;
        }
        else{
            top++;
            arr[top]=data;
        }

        
    }
    int pop(){
        if(top==-1){
            cout << "Stack is empty cant pop element" << endl;
            return -1;
        }
        else{
            return arr[top--];
            
        }
    }

    int peek(){
        if(top==-1){
            cout << "Stack is empty no element on top"<< endl;
            return -1;
        }
        else{
            return arr[top];
        }
    }

    void display(){
        if(top==-1){
            cout << "Stack is empty!!" << endl;
        }
        else{
            for (int i = 0; i <=top; i++){
                cout<< arr[i] << " ";
            }

            cout<< endl;
        }
    }

};
int main(){
    stack s(5);
    s.push(1);
    s.push(2);
    
    s.push(3);
    s.push(4);
    s.push(5);
    s.pop();
    s.push(6);
    s.display();
   cout<< s.peek() << endl;
return 0;
}