#include<iostream>
using namespace std;
int main(){
    int a;
    cin >> a;
    int i=1;
    int count=1;
    while (i<=a)
    {
        int j=1;
        while (j<=a)
        {
          cout << count << " ";
          count=count+1;
          j=j+1;
        //   cout << endl;
        }
        cout << endl;
        i=i+1;
    }
    
}
