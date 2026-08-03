/**
 * LESSON 2: TESTING ERRORS AND EXCEPTIONS
 *
 * Learn how to test:
 * - Functions that throw errors
 * - toThrow() matcher
 * - Specific error types and messages
 */

describe("Error Handling Tests", () => {
  // Function that throws an error
  const validateEmail = (email: string): boolean => {
    if (!email.includes("@")) {
      throw new Error("Invalid email: must contain @");
    }
    return true;
  };

  const parseJSON = (jsonString: string): object => {
    return JSON.parse(jsonString);
  };

  // 1. Test that a function throws an error
  it("should throw an error for invalid email", () => {
    expect(() => validateEmail("notanemail")).toThrow();
  });

  // 2. Test for specific error message
  it("should throw error with specific message", () => {
    expect(() => validateEmail("notanemail")).toThrow(
      "Invalid email: must contain @"
    );
  });

  // 3. Test that a function does NOT throw
  it("should not throw for valid email", () => {
    expect(() => validateEmail("test@example.com")).not.toThrow();
  });

  // 4. Test for specific error type
  it("should throw SyntaxError for invalid JSON", () => {
    expect(() => parseJSON("not valid json")).toThrow(SyntaxError);
  });

  // 5. Custom error handling
  class ValidationError extends Error {
    constructor(message: string) {
      super(message);
      this.name = "ValidationError";
    }
  }

  const validateAge = (age: number): boolean => {
    if (age < 0 || age > 150) {
      throw new ValidationError("Age must be between 0 and 150");
    }
    return true;
  };

  it("should throw custom ValidationError", () => {
    expect(() => validateAge(-5)).toThrow(ValidationError);
    expect(() => validateAge(200)).toThrow("Age must be between 0 and 150");
  });

  // 6. Testing with try-catch pattern
  it("should handle error with try-catch", () => {
    try {
      validateEmail("invalid");
      fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toContain("Invalid email");
    }
  });
});

describe("Validation Functions", () => {
  const validatePassword = (password: string): boolean => {
    if (password.length < 8) {
      throw new Error("Password must be at least 8 characters");
    }
    if (!/[A-Z]/.test(password)) {
      throw new Error("Password must contain uppercase letter");
    }
    if (!/[0-9]/.test(password)) {
      throw new Error("Password must contain number");
    }
    return true;
  };

  it("should throw for short password", () => {
    expect(() => validatePassword("short")).toThrow(
      "Password must be at least 8 characters"
    );
  });

  it("should throw for missing uppercase", () => {
    expect(() => validatePassword("password123")).toThrow(
      "Password must contain uppercase letter"
    );
  });

  it("should throw for missing number", () => {
    expect(() => validatePassword("Password")).toThrow(
      "Password must contain number"
    );
  });

  it("should accept valid password", () => {
    expect(() => validatePassword("ValidPass123")).not.toThrow();
  });
});
