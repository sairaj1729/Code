#include<iostream>
#include<queue>
using namespace std;

class Node{
    public:
        int data;
        Node* left;
        Node* right;

        Node(int data){
            this->data=data;
            this->left=NULL;
            this->right=NULL;
        }
};

Node* InsertIntoBst(Node* &root, int data){
    // base case
    if(root==NULL){
    root=new Node(data);
    return root;
    }

    if(data>root->data){
        // right part mai insert karna hai
        root->right=InsertIntoBst(root->right,data);
    }
    else{
        // left part mai insert karna hai
        root->left=InsertIntoBst(root->left,data);
    }

    return root;

    
}
void takeInput(Node* &root){
    int data;
    cin >> data;
    while (data!=-1)
    {
        root=InsertIntoBst(root,data);
        cin >> data;
    }
    
}
void levelOrderTraversal(Node* root) {
    if (root == NULL) return;

    queue<Node*> q;
    q.push(root);
    q.push(NULL);

    while (!q.empty()) {
        Node* temp = q.front();
        q.pop();

        if (temp == NULL) {
            cout << endl;
            if (!q.empty()) {
                q.push(NULL);
            }
        } else {
            cout << temp->data << " ";
            if (temp->left) q.push(temp->left);
            if (temp->right) q.push(temp->right);
        }
    }
}

Node* minValue(Node* root){
    Node* temp=root;
    while (temp->left!=NULL)
    {
        temp=temp->left;
    }
    return temp;
    
}
Node* maxValue(Node* root){
    Node* temp=root;
    while (temp->right!=NULL)
    {
        temp=temp->right;
    }
    return temp;
    
}

Node* deleteFromBst(Node* root,int val){
    // base case
    if(root==NULL){
        return root;
    }

    if(root->data==val){
        // case1
        if(root->left==NULL && root->right==NULL){
            delete root;
            return NULL;
        }
        // case2
            // left chind
        if(root->left!=NULL && root->right==NULL){
            Node* temp=root->left;
            delete root;
            return temp;
        }
            // right child
        if(root->left==NULL && root->right!=NULL){
            Node* temp=root->right;
            delete root;
            return temp;
        }

        // case3
        if(root->left!=NULL && root->right!=NULL){
            int mini=minValue(root->right)->data;
            root->data=mini;
            root->right=deleteFromBst(root->right,mini);
            return root; 
        }
    }
    else if(root->data>val){
        root->left=deleteFromBst(root->left,val);
        return root;
    }
    else{
        root->right=deleteFromBst(root->right,val);
        return root;
    }
    return root;
}
void inorder(Node* root) {
    if (root == NULL) {
        return;
    }

    // Traverse the left subtree
    inorder(root->left);

    // Visit the root (print the data)
    cout << root->data << " ";

    // Traverse the right subtree
    inorder(root->right);
}

int main(){
    Node* root=NULL;
    cout << "Enter values for bst: ";
    takeInput(root);
    cout<< "printing bst" <<endl;
    levelOrderTraversal(root);
    inorder(root);
    deleteFromBst(root,65);

    cout<< "printing bst" <<endl;
    levelOrderTraversal(root);
    inorder(root);

    // cout << "MINIMUM :" << minValue(root)->data<< endl;
    // cout << "MAXIMUN :" << maxValue(root)->data<< endl;
return 0;
}