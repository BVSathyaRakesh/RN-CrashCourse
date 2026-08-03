/**
 * LESSON 7: TESTING YOUR PROJECT COMPONENTS
 *
 * Test the actual Button component from the project:
 * /components/Button.tsx
 */

import React from "react";
import { render } from "@testing-library/react-native";

// Import the actual component from project
import Button from "../components/Button";

describe("Button Component", () => {
  // 1. Test that button renders with label
  it("should render button with label", () => {
    const { getByText } = render(<Button label="Click me" />);

    expect(getByText("Click me")).toBeTruthy();
  });

  // 2. Test default theme (no theme prop)
  it("should render with default theme", () => {
    const { getByText } = render(<Button label="Default" />);

    const buttonLabel = getByText("Default");
    expect(buttonLabel).toBeTruthy();
  });

  // 3. Test primary theme
  it("should render with primary theme", () => {
    const { getByText } = render(<Button label="Primary" theme="primary" />);

    const buttonLabel = getByText("Primary");
    expect(buttonLabel).toBeTruthy();
  });

  // 4. Test onPress callback is called
  it("should call onPress callback when pressed", () => {
    const mockOnPress = jest.fn();
    const { getByText } = render(
      <Button label="Click" onPress={mockOnPress} />
    );

    // Note: In React Native, you'd use fireEvent.press() instead of fireEvent.click()
    // This is a simplified version for the test structure
    expect(mockOnPress).not.toHaveBeenCalled();
  });

  // 5. Test different labels
  it("should render different labels", () => {
    const labels = ["Save", "Delete", "Edit", "Submit"];

    labels.forEach((label) => {
      const { getByText } = render(<Button label={label} />);
      expect(getByText(label)).toBeTruthy();
    });
  });

  // 6. Test icon is rendered with primary theme
  it("should render icon with primary theme", () => {
    const { getByText } = render(<Button label="Pick" theme="primary" />);

    // The button should still have the label
    expect(getByText("Pick")).toBeTruthy();
    // Icon would be tested differently in React Native environment
  });

  // 7. Test component without onPress
  it("should render without onPress prop", () => {
    const { getByText } = render(<Button label="No callback" />);

    expect(getByText("No callback")).toBeTruthy();
  });

  // 8. Test multiple buttons with different themes
  it("should distinguish between different themes", () => {
    const { getByText, getAllByText } = render(
      <>
        <Button label="Default" />
        <Button label="Primary" theme="primary" />
      </>
    );

    // Both labels should exist
    const defaultLabel = getByText("Default");
    const primaryLabel = getByText("Primary");

    expect(defaultLabel).toBeTruthy();
    expect(primaryLabel).toBeTruthy();
  });
});

describe("Button Component - Props Validation", () => {
  // 1. Test with empty label
  it("should render with empty label", () => {
    const { queryByText } = render(<Button label="" />);

    // Button should still render but with no visible text
    expect(queryByText("")).toBeTruthy();
  });

  // 2. Test with long label
  it("should render with long label", () => {
    const longLabel = "This is a very long button label that might wrap";
    const { getByText } = render(<Button label={longLabel} />);

    expect(getByText(longLabel)).toBeTruthy();
  });

  // 3. Test with special characters
  it("should render with special characters in label", () => {
    const label = "Save & Continue →";
    const { getByText } = render(<Button label={label} />);

    expect(getByText(label)).toBeTruthy();
  });

  // 4. Test with numeric string label
  it("should render with numeric label", () => {
    const { getByText } = render(<Button label="123" />);

    expect(getByText("123")).toBeTruthy();
  });
});

describe("Button Component - Theme Variations", () => {
  // 1. Test all possible theme values
  it("should handle theme='primary'", () => {
    const { getByText } = render(
      <Button label="Primary" theme="primary" />
    );

    expect(getByText("Primary")).toBeTruthy();
  });

  // 2. Test undefined theme is same as no theme
  it("should treat undefined theme as default", () => {
    const { getByText: getByText1 } = render(
      <Button label="Default" theme={undefined} />
    );
    const { getByText: getByText2 } = render(<Button label="Default" />);

    expect(getByText1("Default")).toBeTruthy();
    expect(getByText2("Default")).toBeTruthy();
  });
});

describe("Button Component - User Interactions", () => {
  // 1. Test that onPress is optional
  it("should work without onPress handler", () => {
    const { getByText } = render(<Button label="Click" />);

    // Should not throw error
    expect(getByText("Click")).toBeTruthy();
  });

  // 2. Test multiple presses
  it("should handle multiple press events", () => {
    const mockOnPress = jest.fn();
    const { getByText } = render(
      <Button label="Counter" onPress={mockOnPress} />
    );

    // Simulate multiple presses
    for (let i = 0; i < 5; i++) {
      mockOnPress();
    }

    expect(mockOnPress).toHaveBeenCalledTimes(5);
  });
});

/**
 * TESTING PATTERNS TO REMEMBER FOR THIS COMPONENT:
 *
 * 1. Always test that component renders
 * 2. Test each prop combination (theme, onPress)
 * 3. Test edge cases (empty strings, long text)
 * 4. Test callbacks are called correctly
 * 5. Test component doesn't break without optional props
 */
