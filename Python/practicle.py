# def is_palindrome(s):
#     s = s.lower().replace(" ", "")  # Convert to lowercase and remove spaces
#     return s == s[::-1]             # Check if the string is equal to its reverse

# # Test the function
# string = input("Enter a string: ")
# if is_palindrome(string):
#     print("It's a palindrome!")
# else:
#     print("It's not a palindrome.")


# def find_max_min_and_sum(lst):
#     if not lst:
#         return None, None, 0
    
#     max_element = max(lst)
#     min_element = min(lst)
#     total_sum = sum(lst)
    
#     return max_element, min_element, total_sum

# # Test the function
# numbers = [int(x) for x in input("Enter numbers separated by space: ").split()]
# max_num, min_num, total = find_max_min_and_sum(numbers)
# print(f"Maximum element: {max_num}")
# print(f"Minimum element: {min_num}")
# print(f"Sum of all elements: {total}")

# import numpy as np

# # Define two arrays of different dimensions
# array1 = np.array([[1, 2], [3, 4]])
# array2 = np.array([5, 6])

# # Calculate the dot product
# dot_product = np.dot(array1, array2)

# print("Dot product of the two arrays:")
# print(dot_product)


# n=45
# sum=0
# for i in range(1,46):
#     if n%i==0:
#         print(i,end=" ")
#         sum +=i
# print()    
# print(sum)

# seconds = int(input("Enter seconds: "))

# hours = seconds // 3600
# seconds %= 3600

# minutes = seconds // 60
# seconds %= 60

# print("Hours:", hours)
# print("Minutes:", minutes)
# print("Seconds:", seconds)

# class HealthData:
#     def __init__(self, name, age, weight, height):
#         self.name = name
#         self.age = age
#         self.weight = weight
#         self.height = height
        
#     def calculate_bmi(self):
#         height_in_meters = self.height / 100  # Converting height from cm to meters
#         bmi = self.weight / (height_in_meters ** 2)
#         return bmi

# # Example usage:
# name = input("Enter your name: ")
# age = int(input("Enter your age: "))
# weight = float(input("Enter your weight in kg: "))
# height = float(input("Enter your height in cm: "))

# user_data = HealthData(name, age, weight, height)
# bmi = user_data.calculate_bmi()

# print(f"Hello {user_data.name},")
# print(f"Your BMI is: {bmi:.2f}")


# def get_distinct_elements(input_list):
#     distinct_list = []
#     for num in input_list:
#         if num not in distinct_list:
#             distinct_list.append(num)
#     return distinct_list

# # Test the function
# numbers = [1, 2, 3, 4, 2, 3, 5, 6, 6]
# print("Original list:", numbers)
# print("List with distinct elements:", get_distinct_elements(numbers))

# import re
# def remove_special_characters(s):
#     return re.sub(r'[^A-Za-z0-9\s]', '', s)
# # Example usage:
# text = "Hello! How are you? #Excited" 
# print(remove_special_characters(text)) 


# import math

# def lcm(x, y):
#     gcd = math.gcd(x, y)
#     lcm = (x * y) // gcd
#     return lcm

# # Example usage:
# num1 = 12
# num2 = 15

# print("LCM of", num1, "and", num2, ":", lcm(num1, num2))

# # import numpy as np
# import numpy as np
# array = np.random.rand(3, 3, 3) 
# array_sum = np.sum(array) 
# print(array_sum)


# class MyNumber:
#     def __init__(self, value):
#         self.value = value

#     def __add__(self, other):
#         return self.value + other.value

#     def __sub__(self, other):
#         return self.value - other.value

# # Example usage:
# num1 = MyNumber(5)
# num2 = MyNumber(3)

# print(num1 + MyNumber(2))  # Output: 7
# print(num2 - MyNumber(1))  # Output: 2


# import pandas as pd

# # Write CSV
# data = {'Name': ['Alice', 'Bob', 'Charlie'],
#         'Age': [25, 30, 35]}
# df = pd.DataFrame(data)
# df.to_csv('sample.csv', index=False)  # Write DataFrame to CSV file without index

# # Read CSV
# df_read = pd.read_csv('sample.csv')  # Read CSV file into DataFrame
# print(df_read)


# def remove_special_characters(s):
#     clean_string = ''
#     for char in s:
#         if char.isalnum() or char.isspace():
#             clean_string += char
#     return clean_string

# # Example usage:
# text = "Hello! How are you? 123#"
# print(remove_special_characters(text))  # Output: Hello How are you 123






