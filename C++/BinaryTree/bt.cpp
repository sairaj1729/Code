#include<iostream>
#include<queue>
using namespace std;

class node{
    public:
    int data;
    node* left;
    node* right;

    node(int data){
        this->data=data;
        this->left=NULL;
        this->right=NULL;
    }
};
node* buildTree(node* root){
    cout <<"Enter data:" << endl;
    int data;
    cin >> data;
    root=new node(data);
    
    if(data==-1){
        return NULL;
    }

    // for left node
    cout << "Enter data for inserting in left of "<<data <<endl;
    root->left=buildTree(root->left);
    // for right node
    cout << "Enter data for inserting in right of "<<data <<endl;
    root->right=buildTree(root->right);

    return root;
}

void levelOrderTraversal(node* root) {
    if (root == NULL) return;

    queue<node*> q;
    q.push(root);
    q.push(NULL);

    while (!q.empty()) {
        node* temp = q.front();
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


    
        
    


void inOrder(node* root){
    if(root==NULL){
        return;
    }
    
    inOrder(root->left);
    cout<<root->data <<" ";
    inOrder(root->right);
}
void preOrder(node* root){
    if(root==NULL){
        return;
    }

    cout<<root->data <<" ";
    preOrder(root->left);
    preOrder(root->right);
}
void postOrder(node* root){
    if(root==NULL){
        return;
    }

    postOrder(root->left);
    postOrder(root->right);
    cout<<root->data <<" ";
}

void buildFromLevelOrder(node* &root){
    queue<node*> q;
    cout << "Enter data of root: "<<endl;
    int data;
    cin >> data;
    root= new node(data);
    q.push(root);


    while(!q.empty()){
        node* temp=q.front();
        q.pop();

        cout <<"Enter data for left of " <<temp->data << endl;
        int leftData;
        cin >> leftData;

        if(leftData!=-1){
            temp->left=new node(leftData);
            q.push(temp->left);
        }

        cout <<"Enter data for right of " <<temp->data << endl;
        int rightData;
        cin >> rightData;

        if(rightData!=-1){
            temp->right=new node(rightData);
            q.push(temp->right);
        }

    }
}

int main(){
    node* root=NULL;
    root=buildTree(root);
    // buildFromLevelOrder(root);
    //  1 3 7 -1 -1 11 -1 -1 5 17 -1 -1 -1

    cout << "level order Traversal : "<<endl;
    levelOrderTraversal(root);
    // cout << endl;
    // cout << "inorder Traversal : "<<endl;
    // inOrder(root);
    // cout << endl;
    // cout << "preorder Traversal : "<<endl;
    // preOrder(root);
    // cout << endl;
    // cout << "postorder Traversal : "<<endl;
    // postOrder(root);
    // cout << endl;
return 0;
}