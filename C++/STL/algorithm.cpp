#include<iostream>
#include<algorithm>
#include<vector>
using namespace std;
int main(){
    vector<int> v;
    v.push_back(1);
    v.push_back(2);
    v.push_back(9);
    v.push_back(12);
    v.push_back(18);
     for (auto i: v){
    cout << i << " ";
   }
   cout << endl;

    cout << "finding 9 ->" << binary_search(v.begin(), v.end(), 9) << endl;
    cout << "Lower Bound ->" << lower_bound(v.begin(), v.end(), 9)-v.begin() << endl;
    cout << "Lower Bound ->" << upper_bound(v.begin(), v.end(), 9)-v.begin() << endl;
    
    int a=5; 
    int b=3;
    cout << "a->" << a << endl;
    cout << "b->" << b << endl;
    cout << "Max->" << max(a,b) << endl;
    cout << "Min->" << min(a,b) << endl;
    

    swap(a,b);
    cout << "a->" << a << endl;
    cout << "b->" << b << endl;

    string s= "abcd";
    reverse(s.begin(),s.end());
    cout << s << endl;

   rotate(v.begin(), v.begin()+2 ,v.end() );
   for (auto i: v){
    cout << i << " ";
   }
   cout << endl;


   sort(v.begin(), v.end());
   for (auto i: v){
    cout << i << " ";
   }
   cout << endl;

return 0;
}