#include <iostream>
using namespace std;
 int main()
   {
//    cout <<"Namaste Dunia"<<endl;
//  int a;
//     cout << "The size of int is" << sizeof(a);
// int a='c';
//  cout <<a <<endl; 
//  char b=99;
//  cout <<b <<endl; 
// unsigned int a=-1212;
// cout << a << endl;
//   int a;
//   a=cin.get();
//   cout << "The vslue of a is:" << a;

    char user_input;
    cin >> user_input;
    // int ascii = int(user_input);
    int ascii = user_input;

    if(ascii>=65 && ascii<=90){
        cout << "Upper Case" << endl;
    }
    else if(ascii>=97 && ascii<=122){
        cout << "Lower Case" << endl;
    }
    else if(ascii>=48 && ascii <=57){
        cout << "Numerical" << endl;
    }
    else{
        cout << "something else" << endl;
    }

} 
