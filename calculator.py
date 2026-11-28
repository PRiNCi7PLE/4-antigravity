"""Simple command-line calculator with basic arithmetic operations."""


def add(a: float, b: float) -> float:
    """Return the sum of a and b."""
    return a + b


def subtract(a: float, b: float) -> float:
    """Return the difference between a and b."""
    return a - b


def multiply(a: float, b: float) -> float:
    """Return the product of a and b."""
    return a * b


def divide(a: float, b: float) -> float:
    """Return the quotient of a divided by b, raising ValueError on zero division."""
    if b == 0:
        raise ValueError("0으로 나눌 수 없습니다.")
    return a / b


def main() -> None:
    """Run sample calculations to demonstrate each operation."""
    x, y = 10, 5
    print(f"{x} + {y} = {add(x, y)}")
    print(f"{x} - {y} = {subtract(x, y)}")
    print(f"{x} * {y} = {multiply(x, y)}")
    print(f"{x} / {y} = {divide(x, y)}")


if __name__ == "__main__":
    main()
