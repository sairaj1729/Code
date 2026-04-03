#include<iostream>
using namespace std;

class Human{
    public:
        int height;
        int weight;
        int age;

    public:
        // getters
        int getHeight(){
            return height;
        }    
        int getWeight(){
            return weight;
        }    
        int getAge(){
            return age;
        }    
        // setters
        void setHeight(int height){
            this->height=height;
        }
        void setWeight(int weight){
            this->weight=weight;
        }
        void setAge(int age){
            this->age=age;
        }
};
int main(){

return 0;
}