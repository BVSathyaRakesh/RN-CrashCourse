/**
 * LESSON 4: MOCKS AND SPIES
 *
 * Learn how to:
 * - Mock functions with jest.fn()
 * - Test function calls with toHaveBeenCalled()
 * - Check call arguments with toHaveBeenCalledWith()
 * - Mock return values
 * - Spy on existing functions
 */

describe("Mock Functions - Basic", () => {
  // 1. Create a mock function
  it("should create and test a mock function", () => {
    const mockFn = jest.fn();
    mockFn("hello");

    // Check if function was called
    expect(mockFn).toHaveBeenCalled();

    // Check how many times it was called
    expect(mockFn).toHaveBeenCalledTimes(1);

    // Check what arguments it was called with
    expect(mockFn).toHaveBeenCalledWith("hello");
  });

  // 2. Mock with return value
  it("should mock function with return value", () => {
    const mockFn = jest.fn().mockReturnValue("mocked result");
    const result = mockFn();

    expect(result).toBe("mocked result");
    expect(mockFn).toHaveBeenCalled();
  });

  // 3. Mock with multiple return values (on different calls)
  it("should return different values on multiple calls", () => {
    const mockFn = jest
      .fn()
      .mockReturnValueOnce("first")
      .mockReturnValueOnce("second")
      .mockReturnValue("default");

    expect(mockFn()).toBe("first");
    expect(mockFn()).toBe("second");
    expect(mockFn()).toBe("default");
    expect(mockFn()).toBe("default");
  });

  // 4. Mock that throws an error
  it("should mock function that throws", () => {
    const mockFn = jest.fn().mockImplementation(() => {
      throw new Error("Mocked error");
    });

    expect(() => mockFn()).toThrow("Mocked error");
  });
});

describe("Mock Functions - Advanced", () => {
  // Function that uses a callback
  const processArray = (
    arr: number[],
    callback: (item: number) => number
  ): number[] => {
    return arr.map(callback);
  };

  // 1. Test callback usage
  it("should call callback for each array item", () => {
    const mockCallback = jest.fn((x: number) => x * 2);
    const result = processArray([1, 2, 3], mockCallback);

    expect(mockCallback).toHaveBeenCalledTimes(3);
    expect(mockCallback).toHaveBeenNthCalledWith(1, 1);
    expect(mockCallback).toHaveBeenNthCalledWith(2, 2);
    expect(mockCallback).toHaveBeenNthCalledWith(3, 3);
    expect(result).toEqual([2, 4, 6]);
  });

  // 2. Test that mock was not called
  it("should not call callback for empty array", () => {
    const mockCallback = jest.fn();
    processArray([], mockCallback);

    expect(mockCallback).not.toHaveBeenCalled();
  });

  // 3. Get all call arguments
  it("should access all call information", () => {
    const mockFn = jest.fn();
    mockFn("arg1");
    mockFn("arg2", "arg3");

    // Get all calls
    expect(mockFn.mock.calls).toHaveLength(2);
    expect(mockFn.mock.calls[0]).toEqual(["arg1"]);
    expect(mockFn.mock.calls[1]).toEqual(["arg2", "arg3"]);
  });

  // 4. Get return values
  it("should access return values", () => {
    const mockFn = jest
      .fn()
      .mockReturnValueOnce("first result")
      .mockReturnValueOnce("second result");

    mockFn();
    mockFn();

    expect(mockFn.mock.results[0].value).toBe("first result");
    expect(mockFn.mock.results[1].value).toBe("second result");
  });

  // 5. Clear mock between tests
  it("should clear mock", () => {
    const mockFn = jest.fn();
    mockFn("call1");
    mockFn.mockClear();

    expect(mockFn).not.toHaveBeenCalled();
  });

  // 6. Reset mock (clears all mock data)
  it("should reset mock", () => {
    const mockFn = jest.fn(() => "original").mockReturnValue("mocked");
    mockFn.mockReset();

    // After reset, it acts like a regular mock
    expect(mockFn()).toBeUndefined();
  });

  // 7. Restore to original implementation
  it("should restore mock to original", () => {
    const original = jest.fn(() => "original");
    const mockFn = jest.fn(original).mockReturnValue("mocked");

    expect(mockFn()).toBe("mocked");

    mockFn.mockRestore();
    // Note: mockRestore() doesn't work here since we didn't spy on an existing function
  });
});

describe("Spying on Existing Functions", () => {
  // Object with methods to spy on
  const calculator = {
    add: (a: number, b: number): number => a + b,
    multiply: (a: number, b: number): number => a * b,
  };

  // 1. Spy on existing method
  it("should spy on existing method", () => {
    const addSpy = jest.spyOn(calculator, "add");

    const result = calculator.add(2, 3);

    expect(result).toBe(5); // Original function works
    expect(addSpy).toHaveBeenCalledWith(2, 3);
    expect(addSpy).toHaveBeenCalledTimes(1);

    addSpy.mockRestore();
  });

  // 2. Spy and mock return value
  it("should spy and override return value", () => {
    const multiplySpy = jest.spyOn(calculator, "multiply").mockReturnValue(100);

    const result = calculator.multiply(2, 3);

    expect(result).toBe(100); // Returns mocked value instead of 6
    expect(multiplySpy).toHaveBeenCalledWith(2, 3);

    multiplySpy.mockRestore();
  });

  // 3. Spy on console methods
  it("should spy on console methods", () => {
    const consoleSpy = jest.spyOn(console, "log").mockImplementation();

    console.log("test message");

    expect(consoleSpy).toHaveBeenCalledWith("test message");
    expect(consoleSpy).toHaveBeenCalledTimes(1);

    consoleSpy.mockRestore();
  });
});

describe("Mock Implementation", () => {
  // 1. Complex mock implementation
  it("should use mockImplementation", () => {
    const mockFn = jest.fn().mockImplementation((x: number) => {
      if (x < 0) throw new Error("Negative number");
      return x * 2;
    });

    expect(mockFn(5)).toBe(10);
    expect(() => mockFn(-1)).toThrow("Negative number");
  });

  // 2. Mock async function
  it("should mock async function", async () => {
    const mockAsyncFn = jest.fn().mockResolvedValue({ id: 1, name: "Test" });

    const result = await mockAsyncFn();

    expect(result).toEqual({ id: 1, name: "Test" });
    expect(mockAsyncFn).toHaveBeenCalled();
  });

  // 3. Mock async function that rejects
  it("should mock async function that rejects", async () => {
    const mockAsyncFn = jest
      .fn()
      .mockRejectedValue(new Error("API error"));

    try {
      await mockAsyncFn();
      fail("Should have thrown");
    } catch (error: any) {
      expect(error.message).toBe("API error");
    }
  });
});
