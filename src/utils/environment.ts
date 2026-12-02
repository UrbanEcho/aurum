type Environment = "development" | "production";

// Keep logging synchronous and worker-safe. Browser bootstrap supplies the
// validated environment; workers and pre-bootstrap logs stay conservative.
let environment: Environment = "production";

export const initializeEnvironment = (value: Environment): void => {
  environment = value;
};

export const getEnvironment = (): Environment => environment;
