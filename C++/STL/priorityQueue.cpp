#include<iostream>
#include<queue>
using namespace std;
int main(){
    priority_queue<int> maxi;
    priority_queue<int, vector<int>, greater<int>> mini;
    maxi.push(0);    
    maxi.push(12);    
    maxi.push(4);    
    maxi.push(2);    
    maxi.push(1); 
    cout << "Size: " << maxi.size()<< endl;
    int n= maxi.size();  
    for (int i=0; i<n; i++){
        cout << maxi.top() << " ";
        maxi.pop();
    }
    cout << endl;
    cout << "Emply or not: " << maxi.empty() << endl;
    mini.push(0);    
    mini.push(12);    
    mini.push(4);    
    mini.push(2);    
    mini.push(1); 
    cout << "Size: " << mini.size()<< endl;
    int size= mini.size();  
    for (int i=0; i<size; i++){
        cout << mini.top() << " ";
        mini.pop();
    }
    cout << endl;
    cout << "Emply or not: " << mini.empty() << endl;

}