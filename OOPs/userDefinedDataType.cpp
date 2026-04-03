#include<iostream>
using namespace std;
class Student{
public:
    string name;
    int roll;
    float cgpa;

};
int main(){
    Student s;
    s.name = "Rahim";
    s.roll = 101;
    s.cgpa = 8.5;
    return 0;
}