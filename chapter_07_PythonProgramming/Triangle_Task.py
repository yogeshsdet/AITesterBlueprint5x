# Write a program that takes three sides of a triangle and classifies it as Equilateral, Isosceles, or Scalene.
"""
Input1
10 10 15

Output1
Isosceles

Input2
5 5 5

Output2
Equilateral

Input - 10,15,20

Scalene

"""
value1 = int(input("Enter value 1: "))
value2 = int(input("Enter value 2: "))
value3 = int(input("Enter value 3: "))
if(value1 == value2 and value2 == value3):
    print("Equilateral")
elif(value1 == value2 or value2 == value3):
    print("Isosceles")
else:
    print("Scalene")
