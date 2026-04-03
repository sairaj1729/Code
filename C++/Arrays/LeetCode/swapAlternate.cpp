#include<iostream>
using namespace std;

 void swapAlt(int arr[], int size){
  
    
     for (int i = 0; i < size; i=i+2)
     {
       
if (i+1<size)
{
    swap(arr[i],arr[i+1]);
}

        
        
     
        
        
     }
     
    
}
  void printArray(int arr[], int size){
    for (int i = 0; i < size; i++)
    {
       cout << arr[i] << " ";
    }
    cout << endl;
}


int main(){
    int arr[]={1,2,3,4,5,6};
   
    int arr1[]={1,2,3,4,5,6};
    
      swapAlt(arr, 6);
      swapAlt(arr1, 5);
    
    
    printArray(arr, 6);
    printArray(arr1, 5);
    

    return 0;

}