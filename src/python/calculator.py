"""
Sample Calculator Module
Demonstrates basic Python programming concepts including classes, methods, and error handling.
"""

import math
from typing import Union, List


class Calculator:
    """A simple calculator class with basic mathematical operations."""
    
    def __init__(self):
        self.history: List[str] = []
    
    def add(self, a: Union[int, float], b: Union[int, float]) -> Union[int, float]:
        """Add two numbers and log the operation."""
        result = a + b
        operation = f"{a} + {b} = {result}"
        self.history.append(operation)
        return result
    
    def subtract(self, a: Union[int, float], b: Union[int, float]) -> Union[int, float]:
        """Subtract two numbers and log the operation."""
        result = a - b
        operation = f"{a} - {b} = {result}"
        self.history.append(operation)
        return result
    
    def multiply(self, a: Union[int, float], b: Union[int, float]) -> Union[int, float]:
        """Multiply two numbers and log the operation."""
        result = a * b
        operation = f"{a} * {b} = {result}"
        self.history.append(operation)
        return result
    
    def divide(self, a: Union[int, float], b: Union[int, float]) -> Union[int, float]:
        """Divide two numbers and log the operation."""
        if b == 0:
            raise ValueError("Cannot divide by zero")
        result = a / b
        operation = f"{a} / {b} = {result}"
        self.history.append(operation)
        return result
    
    def power(self, base: Union[int, float], exponent: Union[int, float]) -> Union[int, float]:
        """Raise base to the power of exponent."""
        result = math.pow(base, exponent)
        operation = f"{base} ^ {exponent} = {result}"
        self.history.append(operation)
        return result
    
    def get_history(self) -> List[str]:
        """Return the calculation history."""
        return self.history.copy()
    
    def clear_history(self) -> None:
        """Clear the calculation history."""
        self.history.clear()


def main():
    """Demo function showing calculator usage."""
    calc = Calculator()
    
    print("Calculator Demo")
    print("=" * 20)
    
    # Perform some calculations
    print(f"5 + 3 = {calc.add(5, 3)}")
    print(f"10 - 4 = {calc.subtract(10, 4)}")
    print(f"6 * 7 = {calc.multiply(6, 7)}")
    print(f"15 / 3 = {calc.divide(15, 3)}")
    print(f"2 ^ 8 = {calc.power(2, 8)}")
    
    print("\nCalculation History:")
    for operation in calc.get_history():
        print(f"  {operation}")


if __name__ == "__main__":
    main()

