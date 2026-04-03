#include<iostream>
#include<queue>
using namespace std;
int main(){
    queue<string> q;
    q.push("abc");
    q.push("pqr");
    q.push("xyz");
    
    cout << "Size of queue before pop is: " << q.size() << endl; 
    cout <<"Element at top is: " << q.front()<<endl;
    q.pop();
    cout <<"Element at top is: " << q.front()<<endl;
    cout << "Size of queue after pop is: " << q.size() << endl; 
    cout << "Emply or not: " << q.empty() << endl;

}