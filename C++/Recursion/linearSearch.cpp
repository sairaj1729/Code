#include<iostream>
using namespace std;
bool linearSearch(int arr[],int size,int key){

    if (size==0){
        return false;
    }
    
    if (arr[0]==key){
        return true;    
    }
    else
    {
        int remaingPart=linearSearch(arr+1,size-1,key);
        return remaingPart;
    }
    
      
    
        
    
}
int main(){
    int arr[5]={5,1,2,3,4};
    int size=5;
    int key=3;
    bool ans=linearSearch(arr,size,key);
    
    if (ans){
        cout << "PRESENT" << endl;
    }
    else{
        cout << "ABSENT" << endl;
    }
    
    
return 0;
}