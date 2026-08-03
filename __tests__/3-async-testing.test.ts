/**
 * LESSON 3: TESTING ASYNC CODE
 *
 * Learn how to test:
 * - Promises and async/await
 * - resolves and rejects matchers
 * - Handling async operations
 */

describe("Async Testing with Promises", () => {
  // Simulated async functions
  const fetchUser = (id: number): Promise<{ id: number; name: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (id > 0) {
          resolve({ id, name: `User ${id}` });
        }
      }, 100);
    });
  };

  const fetchUserError = (id: number): Promise<any> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (id <= 0) {
          reject(new Error("Invalid user ID"));
        } else {
          resolve({ id, name: `User ${id}` });
        }
      }, 100);
    });
  };

  // 1. Test with .resolves matcher
  it("should resolve with correct user data", () => {
    return expect(fetchUser(1)).resolves.toEqual({
      id: 1,
      name: "User 1",
    });
  });

  // 2. Test that promise resolves to specific property
  it("should resolve with user having correct name", () => {
    return expect(fetchUser(5)).resolves.toHaveProperty("name", "User 5");
  });

  // 3. Test promise rejection
  it("should reject with error for invalid ID", () => {
    return expect(fetchUserError(-1)).rejects.toThrow("Invalid user ID");
  });

  // 4. Test that promise rejects with Error type
  it("should reject with Error instance", () => {
    return expect(fetchUserError(0)).rejects.toBeInstanceOf(Error);
  });

  // 5. Alternative: using async/await
  it("should fetch user using async/await", async () => {
    const user = await fetchUser(3);
    expect(user.id).toBe(3);
    expect(user.name).toBe("User 3");
  });

  // 6. Test error with async/await and try-catch
  it("should handle rejection with async/await", async () => {
    try {
      await fetchUserError(-1);
      fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toBe("Invalid user ID");
    }
  });
});

describe("Async with Multiple Operations", () => {
  const wait = (ms: number): Promise<void> => {
    return new Promise((resolve) => setTimeout(resolve, ms));
  };

  const fetchData = async (id: number): Promise<any> => {
    await wait(50);
    return { id, data: `Data for ${id}` };
  };

  const fetchMultiple = async (ids: number[]): Promise<any[]> => {
    const results = await Promise.all(ids.map((id) => fetchData(id)));
    return results;
  };

  // 1. Test async function returns correct data
  it("should return data for single fetch", async () => {
    const result = await fetchData(1);
    expect(result).toHaveProperty("id", 1);
    expect(result).toHaveProperty("data");
  });

  // 2. Test Promise.all
  it("should fetch multiple items concurrently", async () => {
    const results = await fetchMultiple([1, 2, 3]);
    expect(results).toHaveLength(3);
    expect(results[0].id).toBe(1);
    expect(results[1].id).toBe(2);
    expect(results[2].id).toBe(3);
  });

  // 3. Test with beforeEach and afterEach
  let executedOperations: string[] = [];

  beforeEach(() => {
    executedOperations = [];
  });

  it("should track operations", async () => {
    executedOperations.push("operation1");
    await wait(10);
    executedOperations.push("operation2");
    expect(executedOperations).toEqual(["operation1", "operation2"]);
  });
});

describe("Testing Race Conditions", () => {
  const slowFetch = (delay: number): Promise<string> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(`Result after ${delay}ms`), delay);
    });
  };

  const raceTest = async (): Promise<string> => {
    return Promise.race([slowFetch(100), slowFetch(200)]);
  };

  it("should return result from fastest promise", async () => {
    const result = await raceTest();
    expect(result).toContain("Result after 100ms");
  });
});

describe("Testing Timeouts", () => {
  const slowOperation = (): Promise<string> => {
    return new Promise((resolve) => {
      // This will never resolve - used to test timeout behavior
      setTimeout(() => resolve("done"), 5000);
    });
  };

  // Note: Jest has a default timeout of 5000ms
  it("should handle operations within timeout", async () => {
    const result = await new Promise<string>((resolve) => {
      setTimeout(() => resolve("completed"), 100);
    });
    expect(result).toBe("completed");
  });

  // Increase timeout for slow operations
  it(
    "should handle slow operations",
    async () => {
      const result = await new Promise<string>((resolve) => {
        setTimeout(() => resolve("completed"), 3000);
      });
      expect(result).toBe("completed");
    },
    10000 // 10 second timeout
  );
});
