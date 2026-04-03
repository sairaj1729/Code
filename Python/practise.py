s="Hello, World!"
print(s)
# print(s[-5:-2])
# print(s.strip())
# print(s.replace("o","J"))

# print(s.format(23))
# quantity = 3
# itemno = 567
# price = 49.95
# myorder = "I want {} pieces of item {} for {} dollars."
# print(myorder.format(quantity, itemno, price))

# my_list = ['p','r','o','g','r','a','m']

# print(my_list[2:5])

# print(my_list[3:])

# print(my_list[:])

# negative indexing example

# list = [1,2,3,4,5]

# print(list[-1])

# print(list[-3:])

# print(list[:-1])

# print(list[-3:-1])

# numbers = [1, 3, 5]

# even_numbers = [5, 6, 8]

# # add elements of even_numbers to the numbers list

# numbers.extend(even_numbers)

# print("List after append:", numbers)

# List = [2.3, 4.445, 3, 5.33, 1.054, 2.5]

# print(List.pop())

# list1 = [12, 14, 16, 18, 20]

# # repetition operator *

# l = list1 * 2

# print(l)
# list = [ 50, 786 , 2.23, 55.8, 70.2, 50, 2, 786 ]

# print("min value is", min(list))

# print("max value is", max(list))

# list.reverse()

# print(list)

# Tuple1 = ('car', 'bike')

# print("\nTuple with the use of String: ")

# print(Tuple1)

# list1 = [1, 2, 4, 5, 6]

# print("\nTuple using List: ")

# print(tuple(list1))

# Tuple1 = (0, 1, 2, 3)

# Tuple2 = ('python', 'java')

# Tuple3 = (Tuple1, Tuple2)

# print("\nTuple with nested tuples: ")

# print(Tuple3)

# Days1 = {"Monday", "Tuesday", "Wednesday", "Thursday", "Sunday"}

# Days2 = {"Friday", "Saturday", "Sunday"}

# print(Days1.union(Days2))

# Employee={"Name":"Dev", "Age":20, "salary":65000, "Company":"WIPRO"}

# print("Name: ",Employee["Name"])

# print("Age: ",Employee["Age"])

# print("Salary: ", Employee["salary"])

# print("Company: ",Employee["Company"])

# var = { "Germany": "Berlin", "Canada": "Ottawa"}

# # delete item having "Germany" key

# del var["Germany"]

# print(var)

# dictionary methods

# dict = {1: "Hcl", 2: "WIPRO", 3: "Facebook", 4: "Amazon", 5:"Flipkart"}

# # popitem() method

# dict.popitem()

# print(dict)

# for loop to print all the keys of a dictionary

# Employee = {"Name": "John", "Age": 29, "salary":25000,"Company":"WIPRO"}

# for x in Employee:

#     print(x, ":" , Employee[x])

# #for loop to print all the values of the dictionary



# for x in Employee:

#     print(Employee[x])

# Dictionary Methods:

# dict = {1: "Hcl", 2: "WIPRO", 3: "Facebook", 4: "Amazon", 5: "Flipkart"}

# print(dict.values())

# dict = {1: "Hcl", 2: "WIPRO", 3: "Facebook", 4: "Amazon", 5: "Flipkart"}

# print(dict.items())

# dict = {1: "Hcl", 2: "WIPRO", 3: "Facebook", 4: "Amazon", 5: "Flipkart"}

# print(dict.keys())

# dict = {1: "Hcl", 2: "WIPRO", 3: "Facebook", 4: "Amazon", 5: "Flipkart"}

# print(dict.get(3) )

# print(dict.get(6))

# print(dict.get(6, "not available"))

# dict = {}

# dict['one'] = "This is one"

# dict[2] = "This is two"

# tinydict = {'name': 'john','code':6734, 'dept': 'sales'}

# print (dict['one'])

# print (dict[2])

# print (dict)

# print (tinydict)

# print (tinydict.keys())

# print (tinydict.values())

i = 10

print(True) if i < 15 else print(False)