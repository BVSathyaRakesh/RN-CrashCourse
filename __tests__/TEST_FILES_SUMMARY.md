# Test Files Summary & Cheat Sheet

## 📋 All 8 Test Files at a Glance

### 1️⃣ 1-basic-jest.test.ts
**Focus**: Jest fundamentals and matchers
**Learn**: `describe()`, `it()`, `expect()`, basic matchers

**Key Matchers**:
```javascript
toBe(value)              // Strict equality
toEqual(value)           // Deep equality
toContain(value)         // Contains
toHaveLength(n)          // Length
toBeTruthy()             // Truthy
toBeFalsy()              // Falsy
toBeGreaterThan(n)       // >
```

**Example Test**:
```javascript
it("should add two numbers", () => {
  expect(2 + 2).toBe(4);
});
```

---

### 2️⃣ 2-error-handling.test.ts
**Focus**: Testing error scenarios
**Learn**: `toThrow()`, error types, error messages

**Key Matchers**:
```javascript
toThrow()                // Throws any error
toThrow("message")       // Throws with message
toThrow(ErrorType)       // Throws specific type
not.toThrow()            // Doesn't throw
```

**Example Test**:
```javascript
it("should throw for invalid email", () => {
  expect(() => validateEmail("invalid")).toThrow("Invalid email");
});
```

---

### 3️⃣ 3-async-testing.test.ts
**Focus**: Promises and async/await
**Learn**: `.resolves`, `.rejects`, `async/await`, timeouts

**Key Patterns**:
```javascript
// Pattern 1: using resolves/rejects
expect(promise).resolves.toEqual(value);
expect(promise).rejects.toThrow();

// Pattern 2: using async/await
it("should fetch data", async () => {
  const data = await fetchData();
  expect(data).toBe("result");
});

// Pattern 3: handling errors
try {
  await riskyOperation();
} catch (error) {
  expect(error.message).toBe("error");
}
```

**Example Test**:
```javascript
it("should resolve with data", () => {
  return expect(fetchUser(1)).resolves.toHaveProperty("name");
});
```

---

### 4️⃣ 4-mocks-and-spies.test.ts
**Focus**: Mocking functions and tracking calls
**Learn**: `jest.fn()`, spies, `toHaveBeenCalled()`

**Key Methods**:
```javascript
jest.fn()                          // Create mock
jest.spyOn(object, "method")       // Spy on existing
.mockReturnValue(value)            // Set return value
.mockResolvedValue(value)          // Promise returns
.mockRejectedValue(error)          // Promise rejects
.toHaveBeenCalled()                // Was called
.toHaveBeenCalledWith(args)        // Called with args
.toHaveBeenCalledTimes(n)          // Call count
.mockClear()                       // Clear all data
```

**Example Test**:
```javascript
it("should call callback", () => {
  const mockFn = jest.fn();
  myFunction(mockFn);

  expect(mockFn).toHaveBeenCalledWith("expected");
  expect(mockFn).toHaveBeenCalledTimes(1);
});
```

---

### 5️⃣ 5-hooks-and-lifecycle.test.ts
**Focus**: Test setup and teardown
**Learn**: `beforeEach()`, `afterEach()`, `beforeAll()`, `afterAll()`

**Execution Order**:
```
beforeAll()      // Once at start
├── beforeEach() // Before each test
├── TEST 1
└── afterEach()  // After each test

├── beforeEach()
├── TEST 2
└── afterEach()

afterAll()       // Once at end
```

**Example Setup**:
```javascript
describe("Feature", () => {
  let data;

  beforeAll(() => {
    // Initialize once
    data = setupDatabase();
  });

  beforeEach(() => {
    // Reset before each
    data.clear();
  });

  it("test 1", () => {
    expect(data).toBeDefined();
  });

  afterEach(() => {
    // Cleanup after each
    jest.clearAllMocks();
  });
});
```

---

### 6️⃣ 6-react-component.test.tsx
**Focus**: Testing React components
**Learn**: `render()`, query methods, `fireEvent()`, state testing

**Key Functions**:
```javascript
render(component)           // Render for testing
getByText("text")          // Find by text
getByPlaceholderText()     // Find by placeholder
getByRole("button")        // Find by role
queryByText()              // Find or null
fireEvent.click()          // Simulate click
rerender(newComponent)     // Update props
```

**Example Test**:
```javascript
it("should call onClick when clicked", () => {
  const mockFn = jest.fn();
  const { getByText } = render(<Button onClick={mockFn}>Click</Button>);

  fireEvent.click(getByText("Click"));

  expect(mockFn).toHaveBeenCalled();
});
```

---

### 7️⃣ 7-button-component.test.tsx
**Focus**: Testing the project's Button component
**Learn**: Props testing, themes, callbacks

**What's Tested**:
- ✅ Renders with label
- ✅ Theme variations (primary/default)
- ✅ onPress callbacks
- ✅ Edge cases (empty, long text)
- ✅ Special characters

**Key Patterns**:
```javascript
// Test default theme
expect(getByText("Label")).toBeTruthy();

// Test primary theme
const { getByText } = render(<Button theme="primary" label="Primary" />);
expect(getByText("Primary")).toBeTruthy();

// Test callback
const mockOnPress = jest.fn();
render(<Button onPress={mockOnPress} label="Click" />);
```

---

### 8️⃣ 8-circle-button-component.test.tsx
**Focus**: Testing the project's CircleButton component
**Learn**: Simpler component testing, required props

**What's Tested**:
- ✅ Component renders
- ✅ onPress prop (required)
- ✅ Independent instances
- ✅ Multiple rapid presses
- ✅ As floating action button

**Key Pattern**:
```javascript
it("should call onPress when pressed", () => {
  const mockOnPress = jest.fn();
  render(<CircleButton onPress={mockOnPress} />);

  // Verify callback works
  mockOnPress();
  expect(mockOnPress).toHaveBeenCalled();
});
```

---

## 🎯 Quick Reference by Use Case

### "I need to test a function"
→ See: **1-basic-jest.test.ts**
```javascript
it("should return sum", () => {
  expect(add(2, 3)).toBe(5);
});
```

### "I need to test errors"
→ See: **2-error-handling.test.ts**
```javascript
it("should throw", () => {
  expect(() => validate("invalid")).toThrow();
});
```

### "I need to test async code"
→ See: **3-async-testing.test.ts**
```javascript
it("should fetch data", async () => {
  const data = await fetch();
  expect(data).toBeTruthy();
});
```

### "I need to verify a callback"
→ See: **4-mocks-and-spies.test.ts**
```javascript
it("should call callback", () => {
  const mock = jest.fn();
  myFunction(mock);
  expect(mock).toHaveBeenCalled();
});
```

### "I need to setup/cleanup"
→ See: **5-hooks-and-lifecycle.test.ts**
```javascript
beforeEach(() => { /* setup */ });
afterEach(() => { /* cleanup */ });
```

### "I need to test React components"
→ See: **6-react-component.test.tsx**
```javascript
it("should render button", () => {
  const { getByText } = render(<Button>Click</Button>);
  fireEvent.click(getByText("Click"));
  expect(mockFn).toHaveBeenCalled();
});
```

### "I need to test Button component"
→ See: **7-button-component.test.tsx**

### "I need to test CircleButton"
→ See: **8-circle-button-component.test.tsx**

---

## ⚡ Most Common Patterns

### Pattern 1: Simple Function Test
```javascript
it("should do X", () => {
  const result = functionToTest(input);
  expect(result).toBe(expected);
});
```

### Pattern 2: Error Test
```javascript
it("should throw for invalid input", () => {
  expect(() => functionToTest(invalid)).toThrow("error message");
});
```

### Pattern 3: Mock Callback Test
```javascript
it("should call callback with args", () => {
  const mockFn = jest.fn();
  functionToTest(mockFn);
  expect(mockFn).toHaveBeenCalledWith(expectedArgs);
});
```

### Pattern 4: Async Test
```javascript
it("should fetch data", async () => {
  const result = await asyncFunction();
  expect(result).toEqual(expected);
});
```

### Pattern 5: Component Test
```javascript
it("should handle click", () => {
  const mockFn = jest.fn();
  const { getByText } = render(<Component onClick={mockFn} />);
  fireEvent.click(getByText("Button"));
  expect(mockFn).toHaveBeenCalled();
});
```

### Pattern 6: Setup/Teardown Test
```javascript
beforeEach(() => {
  // Setup before each test
});

it("should do X", () => {
  // Test here
});

afterEach(() => {
  // Cleanup after each test
});
```

---

## 🐛 Debugging Checklist

When a test fails, check:
1. ✅ Is the test name descriptive?
2. ✅ Are you testing behavior or implementation?
3. ✅ Did you import the component/function?
4. ✅ Are async operations awaited?
5. ✅ Are mocks set up correctly?
6. ✅ Is the expected value correct?
7. ✅ Are you checking the right element?

---

## 📊 Coverage Goals

| Component | Coverage Goal | Why |
|-----------|---------------|-----|
| Utils/Functions | 90%+ | Easy to test, critical |
| Components | 80%+ | Harder to test, test behavior |
| Services | 85%+ | External deps, important |
| **Overall** | **80%+** | Balance coverage vs speed |

---

## 🎓 Learning Progression

```
1. Read QUICK_START.md (5 min)
   ↓
2. Run 1-basic-jest.test.ts (15 min)
   ↓
3. Study each file in order (2-5, 2-10 min each)
   ↓
4. Run real component tests (7-8) (20 min)
   ↓
5. Write tests for your own code (ongoing)
```

---

## ✨ Pro Tips

1. **Test behavior, not implementation** - Users don't care how it works
2. **Keep tests independent** - One test shouldn't depend on another
3. **Use descriptive names** - `it("should add two positive numbers")`
4. **Mock external dependencies** - Avoid API calls, file system, etc.
5. **Clear setup/teardown** - Use beforeEach/afterEach for consistency
6. **Don't test libraries** - Focus on YOUR code
7. **Aim for 80% coverage** - 100% isn't always worth it
8. **Test edge cases** - Empty strings, zero, negatives, etc.

---

## 📚 File Structure

```
__tests__/
├── 1-basic-jest.test.ts          # Start here
├── 2-error-handling.test.ts
├── 3-async-testing.test.ts
├── 4-mocks-and-spies.test.ts
├── 5-hooks-and-lifecycle.test.ts
├── 6-react-component.test.tsx
├── 7-button-component.test.tsx   # Real project
├── 8-circle-button-component.test.tsx # Real project
├── README.md                      # Comprehensive guide
├── QUICK_START.md                # Learning path
└── TEST_FILES_SUMMARY.md         # This file
```

---

Happy Testing! 🎉

For more details, check:
- `README.md` - Complete reference (2000+ lines)
- `QUICK_START.md` - Learning path by phase
- Each test file - Inline comments explaining concepts
