#!/usr/bin/env python3
"""
Advanced Professional Calculator Application
Supports comprehensive mathematical operations and functions
"""

import math
import statistics

def add(x, y):
    """Add two numbers"""
    return x + y

def subtract(x, y):
    """Subtract two numbers"""
    return x - y

def multiply(x, y):
    """Multiply two numbers"""
    return x * y

def divide(x, y):
    """Divide two numbers"""
    if y == 0:
        return "Error: Division by zero!"
    return x / y

def modulus(x, y):
    """Get remainder of division"""
    if y == 0:
        return "Error: Division by zero!"
    return x % y

def power(x, y):
    """Raise x to the power of y"""
    try:
        return x ** y
    except:
        return "Error: Invalid operation!"


def sine(x, is_degrees=True):
    """Calculate sine of x (degrees or radians)"""
    x = math.radians(x) if is_degrees else x
    return math.sin(x)

def cosine(x, is_degrees=True):
    """Calculate cosine of x (degrees or radians)"""
    x = math.radians(x) if is_degrees else x
    return math.cos(x)

def tangent(x, is_degrees=True):
    """Calculate tangent of x (degrees or radians)"""
    x = math.radians(x) if is_degrees else x
    return math.tan(x)

def arcsine(x):
    """Calculate arcsine of x (result in degrees)"""
    if x < -1 or x > 1:
        return "Error: Input must be between -1 and 1!"
    return math.degrees(math.asin(x))

def arccosine(x):
    """Calculate arccosine of x (result in degrees)"""
    if x < -1 or x > 1:
        return "Error: Input must be between -1 and 1!"
    return math.degrees(math.acos(x))

def arctangent(x):
    """Calculate arctangent of x (result in degrees)"""
    return math.degrees(math.atan(x))

def logarithm(x, base=10):
    """Calculate logarithm of x with given base"""
    if x <= 0:
        return "Error: Logarithm of non-positive number!"
    if base <= 0 or base == 1:
        return "Error: Invalid base!"
    return math.log(x, base)

def natural_log(x):
    """Calculate natural logarithm (ln) of x"""
    if x <= 0:
        return "Error: Logarithm of non-positive number!"
    return math.log(x)

def exponential(x):
    """Calculate e^x"""
    return math.exp(x)

def square_root(x):
    """Calculate square root of x"""
    if x < 0:
        return "Error: Cannot calculate square root of negative number!"
    return math.sqrt(x)

def cube_root(x):
    """Calculate cube root of x"""
    if x >= 0:
        return x ** (1/3)
    else:
        return -((-x) ** (1/3))

def nth_root(x, n):
    """Calculate nth root of x"""
    if n == 0:
        return "Error: n cannot be zero!"
    if x < 0 and n % 2 == 0:
        return "Error: Cannot calculate even root of negative number!"
    if x >= 0:
        return x ** (1/n)
    else:
        return -((-x) ** (1/n))

def factorial(x):
    """Calculate factorial of x"""
    if x < 0:
        return "Error: Factorial of negative number!"
    if x != int(x):
        return "Error: Factorial requires integer input!"
    try:
        return math.factorial(int(x))
    except:
        return "Error: Number too large!"

def absolute_value(x):
    """Calculate absolute value of x"""
    return abs(x)

def reciprocal(x):
    """Calculate reciprocal (1/x)"""
    if x == 0:
        return "Error: Division by zero!"
    return 1 / x

def percentage_of(x, y):
    """Calculate x% of y"""
    return (x / 100) * y

def percentage_change(old, new):
    """Calculate percentage change from old to new"""
    if old == 0:
        return "Error: Cannot calculate percentage change from zero!"
    return ((new - old) / old) * 100

def round_number(x, decimals=0):
    """Round x to specified decimal places"""
    return round(x, int(decimals))

def floor_value(x):
    """Round down to nearest integer"""
    return math.floor(x)

def ceil_value(x):
    """Round up to nearest integer"""
    return math.ceil(x)

def mean_value(numbers):
    """Calculate mean (average) of numbers"""
    if not numbers:
        return "Error: Empty list!"
    return statistics.mean(numbers)

def median_value(numbers):
    """Calculate median of numbers"""
    if not numbers:
        return "Error: Empty list!"
    return statistics.median(numbers)

def standard_deviation(numbers):
    """Calculate standard deviation of numbers"""
    if len(numbers) < 2:
        return "Error: Need at least 2 numbers!"
    return statistics.stdev(numbers)

def sum_values(numbers):
    """Calculate sum of numbers"""
    if not numbers:
        return "Error: Empty list!"
    return sum(numbers)

def product_values(numbers):
    """Calculate product of numbers"""
    if not numbers:
        return "Error: Empty list!"
    result = 1
    for num in numbers:
        result *= num
    return result

def display_main_menu():
    """Display the main calculator menu"""
    print("\n" + "="*50)
    print("     ADVANCED PROFESSIONAL CALCULATOR")
    print("="*50)
    print("BASIC OPERATIONS:")
    print("  1. Addition       (+)")
    print("  2. Subtraction    (-)")
    print("  3. Multiplication (*)")
    print("  4. Division       (/)")
    print("  5. Modulus        (%)")
    print("  6. Power          (**)")
    print("\nTRIGONOMETRIC FUNCTIONS:")
    print("  7. Sine           (sin)")
    print("  8. Cosine         (cos)")
    print("  9. Tangent        (tan)")
    print("  10. Arcsine       (arcsin)")
    print("  11. Arccosine     (arccos)")
    print("  12. Arctangent    (arctan)")
    print("\nLOGARITHMIC & EXPONENTIAL:")
    print("  13. Logarithm     (log)")
    print("  14. Natural Log   (ln)")
    print("  15. Exponential   (e^x)")
    print("\nROOT & POWER:")
    print("  16. Square Root   (√x)")
    print("  17. Cube Root     (∛x)")
    print("  18. Nth Root      (ⁿ√x)")
    print("\nSPECIAL FUNCTIONS:")
    print("  19. Factorial     (x!)")
    print("  20. Absolute Value (|x|)")
    print("  21. Reciprocal    (1/x)")
    print("  22. Percentage Of (x% of y)")
    print("  23. % Change      (percentage change)")
    print("\nROUNDING:")
    print("  24. Round         (to decimals)")
    print("  25. Floor         (round down)")
    print("  26. Ceiling       (round up)")
    print("\nSTATISTICAL:")
    print("  27. Mean          (average)")
    print("  28. Median")
    print("  29. Std Deviation")
    print("  30. Sum           (sum of numbers)")
    print("  31. Product       (product of numbers)")
    print("\n  0. Exit")
    print("="*50)

def main():
    """Main calculator loop"""
    print("\n" + "="*50)
    print("Welcome to Advanced Professional Calculator!")
    print("="*50)
    
    while True:
        display_main_menu()
        choice = input("\nEnter operation (0-31): ").strip()
        
        if choice == '0':
            print("\nThank you for using Advanced Calculator. Goodbye!")
            break
        
        try:
            if choice in ['1', '2', '3', '4', '5', '6']:
                num1 = float(input("Enter first number: "))
                num2 = float(input("Enter second number: "))
                
                results = {
                    '1': (f"{num1} + {num2}", add(num1, num2)),
                    '2': (f"{num1} - {num2}", subtract(num1, num2)),
                    '3': (f"{num1} × {num2}", multiply(num1, num2)),
                    '4': (f"{num1} ÷ {num2}", divide(num1, num2)),
                    '5': (f"{num1} % {num2}", modulus(num1, num2)),
                    '6': (f"{num1} ^ {num2}", power(num1, num2)),
                }
                
                expr, result = results[choice]
                print(f"\n➜ {expr} = {result}\n")
            
            elif choice in ['7', '8', '9', '10', '11', '12']:
                angle = float(input("Enter angle (in degrees): "))
                
                results = {
                    '7': (f"sin({angle}°)", sine(angle)),
                    '8': (f"cos({angle}°)", cosine(angle)),
                    '9': (f"tan({angle}°)", tangent(angle)),
                    '10': (f"arcsin({angle})", arcsine(angle)),
                    '11': (f"arccos({angle})", arccosine(angle)),
                    '12': (f"arctan({angle})", arctangent(angle)),
                }
                
                expr, result = results[choice]
                if isinstance(result, str):
                    print(f"\n✗ {result}\n")
                else:
                    print(f"\n➜ {expr} = {result}\n")
            
            elif choice == '13':
                num = float(input("Enter number: "))
                base = float(input("Enter base (default 10): ") or "10")
                result = logarithm(num, base)
                if isinstance(result, str):
                    print(f"\n✗ {result}\n")
                else:
                    print(f"\n➜ log_{base}({num}) = {result}\n")
            
            elif choice == '14':
                num = float(input("Enter number: "))
                result = natural_log(num)
                if isinstance(result, str):
                    print(f"\n✗ {result}\n")
                else:
                    print(f"\n➜ ln({num}) = {result}\n")
            
            elif choice == '15':
                num = float(input("Enter exponent: "))
                result = exponential(num)
                print(f"\n➜ e^{num} = {result}\n")
            
            elif choice == '16':
                num = float(input("Enter number: "))
                result = square_root(num)
                if isinstance(result, str):
                    print(f"\n✗ {result}\n")
                else:
                    print(f"\n➜ √{num} = {result}\n")
            
            elif choice == '17':
                num = float(input("Enter number: "))
                result = cube_root(num)
                print(f"\n➜ ∛{num} = {result}\n")
            
            elif choice == '18':
                num = float(input("Enter number: "))
                n = float(input("Enter n (for nth root): "))
                result = nth_root(num, n)
                if isinstance(result, str):
                    print(f"\n✗ {result}\n")
                else:
                    print(f"\n➜ ⁿ√{num} (n={n}) = {result}\n")
            
            elif choice == '19':
                num = float(input("Enter number: "))
                result = factorial(num)
                if isinstance(result, str):
                    print(f"\n✗ {result}\n")
                else:
                    print(f"\n➜ {num}! = {result}\n")
            
            elif choice == '20':
                num = float(input("Enter number: "))
                result = absolute_value(num)
                print(f"\n➜ |{num}| = {result}\n")
            
            elif choice == '21':
                num = float(input("Enter number: "))
                result = reciprocal(num)
                if isinstance(result, str):
                    print(f"\n✗ {result}\n")
                else:
                    print(f"\n➜ 1/{num} = {result}\n")
            
            elif choice == '22':
                percent = float(input("Enter percentage: "))
                value = float(input("Enter value: "))
                result = percentage_of(percent, value)
                print(f"\n➜ {percent}% of {value} = {result}\n")
            
            elif choice == '23':
                old = float(input("Enter old value: "))
                new = float(input("Enter new value: "))
                result = percentage_change(old, new)
                if isinstance(result, str):
                    print(f"\n✗ {result}\n")
                else:
                    print(f"\n➜ Percentage change: {result}%\n")
            
            elif choice == '24':
                num = float(input("Enter number: "))
                decimals = int(input("Enter decimal places: "))
                result = round_number(num, decimals)
                print(f"\n➜ Round({num}, {decimals}) = {result}\n")
            
            elif choice == '25':
                num = float(input("Enter number: "))
                result = floor_value(num)
                print(f"\n➜ floor({num}) = {result}\n")
            
            elif choice == '26':
                num = float(input("Enter number: "))
                result = ceil_value(num)
                print(f"\n➜ ceil({num}) = {result}\n")
            
            elif choice in ['27', '28', '29', '30', '31']:
                print("Enter numbers separated by spaces (or press Enter to finish):")
                numbers_input = input("Enter numbers: ").strip()
                
                if not numbers_input:
                    print("\n✗ Error: No numbers entered!\n")
                    continue
                
                try:
                    numbers = [float(x) for x in numbers_input.split()]
                except ValueError:
                    print("\n✗ Error: Invalid number format!\n")
                    continue
                
                results = {
                    '27': (f"Mean of {numbers}", mean_value(numbers)),
                    '28': (f"Median of {numbers}", median_value(numbers)),
                    '29': (f"Std Dev of {numbers}", standard_deviation(numbers)),
                    '30': (f"Sum of {numbers}", sum_values(numbers)),
                    '31': (f"Product of {numbers}", product_values(numbers)),
                }
                
                expr, result = results[choice]
                if isinstance(result, str):
                    print(f"\n✗ {result}\n")
                else:
                    print(f"\n➜ {expr} = {result}\n")
            
            else:
                print("\n✗ Invalid choice! Please enter a number between 0 and 31.\n")
                
        except ValueError:
            print("\n✗ Error: Please enter valid numbers!\n")
        except Exception as e:
            print(f"\n✗ Error: {str(e)}\n")

if __name__ == "__main__":
    main()
