#include<iostream>
#include<deque>
using namespace std;
int main(){
    deque<int> d;
    d.push_back(1);
    d.push_front(2);
    d.push_front(3);
    for( int i:d ){
        cout << i << " " ;
    }
    cout << endl;
    // d.pop_back();
    // d.pop_front();
    // for( int i:d ){
    //     cout << i << " " ;
    // }
    cout << d.size() << endl;
    cout << "Is Empty: "<< d.empty() << endl;
    cout << "Element at front: "<< d.front() << endl;
    cout << "Element at back: "<< d.back() << endl;
    d.erase(d.begin(), d.begin()+1);
    cout << "After erase size is : " << d.size() << endl;
    for (int i :d){
        cout << i << " ";
    }
    cout << endl;
} 