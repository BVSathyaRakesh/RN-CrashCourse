/**
 * LESSON 5: TEST HOOKS AND LIFECYCLE
 *
 * Learn about:
 * - beforeEach() - runs before each test
 * - afterEach() - runs after each test
 * - beforeAll() - runs once before all tests
 * - afterAll() - runs once after all tests
 * - Organizing tests with describe()
 */

describe("Test Lifecycle Hooks", () => {
  let testValue: number;
  let callLog: string[] = [];

  // Runs ONCE before all tests in this describe block
  beforeAll(() => {
    console.log("beforeAll - runs once at the start");
    callLog = [];
  });

  // Runs BEFORE each test
  beforeEach(() => {
    testValue = 0;
    callLog.push("beforeEach");
    console.log("beforeEach - runs before each test");
  });

  // Runs AFTER each test
  afterEach(() => {
    callLog.push("afterEach");
    console.log("afterEach - runs after each test");
  });

  // Runs ONCE after all tests in this describe block
  afterAll(() => {
    console.log("afterAll - runs once at the end");
  });

  it("should run test 1", () => {
    testValue = 10;
    expect(testValue).toBe(10);
    expect(callLog).toContain("beforeEach");
  });

  it("should run test 2", () => {
    // testValue is reset to 0 by beforeEach
    expect(testValue).toBe(0);
    testValue = 20;
    expect(testValue).toBe(20);
  });

  it("should run test 3", () => {
    // testValue is reset again
    expect(testValue).toBe(0);
  });
});

describe("Database-like Setup and Teardown", () => {
  // Simulated database
  const mockDatabase = {
    data: [] as string[],
    connect: function () {
      console.log("Database connected");
    },
    disconnect: function () {
      console.log("Database disconnected");
    },
    insert: function (item: string) {
      this.data.push(item);
    },
    clear: function () {
      this.data = [];
    },
    getAll: function () {
      return this.data;
    },
  };

  beforeAll(() => {
    mockDatabase.connect();
  });

  beforeEach(() => {
    mockDatabase.clear();
  });

  afterAll(() => {
    mockDatabase.disconnect();
  });

  it("should insert and retrieve data", () => {
    mockDatabase.insert("item1");
    mockDatabase.insert("item2");

    expect(mockDatabase.getAll()).toEqual(["item1", "item2"]);
  });

  it("should have fresh data (cleared by beforeEach)", () => {
    // Data is empty because beforeEach cleared it
    expect(mockDatabase.getAll()).toEqual([]);

    mockDatabase.insert("item3");
    expect(mockDatabase.getAll()).toEqual(["item3"]);
  });

  it("should have fresh data again", () => {
    // Data is empty again
    expect(mockDatabase.getAll()).toEqual([]);
  });
});

describe("Nested Describe Blocks with Different Hooks", () => {
  let log: string[] = [];

  beforeAll(() => {
    log.push("outer-beforeAll");
  });

  beforeEach(() => {
    log.push("outer-beforeEach");
  });

  afterEach(() => {
    log.push("outer-afterEach");
  });

  it("outer test 1", () => {
    expect(log).toContain("outer-beforeEach");
  });

  describe("nested describe block", () => {
    beforeEach(() => {
      log.push("inner-beforeEach");
    });

    afterEach(() => {
      log.push("inner-afterEach");
    });

    it("inner test 1", () => {
      // Both outer and inner beforeEach run
      expect(log).toContain("outer-beforeEach");
      expect(log).toContain("inner-beforeEach");
    });

    it("inner test 2", () => {
      // log is fresh because afterEach cleared the inner-beforeEach from previous test
      const beforeEachCount = log.filter((l) => l.includes("beforeEach"))
        .length;
      expect(beforeEachCount).toBeGreaterThan(0);
    });
  });

  it("outer test 2", () => {
    // Back to outer level - only outer hooks run
    expect(log).toContain("outer-beforeEach");
  });
});

describe("Using Hooks for Common Setup", () => {
  interface User {
    id: number;
    name: string;
    email: string;
  }

  let users: User[] = [];

  beforeEach(() => {
    // Reset users before each test
    users = [
      { id: 1, name: "Alice", email: "alice@example.com" },
      { id: 2, name: "Bob", email: "bob@example.com" },
      { id: 3, name: "Charlie", email: "charlie@example.com" },
    ];
  });

  it("should have 3 users", () => {
    expect(users).toHaveLength(3);
  });

  it("should find user by id", () => {
    const user = users.find((u) => u.id === 2);
    expect(user?.name).toBe("Bob");
  });

  it("should add new user", () => {
    const newUser: User = {
      id: 4,
      name: "David",
      email: "david@example.com",
    };
    users.push(newUser);

    expect(users).toHaveLength(4);
    expect(users).toContainEqual(newUser);
  });

  it("should have original 3 users (beforeEach reset)", () => {
    // beforeEach resets users to 3 before this test
    expect(users).toHaveLength(3);
  });
});

describe("Async Setup and Teardown", () => {
  let asyncData: string | null;

  const simulateAsyncSetup = (): Promise<string> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve("async data"), 100);
    });
  };

  const simulateAsyncTeardown = (): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(), 50);
    });
  };

  beforeAll(async () => {
    asyncData = await simulateAsyncSetup();
  });

  afterAll(async () => {
    await simulateAsyncTeardown();
    asyncData = null;
  });

  it("should have async data from beforeAll", async () => {
    expect(asyncData).toBe("async data");
  });

  it("should still have async data", async () => {
    expect(asyncData).toBe("async data");
  });
});

describe("Setup with Dependencies", () => {
  let config: { apiUrl: string; timeout: number };
  let mockApi: { url: string; isReady: boolean };

  beforeAll(() => {
    // First setup: config
    config = { apiUrl: "https://api.example.com", timeout: 5000 };
  });

  beforeEach(() => {
    // Second setup: mockApi depends on config
    mockApi = { url: config.apiUrl, isReady: true };
  });

  it("should have config and api ready", () => {
    expect(config.apiUrl).toBe("https://api.example.com");
    expect(mockApi.url).toBe(config.apiUrl);
    expect(mockApi.isReady).toBe(true);
  });

  it("should use same config in different tests", () => {
    expect(config.timeout).toBe(5000);
  });

  afterEach(() => {
    mockApi.isReady = false;
  });

  afterAll(() => {
    config = {} as any;
  });
});
