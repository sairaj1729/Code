for i in range(0,6):
    for k in range(0,6-i):
        print("",end=" ")
    count=1
    for j in range(0,i):
        print(count,end=" ")
        count=count+1
    print()    
