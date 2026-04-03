#include<iostream>
#include<vector>
using namespace std;
int main(){
    int basic[]={1,2,3};

    vector<int> v;
    vector<int> a(5,1);
    for (int i:a){
        cout << i << " ";
    }
    cout << endl;
    vector<int> last(a);
    for (int i:last){
        cout << i << " ";
    }
    cout << endl;
    v.push_back(1);
    cout << "Size and capacity of array is: "<< v.size() << " and "<<  v.capacity() << endl;
    v.push_back(2);
    cout << "Size and capacity of array is: "<< v.size() << " and "<<  v.capacity() << endl;
    v.push_back(3);
    cout << "Size and capacity of array is: "<< v.size() << " and "<<  v.capacity() << endl;
    v.push_back(4);
    cout << "Size and capacity of array is: "<< v.size() << " and "<<  v.capacity() << endl;
    v.push_back(5);
    cout << "Size and capacity of array is: "<< v.size() << " and "<<  v.capacity() << endl;
    v.push_back(6);
    cout << "Size and capacity of array is: "<< v.size() << " and "<<  v.capacity() << endl;
   
    cout << "First Element is: " << v.front()<< endl;
    cout << "Last Element is: " << v.back()<< endl;
    cout << "Element at second position is: " << v.at(2) << endl;
    for (int i=0; i<v.size();i++){
        cout << v[i] << " ";
    }
    cout << endl;
    v.pop_back();
    cout << "after poping: "<< endl;
    for (int i=0; i<v.size();i++){
        cout << v[i] << " ";
    }
    cout << endl;
    for (int i:v){
        cout << i << " ";
    }
    cout << "Size of Vector before clear: "<< v.size()<<endl;
    cout << "Capacity of Vector before clear: "<< v.capacity()<<endl;
    v.clear();
    cout << "Size of Vector before clear: "<< v.size()<<endl;
    cout << "Capacity of Vector before clear: "<< v.capacity()<<endl;
    


return 0;
}