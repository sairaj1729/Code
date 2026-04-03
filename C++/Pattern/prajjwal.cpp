// Online C++ compiler to run C++ program online
#include <iostream>
using namespace std;

int main() {
    
    int n=5;
    // cin >> n;
    cout<< endl;
    for(int i=1;i<=n;i++){
        for(int j=0;j<n-i;j++){
            cout << " ";
        }
        for(int k=1;k<=i;k++){
                cout<< "* ";
            }
        cout << endl;
    }
    
    for(int i=n-1;i>0;i--){
        for(int k=0;k<n-i;k++){
                cout<< " ";
            }
        for(int j=1;j<=i;j++){
            cout << "* ";
        }
        cout <<endl;
    }
    

    return 0;
}