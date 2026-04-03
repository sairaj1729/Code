#include<iostream>
using namespace std;

void merge(int arr1[], int n, int arr2[], int m , int arr3[]){
    int i=0,j=0,k=0;
    while (i<n && j<m)
    {
        if (arr1[i]<arr2[j])
        {
             arr3[k]=arr1[i];
             k++;
             i++;
        }
        else{
             arr3[k]=arr2[j];
             k++;
             j++;
        }
        // for coping remaining elements of first array
        
        
    }
        while (i<n)
        {
             arr3[k]=arr1[i];
             k++;
             i++;
        }
        // for coping remaining elements of second array
        while (j<m)
        {
             arr3[k]=arr2[j];
             k++;
             j++;
        }
  
    
}
void print(int arr3[] ,int l){
      for (int i = 0; i < l ; i++)
      {
        cout << arr3[i] << " ";
              }
      cout << endl;
}

int main(){
    int arr1[6]={1,3,4,6,8,10};
    int arr2[4]={2,5,7,9};
    int arr3[10]={0};

    merge(arr1, 6, arr2, 4, arr3);
    
    print(arr3 ,10);

return 0;
}