# Advanced Topics

## Proxy Rotation

Crawler supports HTTP and HTTPS proxies with optional basic authentication. Proxies are rotated round-robin across requests.

### Basic Proxy

```ts
const result = await crawl({
  url: "https://example.com",
  proxies: ["https://proxy.example.com:8080"],
  extractAs: "markdown",
});
```

### Proxy with Authentication

```ts
const result = await crawl({
  url: "https://example.com",
  proxies: ["https://user:pass@proxy.example.com:8080"],
  extractAs: "markdown",
});
```

### Environment Variable

```bash
export CRAWLER_PROXIES="https://proxy1:8080, https://proxy2:8080"
```

### Behavior

- Proxies are selected round-robin per request
- Authenticated proxies automatically add `Proxy-Authorization` header
- Only `http` and `https` proxy schemes are supported

## User-Agent Rotation

Rotate through a pool of user-agents to distribute crawl identity across requests.

```ts
const result = await crawl({
  url: "https://example.com",
  userAgents: ["Bot/1.0", "Bot/2.0", "Bot/3.0"],
  extractAs: "markdown",
});
```

### Environment Variable

```bash
export CRAWLER_USER_AGENTS="Bot/1.0, Bot/2.0, Bot/3.0"
```

## Rate Limiting

Per-hostname rate limiting prevents overwhelming target servers.

```ts
const result = await crawl({
  url: "https://example.com",
  rateLimitMs: 1000,
  extractAs: "markdown",
});
```

### Behavior

- Rate limit is applied per hostname, not per URL
- Token-bucket style with burst allowance
- Default is 1000ms between requests to the same host

### Environment Variable

```bash
export CRAWLER_RATE_LIMIT_MS="500"
```

## Retry Logic

Automatic retries with exponential backoff for transient failures.

```ts
const result = await crawl({
  url: "https://example.com",
  maxRetries: 5,
  extractAs: "markdown",
});
```

### Behavior

- Retries on network errors and 5xx responses
- Exponential backoff: `min(1000 * 2^attempt, 30000) + random jitter`
- Honors `Retry-After` header on 429 responses
- `retriesUsed` in `CrawlResult` shows how many retries occurred

### Environment Variable

```bash
export CRAWLER_MAX_RETRIES="3"
```

## Middleware Hooks

Hooks let you intercept and modify requests, responses, and extracted content.

### onRequest

Modify the fetch `RequestInit` before the request is sent.

```ts
hooks: {
  onRequest: (url, init) => {
    console.log("Requesting:", url);
    init.headers = {
      ...init.headers,
      "X-Custom-Header": "value",
    };
    return init;
  },
}
```

### onResponse

Inspect or modify the response before extraction.

```ts
hooks: {
  onResponse: (url, response) => {
    console.log(`Response: ${response.status} ${url}`);
    if (response.status === 429) {
      // handle rate limit
    }
    return response;
  },
}
```

### onExtract

Modify extracted content before it is returned.

```ts
hooks: {
  onExtract: (url, content, contentType) => {
    if (contentType.includes("text/html")) {
      return content.replace(/<script\b[^>]*>/gi, "");
    }
    return content;
  },
}
```

## JS Rendering

Enable Playwright rendering for JavaScript-heavy pages.

```ts
const result = await crawl({
  url: "https://example.com",
  renderJs: true,
  renderOptions: {
    timeout: 15000,
    waitForSelector: "h1",
  },
  extractAs: "markdown",
});
```

### Requirements

- Playwright must be installed: `pnpm add -D playwright`
- Run `npx playwright install chromium` to download the browser
- Playwright is an optional dependency — crawler returns `fetchError` if not installed

### Options

| Option            | Type     | Default | Description                              |
| ----------------- | -------- | ------- | ---------------------------------------- |
| `timeout`         | `number` | `30000` | Navigation timeout in ms                 |
| `waitForSelector` | `string` | -       | Wait for this selector before extracting |

## Robots.txt

Crawler caches robots.txt per hostname for 1 hour and respects `Disallow` rules.

```ts
const result = await crawl({
  url: "https://example.com/private",
  respectRobots: true,
});

console.log(result.robotsBlocked); // true if disallowed
```

### Behavior

- Fetches `/robots.txt` once per host, caches for 1 hour
- If robots.txt fetch fails, allows the request
- `robotsBlocked` is set to `true` when a path is disallowed
- Can be disabled per-request with `respectRobots: false`

## Environment Variables

| Variable                      | Description                     | Default |
| ----------------------------- | ------------------------------- | ------- |
| `CRAWLER_USER_AGENTS`         | Comma-separated user-agent pool | -       |
| `CRAWLER_PROXIES`             | Comma-separated proxy URLs      | -       |
| `CRAWLER_RATE_LIMIT_MS`       | Per-host rate limit             | `1000`  |
| `CRAWLER_RESPECT_ROBOTS`      | Honor robots.txt                | `true`  |
| `CRAWLER_MAX_RETRIES`         | Max retry attempts              | `3`     |
| `CRAWLER_DEFAULT_CONCURRENCY` | Default concurrency             | `5`     |
