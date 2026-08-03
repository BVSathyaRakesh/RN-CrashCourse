# Jest Testing Guide - Complete Course

This directory contains a comprehensive guide to learning Jest testing framework, progressing from basic to advanced concepts. Each test file builds on previous concepts.

## 📚 Test Files Overview

### 1. **1-basic-jest.test.ts** - Foundations
Learn the absolute basics of Jest:
- `describe()` - Organize tests into groups
- `it()` / `test()` - Create individual tests
- `expect()` - Make assertions
- Basic matchers: `toBe()`, `toEqual()`, `toContain()`

**Key Concepts:**
```javascript
it("should test equality", () => {
  expect(2 + 2).toBe(4);
});
```

**Common Matchers:**
- `toBe()` - Strict equality (===)
- `toEqual()` - Deep equality (for objects/arrays)
- `toContain()` - Array/string contains value
- `toHaveLength()` - Array/string length
- `toBeTruthy()` / `toBeFalsy()` - Truthiness
- `toBeGreaterThan()` / `toBeLessThan()` - Number comparisons

---

### 2. **2-error-handling.test.ts** - Testing Exceptions
Learn to test error scenarios:
- `toThrow()` - Function throws an error
- `toThrow("message")` - Specific error message
- `toThrow(ErrorType)` - Specific error type
- `not.toThrow()` - Function doesn't throw

**Key Patterns:**
```javascript
// Test that function throws
expect(() => validateEmail("invalid")).toThrow();

// Test specific error message
expect(() => validateEmail("invalid")).toThrow("Invalid email");

// Test error type
expect(() => parseJSON("bad")).toThrow(SyntaxError);
```

**Why It Matters:**
Error handling is crucial for production code. Always test both success and failure paths.

---

### 3. **3-async-testing.test.ts** - Async Code
Learn to test Promises and async/await:
- `.resolves` - Test Promise resolution
- `.rejects` - Test Promise rejection
- `async/await` patterns
- Timeout handling

**Key Patterns:**
```javascript
// Using resolves/rejects
expect(fetchUser(1)).resolves.toEqual({ id: 1, name: "User 1" });
expect(fetchUser(-1)).rejects.toThrow("Invalid ID");

// Using async/await
it("should fetch data", async () => {
  const user = await fetchUser(1);
  expect(user.id).toBe(1);
});

// Handle errors in async
try {
  await fetchUser(-1);
  fail("Should have thrown");
} catch (error) {
  expect(error.message).toBe("Invalid ID");
}
```

**Common Issues:**
- Forgetting to return Promise from test
- Not using `async` keyword
- Forgetting to await async operations
- Default timeout is 5000ms (increase with 3rd parameter)

---

### 4. **4-mocks-and-spies.test.ts** - Mocks & Spies
Learn to mock functions and track calls:
- `jest.fn()` - Create mock function
- `toHaveBeenCalled()` - Track function calls
- `toHaveBeenCalledWith()` - Check arguments
- `toHaveBeenCalledTimes()` - Verify call count
- `jest.spyOn()` - Spy on existing functions
- `mockReturnValue()` / `mockResolvedValue()` - Set return values

**Key Patterns:**
```javascript
// Create and test mock
const mockFn = jest.fn();
mockFn("arg1");
expect(mockFn).toHaveBeenCalledWith("arg1");
expect(mockFn).toHaveBeenCalledTimes(1);

// Mock with return value
const mockFn = jest.fn().mockReturnValue("result");
expect(mockFn()).toBe("result");

// Mock different values on each call
const mockFn = jest
  .fn()
  .mockReturnValueOnce("first")
  .mockReturnValueOnce("second")
  .mockReturnValue("default");

// Spy on existing function
const spy = jest.spyOn(Math, "max");
Math.max(1, 2, 3);
expect(spy).toHaveBeenCalledWith(1, 2, 3);
spy.mockRestore();

// Mock async function
const mockAsync = jest.fn().mockResolvedValue({ data: "result" });
const result = await mockAsync();
```

**When to Use Mocks:**
- Testing functions that call other functions
- Testing callbacks and event handlers
- Avoiding external API calls
- Testing that functions are called with correct arguments
- Simulating different return values

---

### 5. **5-hooks-and-lifecycle.test.ts** - Test Lifecycle
Learn to use Jest hooks for setup/teardown:
- `beforeAll()` - Run once before all tests
- `beforeEach()` - Run before each test
- `afterEach()` - Run after each test
- `afterAll()` - Run once after all tests
- Nested describe blocks with cascading hooks

**Key Patterns:**
```javascript
describe("Feature X", () => {
  let testData;

  beforeAll(() => {
    // Initialize expensive setup once
    testData = setupDatabase();
  });

  beforeEach(() => {
    // Reset state before each test
    testData.clear();
  });

  afterEach(() => {
    // Cleanup after each test
    jest.clearAllMocks();
  });

  afterAll(() => {
    // Final cleanup
    testData.disconnect();
  });

  it("should do something", () => {
    expect(testData).toBeDefined();
  });
});
```

**Execution Order (per test):**
1. `beforeAll` (once at start)
2. `beforeEach` (before this test)
3. **Test runs**
4. `afterEach` (after this test)
5. `afterAll` (once at end)

**Common Patterns:**
- Reset mocks in `afterEach()` to prevent test pollution
- Connect to database in `beforeAll()`, not `beforeEach()`
- Clear data in `beforeEach()` for test isolation
- Use nested `describe()` for different test suites

---

### 6. **6-react-component.test.tsx** - React Components
Learn to test React components:
- `render()` - Render component for testing
- `getByText()` / `getByPlaceholderText()` - Query elements
- `fireEvent()` - Simulate user interactions
- `rerender()` - Test prop changes
- Testing component state and callbacks

**Key Patterns:**
```javascript
import { render, fireEvent } from "@testing-library/react";

// Test rendering
it("should render button", () => {
  const { getByText } = render(<Button label="Click" />);
  expect(getByText("Click")).toBeTruthy();
});

// Test callbacks
it("should call onClick when clicked", () => {
  const mockOnClick = jest.fn();
  const { getByText } = render(<Button onClick={mockOnClick} label="Click" />);

  fireEvent.click(getByText("Click"));
  expect(mockOnClick).toHaveBeenCalled();
});

// Test state changes
it("should increment count", () => {
  const { getByText } = render(<Counter initialCount={0} />);

  fireEvent.click(getByText("Increment"));

  expect(getByText("Count: 1")).toBeTruthy();
});

// Test prop changes
it("should update on prop change", () => {
  const { rerender, getByText } = render(<Greeting name="Alice" />);
  expect(getByText("Hello, Alice")).toBeTruthy();

  rerender(<Greeting name="Bob" />);
  expect(getByText("Hello, Bob")).toBeTruthy();
});
```

**Query Methods:**
- `getByText()` - Find by text content (throws if not found)
- `getByPlaceholderText()` - Find input by placeholder
- `getByRole()` - Find by accessibility role
- `queryByText()` - Find or return null (doesn't throw)
- `findByText()` - Async query for elements added after render

---

### 7. **7-button-component.test.tsx** - Button Component
Real-world test of the project's Button component:
- Testing props (label, theme, onPress)
- Testing different theme variations
- Testing optional props
- Testing edge cases (empty strings, long text)

**What's Tested:**
- ✅ Basic rendering with label
- ✅ Default theme vs primary theme
- ✅ onPress callback
- ✅ Props with special characters
- ✅ Multiple button instances

---

### 8. **8-circle-button-component.test.tsx** - CircleButton
Real-world test of the project's CircleButton component:
- Testing simple stateless components
- Testing required props
- Testing icon rendering
- Testing as floating action button

**What's Tested:**
- ✅ Component renders without errors
- ✅ onPress callback (required prop)
- ✅ Multiple instances independently
- ✅ Rapid successive presses

---

## 🚀 Running Tests

### Run all tests
```bash
npm test
```

### Run specific test file
```bash
npm test -- 1-basic-jest.test.ts
```

### Run in watch mode (rerun on file changes)
```bash
npm test -- --watch
```

### Run with coverage report
```bash
npm test -- --coverage
```

### Run a specific test by name
```bash
npm test -- --testNamePattern="should render button"
```

---

## 📊 Jest Configuration

Your project is configured in `package.json`:

```json
{
  "jest": {
    "preset": "jest-expo"
  }
}
```

**jest-expo** preset includes:
- React Native support
- Expo module mocks
- Proper module transformation

---

## 🎯 Testing Best Practices

### 1. **One Assertion Focus**
Test one thing per test (though multiple assertions are fine if related):

```javascript
// ❌ BAD - Tests multiple unrelated things
it("should work", () => {
  expect(add(1, 2)).toBe(3);
  expect(getName()).toBe("John");
  expect(isActive()).toBe(true);
});

// ✅ GOOD - Focused test
it("should add two numbers", () => {
  expect(add(1, 2)).toBe(3);
});
```

### 2. **Test Behavior, Not Implementation**
```javascript
// ❌ BAD - Tests internal implementation
it("should create user object", () => {
  const user = createUser("John");
  expect(user._id).toBeDefined();
  expect(user.__version).toBe(1);
});

// ✅ GOOD - Tests behavior
it("should create user with name", () => {
  const user = createUser("John");
  expect(user.name).toBe("John");
});
```

### 3. **Use Descriptive Test Names**
```javascript
// ❌ BAD
it("works", () => { ... });

// ✅ GOOD
it("should return sum of two positive numbers", () => { ... });
```

### 4. **Test Edge Cases**
```javascript
// Test normal cases
it("should add positive numbers", () => { ... });

// Test edge cases
it("should handle zero", () => { ... });
it("should handle negative numbers", () => { ... });
it("should handle decimal numbers", () => { ... });
```

### 5. **Keep Tests Independent**
Each test should be runnable independently:

```javascript
// ❌ BAD - Tests depend on each other
let count = 0;
it("test 1", () => { count++; expect(count).toBe(1); });
it("test 2", () => { count++; expect(count).toBe(2); }); // Fails if run alone!

// ✅ GOOD - Independent tests
describe("Counter", () => {
  let count;

  beforeEach(() => { count = 0; }); // Fresh state each time

  it("test 1", () => { count++; expect(count).toBe(1); });
  it("test 2", () => { count++; expect(count).toBe(1); }); // Works independently
});
```

---

## 🔍 Common Matchers Quick Reference

```javascript
// Equality
expect(value).toBe(expected);           // Strict equality (===)
expect(value).toEqual(expected);        // Deep equality
expect(value).not.toBe(expected);       // Negation

// Truthiness
expect(value).toBeTruthy();
expect(value).toBeFalsy();
expect(value).toBeNull();
expect(value).toBeUndefined();
expect(value).toBeDefined();

// Numbers
expect(value).toBeGreaterThan(5);
expect(value).toBeGreaterThanOrEqual(5);
expect(value).toBeLessThan(5);
expect(value).toBeLessThanOrEqual(5);
expect(value).toBeCloseTo(5.1);         // For floating point

// Strings
expect(value).toMatch(/pattern/);
expect(value).toContain("substring");

// Arrays
expect(array).toContain(element);
expect(array).toHaveLength(3);
expect(array).toEqual([1, 2, 3]);

// Objects
expect(object).toHaveProperty("name", "John");
expect(object).toEqual({ name: "John" });
expect(object).toMatchObject({ name: "John" }); // Partial match

// Functions
expect(fn).toThrow();
expect(fn).toThrow("error message");
expect(fn).toThrow(ErrorType);
expect(fn).toHaveBeenCalled();
expect(fn).toHaveBeenCalledWith("arg1");
expect(fn).toHaveBeenCalledTimes(3);

// Promises
expect(promise).resolves.toEqual(value);
expect(promise).rejects.toThrow();
```

---

## 💡 Advanced Patterns

### Testing Complex Async Flows
```javascript
it("should handle async flow", async () => {
  const mockFetch = jest.fn().mockResolvedValue({ data: "success" });

  const result = await processData();

  expect(mockFetch).toHaveBeenCalledWith("endpoint");
  expect(result).toEqual({ data: "success" });
});
```

### Testing Error Boundaries
```javascript
it("should catch error", () => {
  const mockHandler = jest.fn();

  expect(() => {
    throw new Error("Test error");
  }).toThrow("Test error");
});
```

### Testing Component Integration
```javascript
it("should submit form", async () => {
  const mockOnSubmit = jest.fn();
  const { getByText, getByPlaceholderText } = render(
    <Form onSubmit={mockOnSubmit} />
  );

  fireEvent.change(getByPlaceholderText("Email"), {
    target: { value: "test@example.com" },
  });
  fireEvent.click(getByText("Submit"));

  await waitFor(() => {
    expect(mockOnSubmit).toHaveBeenCalledWith("test@example.com");
  });
});
```

---

## 📝 Next Steps

1. **Run the tests** - Execute `npm test` to see all tests pass
2. **Modify tests** - Change expectations to see failures
3. **Write your own** - Practice writing tests for your code
4. **Increase coverage** - Aim for >80% code coverage
5. **Learn more** - Visit [Jest Documentation](https://jestjs.io)

---

## 🎓 Learning Path

1. Start with `1-basic-jest.test.ts` - Understand matchers
2. Move to `2-error-handling.test.ts` - Test error scenarios
3. Learn `3-async-testing.test.ts` - Handle async code
4. Master `4-mocks-and-spies.test.ts` - Track function calls
5. Use `5-hooks-and-lifecycle.test.ts` - Manage test setup
6. Test React with `6-react-component.test.tsx` - Real components
7. Apply to project with `7-button-component.test.tsx` & `8-circle-button-component.test.tsx`

---

## ❓ FAQ

**Q: What's the difference between `toBe()` and `toEqual()`?**
A: `toBe()` uses `===` (strict equality), while `toEqual()` does deep comparison. Use `toBe()` for primitives, `toEqual()` for objects/arrays.

**Q: Why do I need to mock functions?**
A: Mocks let you isolate code under test, verify function calls, and avoid external dependencies.

**Q: Should I test implementation details?**
A: No, test behavior. Users don't care how it works, just that it works correctly.

**Q: How much coverage do I need?**
A: Aim for >80%, but 100% isn't always necessary. Focus on critical paths.

**Q: How do I test components with hooks?**
A: Use `@testing-library/react` and test the component's behavior, not the hook implementation.

---

## 📚 Resources

- [Jest Documentation](https://jestjs.io)
- [Testing Library](https://testing-library.com)
- [React Testing Best Practices](https://www.smashingmagazine.com/2020/07/react-testing-best-practices/)
- [jest-expo Docs](https://docs.expo.dev/guides/testing-with-jest/)

---

Happy Testing! 🎉
