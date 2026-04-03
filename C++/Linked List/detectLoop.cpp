#include<iostream>
#include<map>

using namespace std;

bool detectLoop(Node* head){
    Node *slow = head, *fast = head;
    if (head==NULL)
    {
        return NULL;
    }
    
        while (slow!=NULL && fast!=NULL) {
            fast=fast->next;
            if(fast->next!=NULL){
                fast=fast->next;
            }
            slow = slow->next;
            
            if (slow == fast) {
                cout << "intersection is "<< slow<<endl;
                return slow;
            }
        }

        return NULL;
}

Node* findStart(Node* head){
    if(head==NULL){
        return NULL;
    }

    Node* intersection=detectLoop(head);

    Node* slow=head;
    while(slow!=intersection){
        slow=slow->next;
        intersection=intersection->next;
    }

    return slow;
}

void removeLoop(Node* head){
    if(head==NULL){
        return ;
    }

    Node* startingNode=findStart(head);
    Node* temp=startingNode;

    while(temp->next!=startingNode){
        temp=temp->next;
    }

    temp->next=NULL;
}
int main(){

return 0;
}