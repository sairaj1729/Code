class student:
    def __init__(self,name):
        self.name=name 
        
        
    def marks(p,c,m):
        print(f"chem: {c}, maths: {m}")
          
    def avg(p,c,m):
        avg=(c+m)/3;    
        print(avg)

s1=student("Krishna")
s1.marks(34,45)    
s1.avg(34,45)    
 