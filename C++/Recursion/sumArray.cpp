#include<iostream>
using namespace std;
int arraySum(int arr[],int size){

    if (size==0){
        return 0;
    }
    
    // if (size==1){
    //     return arr[0];    
    // }
    
        int remaingPart=arraySum(arr+1,size-1);
        int sum=arr[0]+remaingPart;
        return sum;
    
        
    
}
int main(){
    int arr[1]={5};
    int size=1;
    int ans=arraySum(arr,size);
    cout << "Sum of elements of array is " << ans << endl;
    
return 0;
}