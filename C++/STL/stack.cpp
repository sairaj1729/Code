#include<iostream>
#include<stack>
using namespace std;
int main(){
    stack<string> s;
    s.push("abc");
    s.push("pqr");
    s.push("xyz");
    
    cout << "Size of stack before pop is: " << s.size() << endl; 
    cout <<"Element at top is: " << s.top()<<endl;
    s.pop();
    cout <<"Element at top is: " << s.top()<<endl;
    cout << "Size of stack after pop is: " << s.size() << endl; 
    cout << "Emply or not: " << s.empty() << endl;
return 0;
}