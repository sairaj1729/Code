#include<iostream>
using namespace std;

int power(int base, int pow){
    int ans=1;
    for( int i=1; i<=pow; i++){
         ans=ans*base;

    }
    return ans;

}





int main(){
    int a,b;
    cin >> a >> b ;
    int ans= power(a,b);
    cout << "Answer is: " << ans << endl;

}
