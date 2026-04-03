#include<iostream>
using namespace std;

int partition(int *arr,int s,int e){
    int pivot=arr[s];

    // counting smaller elents than pivot
    int cnt=0;
    for (int i = s+1; i <=e; i++){
        if(arr[i]<pivot){
            cnt++;
        }
    }

    // placing pivot at right possition 
    int pivotIndex=s+cnt;
    swap(arr[pivotIndex],arr[s]);
    
    // postion such a that its left contains smaller elements and right contains larger
    int i=s;
    int j=e;
    while (i<pivotIndex && j>pivotIndex){
        while(arr[i]<=pivot){
            i++;
        }
        while(arr[j]>pivot){
            j--;
        }
        if(i<pivotIndex && j>pivotIndex){
            swap(arr[i++],arr[j--]);
        }
    }
    
    return pivotIndex;

}

void quickSort(int *arr,int s,int e){
    // base case
    if(s>=e){
        return;
    }
    
    // partition karna hai .placing first element at its right postion such a that its left contains smaller elements and right contains larger 
    int p=partition(arr,s,e);

    // left part sort
    quickSort(arr,s,p-1);
    // right part sort
    quickSort(arr,p+1,e);
}

int main(){
    int arr[5]={3,7,2,1,5};
    int n=5;
    quickSort(arr,0,n-1);

    // printing sorted array
    for (int i = 0; i < n; i++)
    {
        cout<< arr[i] << " ";
    }cout << endl;
    
    return 0;
}