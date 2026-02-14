## Database Section

### 1. Count Customers from Germany
```sql
SELECT COUNT(customerId) AS total
FROM Customers
WHERE country LIKE '%Germany%';
```

### 2. Countries with ≥ 5 Customers
```sql
SELECT COUNT(customerId) AS total, country
FROM Customers
GROUP BY country
HAVING COUNT(customerId) >= 5
ORDER BY total DESC;
```

### 3. Customers with ≥ 5 Orders + Order Stats
```sql
SELECT
  a.customerName,
  COUNT(b.customerId) AS OrderCount,
  MIN(b.orderDate) AS FirstOrder,
  MAX(b.orderDate) AS LastOrder
FROM Customers a
LEFT JOIN Orders b
  ON a.customerId = b.customerId
GROUP BY a.customerId, a.customerName
HAVING COUNT(b.customerId) >= 5
ORDER BY LastOrder DESC;
```

## JavaScript / TypeScript Section

### 1. Title Case Function (TypeScript)
```ts
function titleCase(str: string): string {
  return str
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
```

### 2. Delay Utility Function
```ts
function delay(ms: number): Promise<void> {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}
```

### 2.5. Async Processing Example
```ts
function fetchData(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!url) {
        reject("URL is required");
      } else {
        resolve(`Data from ${url}`);
      }
    }, 1000);
  });
}

function processData(data: string): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!data) {
        reject("Data is required");
      } else {
        resolve(data.toUpperCase());
      }
    }, 1000);
  });
}

async function run() {
  try {
    const data = await fetchData("https://example.com");
    const processedData = await processData(data);
    console.log("Processed Data:", processedData);
  } catch (err: any) {
    if (err.includes("URL")) {
      console.error("Fetch Error:", err);
    } else {
      console.error("Process Error:", err);
    }
  }
}

run();
```

### 3–4. Realtime Chat Using WebSockets, Vue.js, and TypeScript

This project uses **pnpm** as the package manager. Please install it first if you don’t already have it.

#### Prerequisites
* Node.js installed
* pnpm installed globally

Install pnpm (if not installed):
```bash
npm install -g pnpm
```

#### Installation & Setup

##### 1. Install root dependencies
```bash
pnpm install
```

##### 2. Install server dependencies
```bash
cd chat-server
pnpm install
```

##### 3. Start the server
```bash
pnpm run server
```

##### 4. Start the client (in a new terminal)
Go back to the project root:
```bash
cd ..
pnpm dev
```

##### Usage
1. Open the app in **two browser windows**.
2. Start chatting in realtime.

#### Notes
* Make sure the server is running before starting the client.
* If ports are already in use, change them in the configuration.

## Vue.js Section

### Reactivity & Common Issues
- Vue tracks dependencies via getters/setters (Vue 2) or Proxy (Vue 3).
- Updates only affected components when state changes.
- Issues:
  - Adding new object properties (Vue 2 limitation)
  - Direct array index assignment
  - Destructuring reactive objects
  - Mutating props

### Data Flow Between Components
- Parent → Child: `props`
- Child → Parent: `$emit`
- Siblings: parent mediator or store
- Deep tree: `provide/inject` or global store
- Pattern: **one-way data flow**

### Common Causes of Memory Leaks
- Unremoved event listeners
- Unstopped watchers/intervals
- Persistent subscriptions (WebSocket, RxJS)
- Third-party DOM references

**Solutions**
- Cleanup in `onUnmounted`
- Store and call cleanup handlers
- Avoid unnecessary globals

### State Management Used
- Pinia (preferred, modular, TS-friendly)
- Vuex (legacy projects)
- Strategy:
  - Local → component state
  - Shared → store
  - Server → API cache layer

### Pre-rendering vs SSR
| Feature     | Pre-render (SSG) | SSR           |
| ----------- | ---------------- | ------------- |
| Render time | Build            | Request       |
| Speed       | Fast             | Medium        |
| Best for    | Static pages     | Dynamic pages |
| SEO         | Excellent        | Excellent     |
| Server load | Low              | Higher        |

## Website Security Best Practices Section

### Critical (Must Have)
1. **Use HTTPS everywhere**
   - Enforce TLS + HSTS
   - Redirect HTTP → HTTPS

2. **Authentication & Authorization**
   - Hash passwords with bcrypt/argon2
   - Implement MFA
   - Use least-privilege access
   - Rotate secrets regularly

3. **Input Validation & Output Encoding**
   - Prevent XSS, SQL Injection, Command Injection
   - Validate server-side, never trust client input

4. **Secure Session Management**
   - HttpOnly + Secure + SameSite cookies
   - Short session lifetime
   - Regenerate session IDs after login

5. **Protect Against OWASP Top 10**
   - Injection
   - Broken auth
   - Sensitive data exposure
   - Security misconfiguration
   - XSS
   - Insecure deserialization
   - Using vulnerable dependencies
   - Insufficient logging

### High Priority
6. **CSRF Protection**
   - CSRF tokens
   - SameSite cookies

7. **Rate Limiting & Brute Force Protection**
   - Login throttling
   - CAPTCHA if needed
   - IP reputation filtering

8. **Secure Headers**
   - Content-Security-Policy
   - X-Frame-Options
   - X-Content-Type-Options
   - Referrer-Policy

9. **Dependency Security**
   - Regular updates
   - Use lockfiles
   - Run vulnerability scans

10. **Secrets Management**
    - Never store secrets in repo
    - Use environment variables or secret managers

### Medium Priority
11. **Logging & Monitoring**
    - Track auth events
    - Alert on anomalies
    - Centralized logs

12. **File Upload Security**
    - Restrict MIME types
    - Scan files
    - Store outside public directory

13. **API Security**
    - Validate tokens
    - Use scopes
    - Version APIs

14. **Database Security**
    - Parameterized queries
    - DB user permissions
    - Encrypt backups

15. **Error Handling**
    - Do not expose stack traces
    - Generic error messages for users

### Advanced / Production Hardening
16. **Zero Trust Architecture**
17. **WAF (Web Application Firewall)**
18. **DDoS Protection**
19. **Content Isolation / Sandboxing**
20. **Security Testing**
    - SAST
    - DAST
    - Pen testing
21. **Secure CI/CD Pipeline**
    - Signed builds
    - Artifact scanning

### Engineering Best Practices
22. **Principle of Least Privilege**
23. **Defense in Depth**
24. **Fail Securely**
25. **Security by Design**

### Quick Summary Rule
> Validate input, encode output, authenticate properly, encrypt everything, log events, and keep dependencies updated.

## Website Performance Best Practices Section

### Critical (Highest Impact)
1. **Optimize Asset Delivery**
   - Compress with Brotli/Gzip
   - Minify CSS, JS, HTML
   - Use modern formats (WebP, AVIF)

2. **Use CDN**
   - Serve static assets from edge locations
   - Reduce latency globally

3. **Reduce JavaScript Payload**
   - Code splitting
   - Tree shaking
   - Lazy loading modules/components

4. **Efficient Caching Strategy**
   - Cache-Control headers
   - Immutable assets with hashes
   - Browser + CDN caching

5. **Optimize Images**
   - Responsive images (`srcset`)
   - Lazy loading
   - Proper sizing (never scale via CSS only)

### High Priority
6. **Avoid Render Blocking Resources**
   - Defer non-critical JS
   - Inline critical CSS
   - Preload key resources

7. **Server Performance**
   - Use HTTP/2 or HTTP/3
   - Keep-alive connections
   - Optimize DB queries
   - Use connection pooling

8. **Reduce Network Requests**
   - Bundle small assets
   - Use SVG icons instead of multiple images

9. **Database Optimization**
   - Index frequently queried fields
   - Avoid N+1 queries
   - Use pagination

10. **Use Efficient Rendering Strategies**
    - SSR for faster first paint
    - SSG for static pages
    - Streaming responses when possible

### Medium Priority
11. **Frontend Rendering Optimization**
    - Memoization
    - Virtualized lists
    - Avoid unnecessary re-renders

12. **Preloading & Prefetching**
    - Preload critical assets
    - Prefetch likely next routes

### Infrastructure-Level Performance
13. **Load Balancing**
14. **Horizontal Scaling**
15. **Autoscaling**
16. **Background Jobs for Heavy Tasks**
17. **Queue Systems (RabbitMQ, Kafka)**

### Engineering Principles
18. **Measure Before Optimizing**
19. **Optimize Critical Path First**
20. **Ship Less Code**
21. **Progressive Enhancement**
22. **Graceful Degradation**

## Golang Section
```go
package main

import (
	"fmt"
	"regexp"
	"strings"
)

func wordFrequency(input string) map[string]int {
	// convert to lowercase
	input = strings.ToLower(input)

	// remove punctuation using regex (keep letters + numbers + spaces)
	re := regexp.MustCompile(`[^\w\s]`)
	clean := re.ReplaceAllString(input, "")

	// split into words
	words := strings.Fields(clean)

	// count frequency
	freq := make(map[string]int)
	for _, w := range words {
		freq[w]++
	}

	return freq
}

func main() {
	text := "Four, One two two three Three three four four four"
	result := wordFrequency(text)

	for word, count := range result {
		fmt.Println(word, "=>", count)
	}
}
```

## Tools Section
1. Git 5
2. Redis 5
3. VSCode 5
4. Linux 5
5. AWS 5
6. Unit Testing 5
7. Kanban 5
