#include<iostream>
using namespace std;



int pivotElement(int arr[], int size ){
  int start=0;
  int end=size-1;
  int mid=start + (end-start)/2;

  while (start<end){
    if (arr[mid] >= arr[0])
    {
        start=mid+1;
    }
    else {
        end=mid;
    }
    mid=start + (end-start)/2;
  }
  return start;
  
  
}

int binarySearch(int arr[],int pivot, int size , int key){
  int start=pivot;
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
    int arr[10]={9,10,11,12,3,4,5,6,7,8};
    int size=10;
    int key=3;
    int pivot= pivotElement(arr, size);
    if (arr[pivot]<= key && key <= arr[size-1]){
    //  if key is present in first line
    cout <<"Index of key is: " << binarySearch(arr,pivot, size, key) << endl;
    }
    else{
      //  if key is present in second line
    cout <<"Index of key is: " << binarySearch(arr,0 , pivot-1, key) << endl;

    }
   
}