#include <iostream>
using namespace std;
int main()
{
    int n;
    cin >> n;
    int i=1;
    while (i<=n)
    {
    //    for spaces
    int space=i-1;
       while(space){
        cout << " ";
        space=space-1;
       }
    //    for star
      int j=n;
      int count= i;
      while (j>=i)
      {
       cout << count ;
       count=count+1;
       j=j-1;
      }
      cout << endl;
      i=i+1;
      

    }
}