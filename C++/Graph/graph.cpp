#include<iostream>
#include<unordered_map>
#include<list>

using namespace std;

class Graph{
    public:
    unordered_map<int,list<int>> adj;

    void addEdge(int u,int v,bool direction){
        // direction=0 ->undirected graph
        // direction=0 ->directed graph

        // create an edge from u to v
        adj[u].push_back(v);

        // if undirected
        if(direction==0){
            adj[v].push_back(u);    
        }
    }

    void printAdjList(){
        for(auto i:adj){
            cout << i.first << "->";
            for(auto j:i.second){
                cout<< j << ", ";
            }
            cout << endl;
        }
            cout << endl;

    }
    
};

int main(){
    int n;
    cout<< "Enter the number of Nodes: ";
    cin >>n;
    cout<<endl;
    int m;
    cout<< "Enter the number of Edges: ";
    cin >>m;

    Graph g;
    for (int i = 0; i < m; i++)
    {
        int u,v;
        cin>>u>>v;
        // making undirected
        g.addEdge(u,v,0);
    }

    g.printAdjList();
    
return 0;
}