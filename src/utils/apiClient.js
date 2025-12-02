const isAbsoluteUrl = (url = "") => /^https?:\/\//i.test(url);

const inferLocalBackend = () => {
  if (typeof window === "undefined") {
    return "http://localhost:3001";
  }

  const { origin } = window.location;
  if (origin.includes("localhost:3000")) {
    return "http://localhost:3001";
  }

  return origin;
};

export const buildBackendUrl = (endpoint = "") => {
  if (isAbsoluteUrl(endpoint)) {
    return endpoint;
  }

  const base =
    (process.env.REACT_APP_API_BASE_URL &&
      process.env.REACT_APP_API_BASE_URL.replace(/\/$/, "")) ||
    inferLocalBackend();

  const sanitizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  return `${base}${sanitizedEndpoint}`;
};

export const submitLead = async ({
  endpoint,
  payload,
  webhookUrl,
  requestInit = {},
}) => {
  if (!endpoint) {
    throw new Error("submitLead: endpoint is required");
  }

  const targets = [buildBackendUrl(endpoint)];
  if (webhookUrl) {
    targets.push(webhookUrl);
  }

  let lastError;

  for (const target of targets) {
    try {
      const response = await fetch(target, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(requestInit.headers || {}),
        },
        body: JSON.stringify(payload),
        ...requestInit,
      });

      if (!response.ok) {
        throw new Error(
          `Request to ${target} failed with status ${response.status}`
        );
      }

      return response.json();
    } catch (error) {
      lastError = error;
      console.warn("submitLead: target failed", target, error);
    }
  }

  throw lastError || new Error("All lead submission attempts failed");
};


