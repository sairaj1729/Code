#include <iostream>
using namespace std;

void rowwiseSum(int arr[][4],int row ,int col){
     for (int i = 0; i < row; i++) {
        int sum=0;
        for (int j = 0; j < col; j++) {
            sum +=arr[i][j];
        }
        cout <<sum<<" ";
    }
}
void colwiseSum(int arr[][4],int row ,int col){
     for (int i = 0; i < col; i++) {
        int sum=0;
        for (int j = 0; j < row; j++) {
            sum +=arr[j][i];
        }
        cout <<sum<<" ";
    }
}
int maxRowSum(int arr[][4],int row ,int col){
    int maxi= INT_MIN;
    int rowIndex=-1;
     for (int i = 0; i < row; i++) {
        int sum=0;
        for (int j = 0; j < col; j++) {
            sum +=arr[i][j];
        }
        if (sum>maxi)
        {
            maxi=sum;
            rowIndex=row;
        }
        cout <<"Maximum Row Sum is "<< maxi << endl;
           
        
    }
    return rowIndex;    
}

int main() {
    int arr[3][4];
    // taking input
    // row wise
    cout <<"Enter Elements: "<< endl;
    for (int row = 0; row < 3; row++) {
        for (int col = 0; col < 4; col++) {
            cin >> arr[row][col];
        }
    }
    
    // printing
    cout << "Printing: "<< endl;
    for (int row = 0; row < 3; row++) {
        for (int col = 0; col < 4; col++) {
            cout << arr[row][col] << " ";
        }
        cout << endl;
    }
    // cout << "Rowwise Sum is: "<<endl;
    // rowwiseSum(arr,3,4);
    // cout<< endl;
    // cout << "Columnwise Sum is: "<<endl;
    // colwiseSum(arr,3,4);
    // return 0;
    int ansIndex=maxRowSum(arr,3,4);
    cout << "Maximum row sum is of row no. " << ansIndex << endl;
}
