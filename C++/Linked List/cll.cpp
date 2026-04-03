#include<iostream>
using namespace std;
class Node{
    public:
    int data;
    Node *next;
    Node(int data){
        this->data=data;
        this->next=NULL;
    }
     //destructor
    ~Node() {
        int value = this -> data;
        //memory free
        if(this->next != NULL) {
            delete next;
            this->next = NULL;
        }
        cout << " memory is free for node with data " << value << endl;
    }
};


void insertNode(Node* &tail, int element, int d) {
    

    //empty list
    if(tail == NULL) {
        Node* newNode = new Node(d);
        tail = newNode;
        newNode -> next = newNode;
    }
    else{
        //non-empty list
        //assuming that the element is present in the list

        Node* curr = tail;

        while(curr->data != element) {
            curr = curr -> next;
        }
        
        //element found -> curr is representing element wala node
        Node* temp = new Node(d);
        temp -> next = curr -> next;
        curr -> next = temp;

    }

}    
void deleteNode(Node* &tail,int element){
    Node* prev=tail;
    Node* curr=prev->next;

    while (curr->data!=element)
    {
        prev=curr;
        curr=curr->next;
    }
    // if ll have 1 node only
    if (prev==curr){
            tail=NULL;
        }
    // ll have more than 1 nodes
    else if (tail==curr){
            tail=prev;
        }
    prev->next=curr->next;
    curr->next=NULL;
    delete curr;
    
}

void print(Node* tail) {
    if (tail==NULL)
    {
        cout << "LIST IS EMPTY" << endl;
    }
    

    Node* temp = tail;

    //empty list
    if(tail == NULL) {
        cout << "List is Empty "<< endl;
        return ;
    }

    do {
        cout << tail -> data << " ";
        tail = tail -> next;
    } while(tail != temp);

    cout << endl;
} 

int main(){

    
    Node* tail=NULL;
    

    insertNode(tail,10,20);
    insertNode(tail,20,110);
    insertNode(tail,20,120);
    deleteNode(tail,20);
 

    print(tail);
    

    


return 0;
}