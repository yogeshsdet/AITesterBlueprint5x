scope = int(input("Enter marks: "))
# Write your solution here

def AScope():
    print("Grade - A")

def BScope():
    print("Grade - B")

def CScope():
    print("Grade - C")

def DScope():
    print("Grade - D")

def FScope():
    print("Grade - F")

if(scope >= 90 and scope <= 100):
    AScope()

if(scope >= 80 and scope <= 89):
    BScope()

if(scope >= 70 and scope <= 79):
    CScope()

if(scope >= 60 and scope <= 69):
    DScope()
if(scope <= 59):
    FScope()
        