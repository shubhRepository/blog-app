import { SeedPostInput } from "@/types/post";

export const UNIFIED_SEED_POSTS: SeedPostInput[] = [
  {
    title: "The Clean Architecture: Scaling Microservices with Confidence",
    slug: "the-clean-architecture-scaling-microservices-with-confidence",
    category: "Architecture",
    readingTime: 12,
    status: "Published",
    tags: ["architecture", "microservices", "clean-code"],
    author: {
      name: "Marcus Thorne",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
      role: "Principal Architect at DevLog",
      bio: "Focuses on scalable cloud systems, functional programming, and developer productivity.",
    },
    date: "Oct 24, 2024",
    content: `In the rapidly evolving landscape of software engineering, the term "microservices" has moved from a buzzword to a foundational architectural pattern. However, as systems grow in complexity, the initial simplicity of distributed systems often morphs into what many call the "distributed monolith."

## The core principles of isolation

The success of any microservice depends heavily on its ability to encapsulate business logic while maintaining clear, contractual interfaces with external world. This is where Clean Architecture becomes indispensable. By separating concerns into distinct layers—Entities, Use Cases, Interface Adapters, and Frameworks—we ensure that our core business rules remain agnostic of the database or the UI.

\`\`\`csharp
// Example of a clean interface adapter
public interface UserRepository {
    Task<User> GetByIdAsync(Guid id);
    Task SaveAsync(User user);
}

// Core business logic remains pure
public class RegisterUserUseCase {
    private readonly UserRepository _repo;

    public async Task Execute(UserDto data) {
        // Validation and domain logic
    }
}
\`\`\`

One common pitfall is the leakage of infrastructure details into the domain layer. When your domain models are decorated with ORM attributes or JSON serialization hints, you've already lost the battle for purity. The goal is to make the core of your application "screaming" its intent, not its implementation.

## Data Consistency and Orchestration

Managing state across services requires more than just REST calls. We must embrace eventual consistency through event-driven patterns. Utilizing a robust message broker ensures that services remain decoupled, even when a direct dependency would seem easier in the short term.

Consider the Saga pattern for long-lived transactions. Instead of a single distributed transaction, each service performs a local transaction and publishes an event to trigger the next step. If a step fails, compensating transactions are executed to maintain data integrity across the system.`,
  },
  {
    title: "Optimizing React Rendering Performance",
    slug: "optimizing-react-rendering-performance",
    category: "Frontend",
    readingTime: 6,
    status: "Published",
    tags: ["react", "performance", "web-dev"],
    author: "Alex Rivera",
    date: "Oct 24, 2024",
    content: `React is fast by default, but complex applications often experience sluggishness due to unnecessary re-renders. Understanding how React's reconciliation engine works is key to building highly responsive user interfaces.

## Memoization and Reference Stability

Use hooks like \`useMemo\` and \`useCallback\` to preserve object reference identities across renders. Be careful to specify correct dependency arrays to avoid stale closures.

\`\`\`javascript
const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);
\`\`\`

## Analyzing Rendering Paths

Use the React DevTools Profiler to inspect component render timings and identify hotspots. Focus optimization efforts on components experiencing high render frequencies or long render durations.`,
  },
  {
    title: "Deep Dive into Kubernetes Networking",
    slug: "deep-dive-into-kubernetes-networking",
    category: "DevOps",
    readingTime: 9,
    status: "Draft",
    tags: ["devops", "k8s", "networking"],
    author: "Sarah Chen",
    date: "Oct 22, 2024",
    content: `Kubernetes networking is often considered complex, but it relies on a few fundamental concepts. Every Pod gets its own IP address, and all Pods can communicate with each other directly without NAT.

## The CNI Plugin Model

The Container Network Interface (CNI) defines how network plugins configure networking for Pods. Plugins like Calico, Flannel, and Cilium use different mechanisms to route traffic across nodes.

## Service Discovery and Routing

Kube-proxy routes traffic destined for Kubernetes Services to the correct backend Pods using iptables or IPVS rules. CoreDNS resolves service names to ClusterIPs dynamically.`,
  },
  {
    title: "Understanding Rust Ownership",
    slug: "understanding-rust-ownership",
    category: "Backend Systems",
    readingTime: 10,
    status: "Published",
    tags: ["rust", "systems", "programming"],
    author: "Alex Rivera",
    date: "Oct 15, 2024",
    content: `Rust achieves memory safety without a garbage collector through its ownership model. This model consists of three rules: each value has an owner, there can only be one owner at a time, and the value is dropped when the owner goes out of scope.

## Borrowing and Lifetimes

Rust allows borrowing values through references. You can have either one mutable reference or any number of immutable references, but not both simultaneously. Lifetimes tell the compiler how long references are valid.

\`\`\`rust
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}
\`\`\`

This compiler-enforced safety avoids common memory issues like use-after-free and data races.`,
  },
  {
    title: "Serverless Functions vs Containerized Apps",
    slug: "serverless-functions-vs-containerized-apps",
    category: "DevOps",
    readingTime: 8,
    status: "Archived",
    tags: ["cloud", "architecture", "aws"],
    author: "Admin",
    date: "Sep 30, 2024",
    content: `Choosing between serverless functions (like AWS Lambda) and containerized apps (like ECS or Kubernetes) involves balancing cold starts, scaling speed, and cost.

## Cold Starts and Execution Limits

Serverless functions scale rapidly but suffer from cold starts when initializing new instances. Containers take longer to scale but have constant runtime resources.

## Cost Structure and Utilization

Serverless is highly cost-effective for event-driven, intermittent workloads. For high-volume, continuous traffic, containerized applications are usually much cheaper.`,
  },
  {
    title: "Scaling Micro-Frontends in Enterprise",
    slug: "scaling-micro-frontends-in-enterprise",
    category: "Frontend",
    readingTime: 12,
    status: "Published",
    tags: ["architecture", "frontend", "teams"],
    author: "Sarah Chen",
    date: "Sep 25, 2024",
    content: `Micro-frontends allow independent teams to build, deploy, and scale separate parts of a web application. However, coordinating shared dependencies, routing, and global state requires careful planning.

## Orchestration Strategies

You can compose micro-frontends at build time (e.g., npm packages) or runtime (e.g., Module Federation). Runtime composition offers greater independence but requires robust runtime testing.

## Sharing State and Styling

Use custom events or lightweight pub/sub systems for cross-micro-frontend communication instead of shared global state stores. Scope styling using Tailwind, CSS modules, or Shadow DOM.`,
  },
  {
    title: "Fine-Tuning LLMs for Technical Domains",
    slug: "fine-tuning-llms-for-technical-domains",
    category: "AI & ML",
    readingTime: 15,
    status: "Draft",
    tags: ["ai", "ml", "llm"],
    author: "Mark Thompson",
    date: "Sep 18, 2024",
    content: `General-purpose large language models (LLMs) often struggle with niche technical documentation. Fine-tuning models on domain-specific datasets significantly increases instruction-following accuracy.

## Preparing the Dataset

Collect high-quality documentation, API references, and clean codebase repositories. Filter out noisy datasets and format the data as instruction-response pairs.

## Training Parameters

Use techniques like LoRA (Low-Rank Adaptation) to train models efficiently on consumer-grade hardware. Monitor training loss and evaluate outputs against benchmark test sets.`,
  },
  {
    title: "Zero-Downtime Deployments with Kubernetes",
    slug: "zero-downtime-deployments-with-kubernetes",
    category: "DevOps",
    readingTime: 8,
    status: "Published",
    tags: ["devops", "k8s", "deployment"],
    author: "Alex Rivera",
    date: "Sep 10, 2024",
    content: `Deploying code updates without interrupting user traffic is critical for high-availability systems. Kubernetes provides native deployment strategies to achieve zero-downtime upgrades.

## Rolling Updates and Probes

Configure RollingUpdate deployments with appropriate maxSurge and maxUnavailable values. Define readiness and liveness probes to prevent routing traffic to uninitialized pods.

\`\`\`yaml
spec:
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
\`\`\`

## Service Mesh and Canary Releases

Use a service mesh like Istio or Linkerd to split traffic between stable and canary versions based on custom weights, enabling safe production validation of new releases.`,
  },
  {
    title: "Designing Resilient Event-Driven Microservices",
    slug: "designing-resilient-event-driven-microservices",
    category: "Architecture",
    readingTime: 12,
    status: "Published",
    tags: ["architecture", "microservices", "event-driven"],
    author: "Admin",
    date: "Oct 24, 2024",
    content: `Event-driven microservices communicate asynchronously using events. This architecture offers loose coupling but introduces eventual consistency and state management challenges.

## Outbox Pattern and Event Delivery

Use the Transactional Outbox pattern to save events in the same database transaction as the business state update, ensuring at-least-once event delivery.

## Handling Duplicates

Implement idempotency in event consumers to safely handle duplicate message deliveries, checking processed event IDs before executing actions.`,
  },
  {
    title: "Memory Management in Modern Garbage Collectors",
    slug: "memory-management-in-modern-garbage-collectors",
    category: "Performance",
    readingTime: 18,
    status: "Published",
    tags: ["performance", "memory", "jvm"],
    author: "Mark Thompson",
    date: "Oct 20, 2024",
    content: `Modern garbage collectors like ZGC and Shenandoah in the JVM are designed to achieve sub-millisecond pause times even on multi-terabyte heaps.

## Colored Pointers and Load Barriers

ZGC uses colored pointers to store metadata directly inside reference pointers. Load barriers intercept pointer reads and repair references concurrently during collection.

## Concurrent Compaction

Compacting the heap concurrently avoids long "stop-the-world" pauses. Threads update object references dynamically while the collector moves objects.`,
  },
  {
    title: "The Evolution of CSS: Container Queries and Beyond",
    slug: "the-evolution-of-css-container-queries-and-beyond",
    category: "Frontend",
    readingTime: 8,
    status: "Published",
    tags: ["css", "frontend", "responsive"],
    author: "Sarah Chen",
    date: "Oct 15, 2024",
    content: `CSS container queries are a major step forward for responsive web design, allowing components to adapt to their parent container's width instead of the viewport width.

## Defining Containment Contexts

Define parent elements as container contexts using the \`container-type\` property.

\`\`\`css
.card-container {
  container-type: inline-size;
}
\`\`\`

## Querying Parent Contexts

Use \`@container\` rules to apply styles based on the container's inline size.

\`\`\`css
@container (min-width: 400px) {
  .card-layout {
    display: flex;
  }
}
\`\`\`

This enables highly modular component styles that adapt cleanly to various sidebar, grid, and main layout slots.`,
  },
];
