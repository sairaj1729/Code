#include<iostream>
#include<set>
using namespace std;
int main(){
    set<int> s;
    s.insert(5);
    s.insert(5);
    s.insert(7);
    s.insert(4);
    s.insert(1);
    s.insert(1);
    s.insert(0);
    for (auto i :s){
        cout << i << " ";
    }
    cout << endl;
    set<int>::iterator it=s.begin();
    it++;
    s.erase(it);
    for (auto i :s){
        cout << i << " ";
    }
   cout << "5 is present or not: " << s.count(5) << endl;
   cout << "-5 is present or not: " << s.count(-5) << endl;
   
   set<int>::iterator itr=s.find(4);
   for (auto i=itr ; i!= s.end(); i++){
    cout << *i << endl ;
   }
return 0;
}