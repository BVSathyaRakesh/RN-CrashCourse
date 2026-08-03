# Jest Testing - Quick Start Guide

## 🎯 What is Jest?

Jest is a testing framework that allows you to write tests for your JavaScript/TypeScript code. Tests verify that your code works as expected.

## ✅ Your Test Suite

You have **8 test files** organized from beginner to advanced:

| File | Topic | Difficulty | Time |
|------|-------|-----------|------|
| 1-basic-jest.test.ts | Jest Basics & Matchers | ⭐ Easy | 15 min |
| 2-error-handling.test.ts | Testing Errors | ⭐ Easy | 15 min |
| 3-async-testing.test.ts | Async/Await & Promises | ⭐⭐ Medium | 20 min |
| 4-mocks-and-spies.test.ts | Mocks & Spies | ⭐⭐ Medium | 25 min |
| 5-hooks-and-lifecycle.test.ts | Test Lifecycle | ⭐⭐ Medium | 15 min |
| 6-react-component.test.tsx | React Components | ⭐⭐⭐ Advanced | 30 min |
| 7-button-component.test.tsx | Real Button Component | ⭐⭐⭐ Advanced | 20 min |
| 8-circle-button-component.test.tsx | Real CircleButton | ⭐⭐⭐ Advanced | 15 min |

**Total Learning Time: ~2 hours**

---

## 🚀 How to Run Tests

### Run all tests
```bash
npm test
```

### Run specific test file
```bash
npm test 1-basic-jest.test.ts
```

### Run in watch mode (auto-reruns when you change code)
```bash
npm test -- --watch
```

### Run with detailed output
```bash
npm test -- --verbose
```

---

## 📖 Learning Path (Step-by-Step)

### Phase 1: Learn the Basics (30 minutes)

**1. Read the README.md** - Get overview of Jest concepts
```bash
cat __tests__/README.md
```

**2. Run basic tests**
```bash
npm test 1-basic-jest.test.ts
```

**3. Open and read the test file**
- Look at how `describe()` and `it()` work
- Understand different matchers like `toBe()`, `toEqual()`, `toContain()`
- Notice how tests are organized

**4. Modify a test to see it fail**
- Change `expect(2 + 2).toBe(4)` to `expect(2 + 2).toBe(5)`
- Run test and see it fail
- Change it back

### Phase 2: Error Handling (15 minutes)

**1. Run error handling tests**
```bash
npm test 2-error-handling.test.ts
```

**2. Understand key concepts**
- `toThrow()` - catches errors
- `toThrow("message")` - checks specific error message
- Why error handling is critical

**3. Practice**
- Try modifying a validation function
- Write a new test for a different error case

### Phase 3: Async Code (20 minutes)

**1. Run async tests**
```bash
npm test 3-async-testing.test.ts
```

**2. Focus on**
- Difference between `.resolves` and `.rejects`
- `async/await` pattern
- Why async testing is different

**3. Key insight**
- Jest waits for Promises to resolve
- You must tell Jest when async work is done

### Phase 4: Mocks & Spies (25 minutes)

**1. Run mock tests**
```bash
npm test 4-mocks-and-spies.test.ts
```

**2. Understand**
- Why we create mock functions
- How to verify function calls
- `toHaveBeenCalledWith()` - most important matcher for testing

**3. Real-world use**
- Testing components that call callbacks
- Verifying API calls happened
- Avoiding external dependencies

### Phase 5: Test Lifecycle (15 minutes)

**1. Run lifecycle tests**
```bash
npm test 5-hooks-and-lifecycle.test.ts
```

**2. Learn**
- `beforeEach()` - reset before each test
- `afterEach()` - cleanup after each test
- Why test isolation is important

**3. Common pattern**
```javascript
describe("Feature", () => {
  beforeEach(() => {
    // Setup - runs before each test
  });

  afterEach(() => {
    // Cleanup - runs after each test
  });

  it("should do something", () => {
    // Test runs here
  });
});
```

### Phase 6: React Components (30 minutes)

**1. Run component tests**
```bash
npm test 6-react-component.test.tsx
```

**2. Learn**
- How to render components
- How to find elements
- How to simulate clicks
- How to test callbacks

**3. Key patterns**
```javascript
// Render component
const { getByText } = render(<Button label="Click" />);

// Find element
expect(getByText("Click")).toBeTruthy();

// Simulate click
fireEvent.click(getByText("Click"));

// Test callback
expect(mockOnPress).toHaveBeenCalled();
```

### Phase 7 & 8: Real Components (20-35 minutes)

**1. Test Button Component**
```bash
npm test 7-button-component.test.tsx
```

**2. Test CircleButton Component**
```bash
npm test 8-circle-button-component.test.tsx
```

**3. See how all concepts apply**
- Props testing
- Callback testing
- Edge cases
- Multiple instances

---

## 💡 Key Concepts to Remember

### 1. **What to Test**
- ✅ Function behavior
- ✅ Error cases
- ✅ Edge cases (empty strings, negative numbers, etc.)
- ✅ Component rendering
- ✅ Callback functions
- ❌ Implementation details
- ❌ Library internals

### 2. **Common Matchers**

```javascript
expect(value).toBe(5);                    // Exact match
expect(value).toEqual({ id: 1 });         // Deep equality
expect(fn).toHaveBeenCalled();            // Function was called
expect(fn).toHaveBeenCalledWith(arg);     // Called with specific arg
expect(() => fn()).toThrow();             // Function throws error
expect(promise).resolves.toBe(value);     // Promise resolves
```

### 3. **Test Structure**

```javascript
describe("Feature name", () => {           // Group related tests
  beforeEach(() => {                       // Setup before each
    // prepare test data
  });

  it("should do something", () => {        // One specific test
    // arrange - setup
    const result = add(2, 3);

    // act - execute
    // (already done above)

    // assert - verify
    expect(result).toBe(5);
  });

  afterEach(() => {                        // Cleanup after each
    // reset mocks
  });
});
```

### 4. **Mocking is Your Friend**

```javascript
// Mock a function to track calls
const mockCallback = jest.fn();

// Use it
myFunction(mockCallback);

// Verify it was called
expect(mockCallback).toHaveBeenCalledWith("expected arg");
```

---

## 🐛 Debugging Tests

### See what's happening
```bash
npm test -- --verbose
```

### Only run one test
```bash
npm test -- --testNamePattern="should add two numbers"
```

### Stop at first failure
```bash
npm test -- --bail
```

### Update snapshots (for snapshot testing)
```bash
npm test -- --updateSnapshot
```

---

## 📊 Coverage Report

See which code is tested:
```bash
npm test -- --coverage
```

This shows:
- **Statements** - % of code lines executed
- **Branches** - % of if/else branches tested
- **Functions** - % of functions tested
- **Lines** - % of lines tested

**Goal: >80% coverage**

---

## ❓ Common Questions

**Q: What's the difference between `describe()` and `it()`?**
- `describe()` groups related tests
- `it()` is one test

**Q: Why mock functions?**
- Isolate the code you're testing
- Verify functions are called correctly
- Avoid external API calls

**Q: How do I test async code?**
- Use `async/await` in test
- Use `.resolves` / `.rejects` matchers
- Jest waits for Promises automatically

**Q: What's a good test?**
- Has descriptive name
- Tests one thing
- Is independent (doesn't depend on other tests)
- Runs fast

**Q: Should I test everything?**
- Test important behavior
- Test error cases
- Test edge cases
- Skip testing libraries' internals
- Aim for >80% coverage

---

## 🎓 Practice Exercises

### Exercise 1: Write a simple function test
```javascript
// Write tests for this function:
const multiply = (a, b) => a * b;

// Test cases:
// - Normal multiplication
// - With zero
// - With negative numbers
// - With decimals
```

### Exercise 2: Write a component test
```javascript
// Test your Button component for:
// - Renders with label
// - Calls onPress when clicked
// - Works with both themes
```

### Exercise 3: Write an error test
```javascript
// Write tests for error cases:
// - Function throws with invalid input
// - Error message is specific
// - Valid input doesn't throw
```

---

## 📚 Resources

- **Jest Docs**: https://jestjs.io
- **Testing Library**: https://testing-library.com
- **React Testing**: https://react.dev/learn/testing-with-jest
- **Expo Testing**: https://docs.expo.dev/guides/testing-with-jest/

---

## ✨ Next Steps

1. ✅ **Run all tests** - See them pass
2. ✅ **Read README.md** - Understand concepts
3. ✅ **Go through Phase 1** - Learn basics
4. ✅ **Go through Phase 2-5** - Learn advanced concepts
5. ✅ **Test your components** - Apply what you learned
6. ✅ **Write new tests** - For your own code

---

## 🆘 If Tests Don't Run

**Problem: `npm test` hangs**
- Press `Ctrl+C` to stop
- Check if jest is installed: `npm ls jest`
- Try: `npm install`

**Problem: Tests fail**
- Read the error message carefully
- It usually tells you what's wrong
- Modify test to understand what went wrong

**Problem: Can't find jest-expo**
- Run: `npm install jest-expo`

---

## 🎉 You're Ready!

You now have everything to learn Jest testing. Start with Phase 1 and progress through all phases. Good luck! 🚀
