#include<iostream>
#include<map>
using namespace std;
int main(){
    map<int,string> m;
    m[1]= "abc";
    m[2]= "xyz";
    m[5]= "pqr";
    m.insert({3, "lmn"});
    cout << "Before Erase" << endl;
    for (auto i:m){
        cout << i.first << " " << i.second << endl;
    }
    cout << "5 is present or not: " << m.count(5) << endl;
    cout << "-5 is present or not: " << m.count(-5) << endl;
    cout << "After Erase" << endl;
    m.erase(3);
    for (auto i:m){
        cout << i.first << " " << i.second << endl;
    }
    auto it=m.find(5);
    for ( auto i=it; i!=m.end(); i++){
        cout << (*i).first << endl;
    }
return 0;
}