/**
 * LESSON 6: TESTING REACT COMPONENTS
 *
 * Learn how to:
 * - Render React components
 * - Test props
 * - Test component rendering
 * - Test user interactions (for React Native)
 *
 * Note: This uses React testing utilities adapted for React Native
 */

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";

/**
 * Simple Button Component to test
 */
interface SimpleButtonProps {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
}

const SimpleButton = ({ label, onPress, disabled }: SimpleButtonProps) => {
  return (
    <button disabled={disabled} onClick={onPress}>
      {label}
    </button>
  );
};

describe("React Component Testing - Basic", () => {
  // 1. Test that component renders
  it("should render button with label", () => {
    const { getByText } = render(<SimpleButton label="Click me" />);

    expect(getByText("Click me")).toBeTruthy();
  });

  // 2. Test component props
  it("should render with custom label prop", () => {
    const { getByText } = render(<SimpleButton label="Submit" />);

    const button = getByText("Submit");
    expect(button).toBeTruthy();
  });

  // 3. Test that component handles callbacks
  it("should call onPress callback when clicked", () => {
    const mockOnPress = jest.fn();
    const { getByText } = render(
      <SimpleButton label="Click" onPress={mockOnPress} />
    );

    const button = getByText("Click");
    fireEvent.click(button);

    expect(mockOnPress).toHaveBeenCalled();
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  // 4. Test multiple interactions
  it("should handle multiple clicks", () => {
    const mockOnPress = jest.fn();
    const { getByText } = render(
      <SimpleButton label="Click" onPress={mockOnPress} />
    );

    const button = getByText("Click");
    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.click(button);

    expect(mockOnPress).toHaveBeenCalledTimes(3);
  });

  // 5. Test disabled state
  it("should not call callback when disabled", () => {
    const mockOnPress = jest.fn();
    const { getByText } = render(
      <SimpleButton label="Click" onPress={mockOnPress} disabled={true} />
    );

    const button = getByText("Click") as HTMLButtonElement;
    expect(button.disabled).toBe(true);
  });
});

/**
 * Component with internal state
 */
interface CounterProps {
  initialCount?: number;
}

const Counter = ({ initialCount = 0 }: CounterProps) => {
  const [count, setCount] = React.useState(initialCount);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
};

describe("React Component Testing - State", () => {
  // 1. Test initial state
  it("should render with initial count", () => {
    const { getByText } = render(<Counter initialCount={5} />);

    expect(getByText("Count: 5")).toBeTruthy();
  });

  // 2. Test state updates
  it("should increment count on button click", () => {
    const { getByText } = render(<Counter initialCount={0} />);

    const incrementBtn = getByText("Increment");
    fireEvent.click(incrementBtn);

    expect(getByText("Count: 1")).toBeTruthy();
  });

  // 3. Test multiple state updates
  it("should update count multiple times", () => {
    const { getByText } = render(<Counter initialCount={0} />);

    const incrementBtn = getByText("Increment");
    fireEvent.click(incrementBtn);
    fireEvent.click(incrementBtn);

    const decrementBtn = getByText("Decrement");
    fireEvent.click(decrementBtn);

    expect(getByText("Count: 1")).toBeTruthy();
  });

  // 4. Test negative count
  it("should allow negative count", () => {
    const { getByText } = render(<Counter initialCount={0} />);

    const decrementBtn = getByText("Decrement");
    fireEvent.click(decrementBtn);
    fireEvent.click(decrementBtn);

    expect(getByText("Count: -2")).toBeTruthy();
  });
});

/**
 * Component with conditional rendering
 */
interface LoginFormProps {
  onLogin: (email: string) => void;
}

const LoginForm = ({ onLogin }: LoginFormProps) => {
  const [email, setEmail] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = () => {
    if (email) {
      setIsLoading(true);
      // Simulate async operation
      setTimeout(() => {
        onLogin(email);
        setIsLoading(false);
      }, 100);
    }
  };

  return (
    <div>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter email"
      />
      <button onClick={handleSubmit} disabled={isLoading}>
        {isLoading ? "Logging in..." : "Login"}
      </button>
    </div>
  );
};

describe("React Component Testing - Conditional Rendering", () => {
  // 1. Test form rendering
  it("should render login form", () => {
    const mockOnLogin = jest.fn();
    const { getByPlaceholderText, getByText } = render(
      <LoginForm onLogin={mockOnLogin} />
    );

    expect(getByPlaceholderText("Enter email")).toBeTruthy();
    expect(getByText("Login")).toBeTruthy();
  });

  // 2. Test disabled state during loading
  it("should disable button while loading", async () => {
    const mockOnLogin = jest.fn();
    const { getByPlaceholderText, getByText } = render(
      <LoginForm onLogin={mockOnLogin} />
    );

    const input = getByPlaceholderText("Enter email") as HTMLInputElement;
    const button = getByText("Login") as HTMLButtonElement;

    // Type email
    fireEvent.change(input, { target: { value: "test@example.com" } });

    // Click login
    fireEvent.click(button);

    // Button should show loading state
    expect(button).toHaveTextContent("Logging in...");
    expect(button.disabled).toBe(true);
  });

  // 3. Test async completion
  it("should call onLogin with email", async () => {
    const mockOnLogin = jest.fn();
    const { getByPlaceholderText, getByText } = render(
      <LoginForm onLogin={mockOnLogin} />
    );

    const input = getByPlaceholderText("Enter email") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "user@example.com" } });

    fireEvent.click(getByText("Login"));

    // Wait for async operation
    await new Promise((resolve) => setTimeout(resolve, 150));

    expect(mockOnLogin).toHaveBeenCalledWith("user@example.com");
  });
});

describe("Testing Component Props", () => {
  interface GreetingProps {
    name: string;
    greeting?: string;
  }

  const Greeting = ({ name, greeting = "Hello" }: GreetingProps) => (
    <p>
      {greeting}, {name}!
    </p>
  );

  // 1. Test required prop
  it("should render with required name prop", () => {
    const { getByText } = render(<Greeting name="Alice" />);

    expect(getByText("Hello, Alice!")).toBeTruthy();
  });

  // 2. Test optional prop with default value
  it("should use default greeting", () => {
    const { getByText } = render(<Greeting name="Bob" />);

    expect(getByText("Hello, Bob!")).toBeTruthy();
  });

  // 3. Test optional prop with custom value
  it("should use custom greeting", () => {
    const { getByText } = render(<Greeting name="Charlie" greeting="Hi" />);

    expect(getByText("Hi, Charlie!")).toBeTruthy();
  });

  // 4. Test prop changes
  it("should update when props change", () => {
    const { rerender, getByText, queryByText } = render(
      <Greeting name="Alice" greeting="Hello" />
    );

    expect(getByText("Hello, Alice!")).toBeTruthy();

    // Re-render with different props
    rerender(<Greeting name="Bob" greeting="Hi" />);

    expect(queryByText("Hello, Alice!")).toBeFalsy();
    expect(getByText("Hi, Bob!")).toBeTruthy();
  });
});
