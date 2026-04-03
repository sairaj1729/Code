class bike:
    # name=""
    # gear=0
    count=0
    def __init__(self,name,gear):
        
        self.name=name
        self.gear=gear
        bike.count+=1
    
            

bike1=bike("Mountain Bike",11)
# bike1.name="Mountain Bike"
# bike1.gear=11

print(f"Name: {bike1.name} ,Gears: {bike1.gear}")
bike2=bike("Hero",8)
# bike2.name="Hero"
# bike2.gear=8
# del bike2.gear
# del bike2

print(f"Name: {bike2.name} ,Gears: {bike2.gear}")
# print(bike.count)

