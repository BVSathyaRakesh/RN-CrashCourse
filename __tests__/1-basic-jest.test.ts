/**
 * LESSON 1: BASIC JEST CONCEPTS
 *
 * This file teaches the fundamentals of Jest testing:
 * - describe() - groups related tests
 * - it() - creates a single test
 * - expect() - assertion library
 * - Matchers - ways to compare values
 */

describe("Basic Jest Concepts", () => {
  // 1. Simple equality test
  it("should test basic equality with toBe()", () => {
    const result = 2 + 2;
    expect(result).toBe(4); // Checks exact value (===)
  });

  // 2. Testing with toEqual() - for objects
  it("should test object equality with toEqual()", () => {
    const user = { name: "John", age: 30 };
    expect(user).toEqual({ name: "John", age: 30 });
  });

  // 3. Testing truthiness
  it("should test truthiness values", () => {
    expect(true).toBeTruthy();
    expect(false).toBeFalsy();
    expect(undefined).toBeUndefined();
    expect("hello").toBeDefined();
    expect(null).toBeNull();
  });

  // 4. Testing strings
  it("should test string matching", () => {
    const text = "Hello World";
    expect(text).toContain("World");
    expect(text).toMatch(/World/);
  });

  // 5. Testing arrays
  it("should test arrays", () => {
    const fruits = ["apple", "banana", "orange"];
    expect(fruits).toContain("banana");
    expect(fruits).toHaveLength(3);
  });

  // 6. Testing numbers
  it("should test number comparisons", () => {
    expect(5).toBeGreaterThan(3);
    expect(5).toBeGreaterThanOrEqual(5);
    expect(3).toBeLessThan(5);
  });

  // 7. Testing that something is NOT true
  it("should test negation with not", () => {
    expect(5).not.toBe(3);
    expect([1, 2, 3]).not.toContain(5);
  });
});

describe("Testing Function Behavior", () => {
  // Function to test
  const add = (a: number, b: number): number => a + b;
  const greet = (name: string): string => `Hello, ${name}!`;
  const isEven = (n: number): boolean => n % 2 === 0;

  it("should test function return values", () => {
    expect(add(2, 3)).toBe(5);
    expect(add(-1, 1)).toBe(0);
  });

  it("should test string-returning functions", () => {
    expect(greet("Alice")).toBe("Hello, Alice!");
    expect(greet("Bob")).toContain("Bob");
  });

  it("should test boolean-returning functions", () => {
    expect(isEven(4)).toBe(true);
    expect(isEven(5)).toBe(false);
  });
});

describe("Testing Edge Cases", () => {
  const divide = (a: number, b: number): number => a / b;

  it("should handle normal division", () => {
    expect(divide(10, 2)).toBe(5);
  });

  it("should handle division by zero", () => {
    expect(divide(10, 0)).toBe(Infinity);
  });

  it("should handle negative numbers", () => {
    expect(divide(-10, 2)).toBe(-5);
    expect(divide(10, -2)).toBe(-5);
  });

  it("should handle decimals", () => {
    expect(divide(5, 2)).toBeCloseTo(2.5);
  });
});
