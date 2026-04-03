#include<iostream>
#include<list>
using namespace std;
int main(){
    list<int> l;
    l.push_back(1);
    l.push_front(2);
    l.push_front(3);
    for( int i:l ){
        cout << i << " " ;
    }
    cout << endl;
    // d.pop_back();
    // d.pop_front();
    // for( int i:d ){
    //     cout << i << " " ;
    // }
    cout << l.size() << endl;
    cout << "Is Empty: "<< l.empty() << endl;
    cout << "Element at front: "<< l.front() << endl;
    cout << "Element at back: "<< l.back() << endl;
    l.erase(l.begin());
    cout << "After erase size is : " << l.size() << endl;
    for (int i :l){
        cout << i << " ";
    }
    cout << endl;
} 