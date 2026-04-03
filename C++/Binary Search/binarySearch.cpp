#include<iostream>
using namespace std;

int binarySearch(int arr[], int size , int key){
  int start=0;
  int end=size-1;
  int mid=start + (end-start)/2;
  while (start<=end)
  {
    if (arr[mid]==key)
    {
       return mid;
    }
    // For Moving right from mid
    else if (key>arr[mid])
    {
       start=mid+1;
    }
    // For moving left from mid
    else
    {
        end=mid-1;
    }
    mid=start + (end-start)/2;
    
  }
  return -1;
  
}

int main(){
    int arr1[6]={1,2,3,12,25,46};
    int arr2[5]={1,12,13,14,35};
    cout << "The index of key is: " << binarySearch(arr1, 6, 25) << endl;
    cout << "The index of key is: " << binarySearch(arr2, 5, 25) << endl;
   return 0;
}