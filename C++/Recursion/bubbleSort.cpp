#include<iostream>
using namespace std;
void bubbleSort(int arr[],int size){

    if (size==0 || size==1){
        return ;
    }

    // LARGEST ELEMENT KO LAST ME PUHCHAYA
    for (int i = 0; i < size-1; i++){
        if (arr[i]>arr[i+1])
        {
            swap(arr[i],arr[i+1]);
        }
        
    }

    bubbleSort(arr,size-1);
    
    
    
        
    
}
int main(){
    int arr[5]={12,3,15,5,1};
    int size=5;
    bubbleSort(arr,size);
    for (int i = 0; i < size; i++)
    {
       cout << arr[i]<< " " ;
    }
    
    
return 0;
}