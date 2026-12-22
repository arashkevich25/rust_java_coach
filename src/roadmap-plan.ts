import type { Language } from './curriculum'

export interface RoadmapTask {
  id: string
  title: string
  description: string
  topics: string[]
  relatedExerciseId?: string
}

export interface RoadmapStage {
  title: string
  summary: string
  tasks: RoadmapTask[]
}

export const roadmapStages: Record<Language, RoadmapStage[]> = {
  Rust: [
    {
      title: 'Language foundations',
      summary: 'Build fluency with types, control flow, functions, strings, and collections.',
      tasks: [
        {
          id: 'rust-plan-parse-input',
          title: 'Build a typed input parser',
          description: 'Parse a line into a typed command and report malformed input explicitly.',
          topics: ['Types', 'Control flow', 'Error handling'],
          relatedExerciseId: 'rust-parse-sum',
        },
        {
          id: 'rust-plan-sequence-summary',
          title: 'Summarize a sequence',
          description: 'Use a borrowed slice and a Vec to return useful statistics, including a defined empty-input result.',
          topics: ['Functions', 'Slices', 'Collections'],
        },
        {
          id: 'rust-plan-unicode-scan',
          title: 'Scan text safely',
          description: 'Count or compare Unicode characters without indexing into UTF-8 bytes.',
          topics: ['Strings', 'Characters', 'Iterators'],
        },
      ],
    },
    {
      title: 'Ownership and error handling',
      summary: 'Use borrowing and explicit error values to make APIs safe and predictable.',
      tasks: [
        {
          id: 'rust-plan-borrowed-transform',
          title: 'Transform borrowed data',
          description: 'Write a stable slice transformation that avoids taking ownership or cloning each element.',
          topics: ['Ownership', 'Borrowing', 'Slices'],
        },
        {
          id: 'rust-plan-result-parser',
          title: 'Return meaningful parse errors',
          description: 'Parse several fields into a Result and propagate failures without panicking or hiding them.',
          topics: ['Result', 'Error handling', '? operator'],
        },
        {
          id: 'rust-plan-lifetime-view',
          title: 'Return a view into input',
          description: 'Find and return a borrowed substring, compare lifetime elision with an explicit annotation, and use borrow-checker feedback to avoid unnecessary clones.',
          topics: ['Lifetimes', 'Elision and annotations', 'Borrow checker', 'Strings'],
        },
      ],
    },
    {
      title: 'Types, traits, and tooling',
      summary: 'Model domain rules explicitly and organize reusable, tested code.',
      tasks: [
        {
          id: 'rust-plan-state-machine',
          title: 'Model a state machine',
          description: 'Represent states and events with enums, then handle every valid case with exhaustive matching.',
          topics: ['Enums', 'Pattern matching', 'Structs'],
        },
        {
          id: 'rust-plan-generic-collection',
          title: 'Write a generic collection operation',
          description: 'Implement a reusable operation with the smallest trait bounds it needs.',
          topics: ['Traits', 'Generics', 'Collections'],
        },
        {
          id: 'rust-plan-tested-crate',
          title: 'Package and test a small crate',
          description: 'Separate a public API into modules and add unit tests for empty, typical, and boundary inputs.',
          topics: ['Cargo', 'Modules', 'Testing'],
        },
      ],
    },
    {
      title: 'Concurrency and production',
      summary: 'Coordinate work safely and apply the language in a small production-style project.',
      tasks: [
        {
          id: 'rust-plan-shared-state',
          title: 'Share state safely between threads',
          description: 'Use owned shared state with synchronization, and explain why the chosen types are thread-safe.',
          topics: ['Concurrency', 'Threads', 'Arc', 'Mutex'],
        },
        {
          id: 'rust-plan-message-workers',
          title: 'Coordinate workers with messages',
          description: 'Send work to worker threads over channels and define how workers shut down cleanly.',
          topics: ['Channels', 'Message passing', 'Ownership'],
        },
        {
          id: 'rust-plan-async-project',
          title: 'Build a small asynchronous client',
          description: 'Make concurrent requests, handle failures, and document how to run and test the project.',
          topics: ['Async', 'Error handling', 'Project structure'],
        },
      ],
    },
    {
      title: 'Advanced ownership, types, and errors',
      summary: 'Design APIs with explicit ownership, type-level guarantees, and recoverable errors.',
      tasks: [
        {
          id: 'rust-plan-ownership-toolbox',
          title: 'Choose ownership tools intentionally',
          description: 'Implement a resource-owning Drop type and compare stack/heap ownership with Box, Rc, Arc, Cow, and interior mutability; use borrow-checker feedback to avoid unnecessary clones.',
          topics: ['Box', 'Rc and Arc', 'Cow', 'Drop', 'Interior mutability'],
        },
        {
          id: 'rust-plan-type-invariants',
          title: 'Encode invariants in types',
          description: 'Use typestate, const generics, PhantomData, and Pin/Unpin where they make invalid states harder to express; explain variance and review custom DST trade-offs.',
          topics: ['Typestate', 'Const generics', 'PhantomData', 'Pin and Unpin', 'Custom DSTs'],
        },
        {
          id: 'rust-plan-trait-architecture',
          title: 'Build advanced trait abstractions',
          description: 'Use associated types or GATs, marker and extension traits, supertraits, defaults, and trait objects; compare dispatch and implement const traits or trait aliases only where the selected toolchain supports them.',
          topics: ['Associated types', 'GATs', 'Trait objects', 'Extension traits', 'Marker traits', 'Const traits'],
        },
        {
          id: 'rust-plan-error-context',
          title: 'Add context to application errors',
          description: 'Create a library error with thiserror and an application boundary with anyhow; preserve context, use Result combinators, and avoid panic-based control flow.',
          topics: ['thiserror', 'anyhow', 'Error context', 'Recovery', 'Panic-free APIs'],
        },
      ],
    },
    {
      title: 'Macros, testing, and Cargo engineering',
      summary: 'Automate repetitive code, test public contracts, and ship reproducible crates.',
      tasks: [
        {
          id: 'rust-plan-procedural-macro',
          title: 'Build a procedural macro',
          description: 'Create a derive, attribute, or function-like procedural macro with syn and quote; account for spans and hygiene, test it, and inspect its expansion while debugging.',
          topics: ['Procedural macros', 'Derive and attribute macros', 'Function-like macros', 'syn and quote', 'Hygiene and spans'],
        },
        {
          id: 'rust-plan-verification-suite',
          title: 'Test behavior beyond happy paths',
          description: 'Combine unit and integration tests with doctests, compile-fail cases, property tests, fuzzing, Miri, and Criterion benchmarks where appropriate.',
          topics: ['proptest', 'cargo-fuzz', 'Doctests', 'Compile-fail tests', 'Miri', 'Criterion'],
        },
        {
          id: 'rust-plan-cargo-delivery',
          title: 'Prepare a crate for release',
          description: 'Organize a Cargo workspace with feature flags and build.rs, keep a reproducible lockfile, enforce Clippy pedantic checks in CI across targets, document compiling examples, audit dependencies, and tune release settings.',
          topics: ['Cargo workspaces', 'Features', 'build.rs', 'Clippy pedantic', 'CI and cross-platform builds', 'Dependency audits', 'Documentation'],
        },
      ],
    },
    {
      title: 'Async and parallel systems',
      summary: 'Choose async runtimes and parallel patterns that fit the workload and cancellation model.',
      tasks: [
        {
          id: 'rust-plan-async-runtime',
          title: 'Choose and use an async runtime',
          description: 'Implement a small service with Tokio or async-std; explain Future polling, executor choice, Pin/Unpin, and an async-trait strategy.',
          topics: ['Tokio', 'async-std', 'Future', 'Pin and Unpin', 'Async traits'],
        },
        {
          id: 'rust-plan-async-cancellation',
          title: 'Make async work cancellation-safe',
          description: 'Process a stream, coordinate branches with select!, and define what state remains valid when an operation is cancelled.',
          topics: ['Streams', 'select!', 'Cancellation', 'Executor behavior'],
        },
        {
          id: 'rust-plan-parallel-patterns',
          title: 'Scale parallel work safely',
          description: 'Compare scoped threads and actors with Rayon or Crossbeam; document atomic ordering, thread-pool design, and the invariants that prevent data races in lock-free or work-stealing code.',
          topics: ['Actors and channels', 'Atomics', 'Lock-free structures', 'Rayon', 'Crossbeam', 'Thread pools', 'Work stealing'],
        },
      ],
    },
    {
      title: 'Memory safety, FFI, and constrained targets',
      summary: 'Keep low-level boundaries small, documented, and testable across target environments.',
      tasks: [
        {
          id: 'rust-plan-memory-strategies',
          title: 'Select a memory strategy',
          description: 'Measure stack and heap use, then assess a custom allocator, arena, or pool; check for leaks and avoid allocations in a hot path when justified.',
          topics: ['Allocators', 'Arenas and pools', 'Memory leaks', 'Zero-allocation APIs'],
        },
        {
          id: 'rust-plan-unsafe-boundary',
          title: 'Isolate and verify unsafe code',
          description: 'Keep unsafe operations inside a small safe abstraction, document each safety invariant, and exercise the boundary with Miri and tests.',
          topics: ['Unsafe guidelines', 'Safety invariants', 'Miri', 'Memory safety'],
        },
        {
          id: 'rust-plan-ffi-boundary',
          title: 'Design a stable C interface',
          description: 'Define ownership and callback rules, translate errors, generate headers with cbindgen or bindings with bindgen, and test the ABI from a C consumer.',
          topics: ['FFI', 'cbindgen', 'bindgen', 'Callbacks', 'ABI stability'],
        },
        {
          id: 'rust-plan-constrained-target',
          title: 'Target a constrained platform',
          description: 'Build a no_std component for an embedded or OS-facing target; document cross-compilation, hardware abstraction, driver and file/network interfaces, heap limits, interrupt/DMA safety, real-time behavior, and power constraints.',
          topics: ['no_std', 'Embedded', 'OS and device drivers', 'Filesystems and networking', 'Interrupts and DMA', 'Real-time and power', 'Cross-compilation'],
        },
      ],
    },
    {
      title: 'Performance and WebAssembly',
      summary: 'Profile before optimizing, and package Rust for browser or WASI environments.',
      tasks: [
        {
          id: 'rust-plan-performance-profile',
          title: 'Optimize from measurements',
          description: 'Benchmark a real workload, profile memory layout and cache behavior, and measure zero-allocation or SIMD changes before enabling LTO or profile-guided optimization.',
          topics: ['Criterion', 'Zero-allocation APIs', 'SIMD', 'Memory layout', 'Cache efficiency', 'LTO', 'PGO'],
        },
        {
          id: 'rust-plan-const-evaluation',
          title: 'Move suitable work to compile time',
          description: 'Use const evaluation and const generics for a bounded problem, then verify the result and generated code against a runtime baseline.',
          topics: ['Const evaluation', 'Const generics', 'Compile-time guarantees', 'Assembly inspection'],
        },
        {
          id: 'rust-plan-wasm-target',
          title: 'Ship a WebAssembly module',
          description: 'Expose a small API with wasm-bindgen, handle JavaScript memory ownership, check browser compatibility, module size and performance, and compare WASI constraints.',
          topics: ['WebAssembly', 'wasm-bindgen', 'JavaScript interop', 'WASI', 'Size optimization'],
        },
      ],
    },
  ],
  Java: [
    {
      title: 'Language foundations',
      summary: 'Practice Java types, control flow, methods, objects, arrays, and strings.',
      tasks: [
        {
          id: 'java-plan-validated-input',
          title: 'Validate parsed input',
          description: 'Convert text into typed values and report invalid input without relying on magic sentinel values.',
          topics: ['Types', 'Control flow', 'Exceptions'],
          relatedExerciseId: 'java-checked-sum',
        },
        {
          id: 'java-plan-domain-model',
          title: 'Model a small domain',
          description: 'Represent immutable data with records and put behavior on the type that owns the relevant state.',
          topics: ['Classes', 'Objects', 'Records'],
        },
        {
          id: 'java-plan-array-text',
          title: 'Process arrays and Unicode text',
          description: 'Write a linear array operation and handle supplementary Unicode characters as code points.',
          topics: ['Arrays', 'Strings', 'Methods'],
        },
      ],
    },
    {
      title: 'Collections and core APIs',
      summary: 'Use collections, generics, exceptions, optionals, and streams to solve everyday problems.',
      tasks: [
        {
          id: 'java-plan-generic-index',
          title: 'Build a generic frequency index',
          description: 'Count values with a Map while preserving a clear contract for absent keys and empty input.',
          topics: ['Generics', 'Collections', 'Map'],
        },
        {
          id: 'java-plan-explicit-failure',
          title: 'Handle failures explicitly',
          description: 'Parse and validate a batch of values, keeping malformed input distinct from a valid empty result.',
          topics: ['Exceptions', 'Optional', 'Validation'],
        },
        {
          id: 'java-plan-stream-transform',
          title: 'Compose a collection transformation',
          description: 'Filter, map, and collect a result with streams without mutating the source collection.',
          topics: ['Stream API', 'Functional interfaces', 'Collections'],
        },
      ],
    },
    {
      title: 'Testing and engineering workflow',
      summary: 'Structure code behind stable APIs and make changes verifiable.',
      tasks: [
        {
          id: 'java-plan-interface-design',
          title: 'Design an interface around behavior',
          description: 'Separate an implementation from its callers and use generics where they improve type safety.',
          topics: ['Interfaces', 'Generics', 'Design'],
        },
        {
          id: 'java-plan-boundary-tests',
          title: 'Test boundary behavior',
          description: 'Add automated tests for normal, empty, invalid, and boundary inputs using a Java test framework.',
          topics: ['JUnit', 'Testing', 'Build tools'],
        },
        {
          id: 'java-plan-packaged-app',
          title: 'Package a small Java application',
          description: 'Organize source and tests, declare dependencies, and document repeatable build and run commands.',
          topics: ['Maven or Gradle', 'Project structure', 'Documentation'],
        },
      ],
    },
    {
      title: 'JVM and backend development',
      summary: 'Apply Java to concurrent, data-backed services with explicit operational behavior.',
      tasks: [
        {
          id: 'java-plan-managed-concurrency',
          title: 'Run work with managed concurrency',
          description: 'Submit independent tasks to an ExecutorService, handle failures, and always shut it down.',
          topics: ['Concurrency', 'Executors', 'JVM'],
        },
        {
          id: 'java-plan-database-access',
          title: 'Persist data safely',
          description: 'Use parameterized JDBC statements and a transaction boundary for a multi-step update.',
          topics: ['SQL', 'JDBC', 'Transactions'],
        },
        {
          id: 'java-plan-rest-endpoint',
          title: 'Expose a validated REST endpoint',
          description: 'Build a small Spring endpoint with request validation, an explicit error response, and an integration test.',
          topics: ['REST APIs', 'Spring', 'Validation'],
        },
      ],
    },
    {
      title: 'Spring Boot foundations',
      summary: 'Build configurable Spring Boot 3+ services with production-aware defaults.',
      tasks: [
        {
          id: 'java-plan-boot-starters',
          title: 'Bootstrap a Spring Boot service',
          description: 'Create a Spring Boot 3 application with focused starters, inspect auto-configuration, and document one intentional customization.',
          topics: ['Spring Boot 3', 'Starters', 'Auto-configuration'],
        },
        {
          id: 'java-plan-external-configuration',
          title: 'Externalize service configuration',
          description: 'Bind validated settings with @ConfigurationProperties, separate profiles, and keep credentials out of source control.',
          topics: ['Configuration properties', 'Profiles', 'Secret handling'],
        },
        {
          id: 'java-plan-actuator-lifecycle',
          title: 'Expose health and manage shutdown',
          description: 'Configure Actuator health and metrics, use DevTools only for local development, and verify graceful shutdown behavior.',
          topics: ['Actuator', 'DevTools', 'Health checks', 'Graceful shutdown'],
        },
        {
          id: 'java-plan-virtual-threads-native',
          title: 'Evaluate virtual threads and native images',
          description: 'On Java 21+, compare virtual threads with the current executor model; benchmark GraalVM native-image startup and memory before choosing a deployment mode.',
          topics: ['Java 21', 'Virtual threads', 'GraalVM', 'Native compilation'],
        },
      ],
    },
    {
      title: 'Persistence and data design',
      summary: 'Make database boundaries, query behavior, and schema evolution explicit.',
      tasks: [
        {
          id: 'java-plan-spring-data-jpa',
          title: 'Model persistence with Spring Data JPA',
          description: 'Define entities and repositories, choose transaction boundaries, and verify rollback behavior for a failed multi-step update.',
          topics: ['Spring Data JPA', 'Repositories', 'Transactions'],
        },
        {
          id: 'java-plan-query-performance',
          title: 'Diagnose and improve a slow query',
          description: 'Use query plans and representative data to address N+1 reads, missing indexes, unbounded results, and connection-pool pressure.',
          topics: ['Query optimization', 'Indexes', 'Pagination', 'Connection pools'],
        },
        {
          id: 'java-plan-data-migrations',
          title: 'Evolve schemas and data stores safely',
          description: 'Add repeatable database migrations, configure an isolated second data source, and justify when a cache or NoSQL store is appropriate.',
          topics: ['Database migrations', 'Multi-datasource', 'Caching', 'NoSQL'],
        },
      ],
    },
    {
      title: 'API security',
      summary: 'Protect service endpoints with explicit authentication, authorization, and browser policies.',
      tasks: [
        {
          id: 'java-plan-oauth-method-security',
          title: 'Secure endpoints with OAuth2 and method rules',
          description: 'Configure a Spring Security OAuth2/JWT resource server and enforce role-based access at both request and method boundaries.',
          topics: ['Spring Security', 'OAuth2', 'JWT', 'Method security'],
        },
        {
          id: 'java-plan-browser-security',
          title: 'Set safe browser and response policies',
          description: 'Define a narrow CORS policy, preserve CSRF protection where cookies are used, and configure security headers intentionally.',
          topics: ['CORS', 'CSRF', 'Security headers'],
        },
        {
          id: 'java-plan-api-key-rate-limit',
          title: 'Protect machine clients from misuse',
          description: 'Design API-key rotation and storage, apply rate limits at the appropriate boundary, and test rejected and throttled requests.',
          topics: ['API keys', 'Rate limiting', 'Security testing'],
        },
      ],
    },
    {
      title: 'Microservices and distributed systems',
      summary: 'Design service boundaries and make distributed failures observable and recoverable.',
      tasks: [
        {
          id: 'java-plan-service-discovery-gateway',
          title: 'Route requests across independent services',
          description: 'Configure service discovery, centralized configuration, and an API gateway; keep service data isolated and version public APIs.',
          topics: ['Service discovery', 'Config server', 'API gateway', 'API versioning'],
        },
        {
          id: 'java-plan-circuit-breakers',
          title: 'Contain downstream failures',
          description: 'Use timeouts, bounded retries, and circuit breakers; check the chosen Spring Cloud release train before adopting Netflix OSS components.',
          topics: ['Circuit breakers', 'Spring Cloud', 'Netflix OSS compatibility'],
        },
        {
          id: 'java-plan-distributed-tracing',
          title: 'Trace a request across services',
          description: 'Propagate correlation and trace context through service calls and inspect latency, errors, and dependency health.',
          topics: ['Distributed tracing', 'Correlation IDs', 'Observability'],
        },
        {
          id: 'java-plan-saga-outbox',
          title: 'Coordinate a multi-service business operation',
          description: 'Sketch a saga with compensating actions and use an outbox or equivalent reliable event handoff to avoid dual-write loss.',
          topics: ['Saga patterns', 'Event sourcing', 'Transactional outbox'],
        },
      ],
    },
    {
      title: 'Reactive services and integration',
      summary: 'Build non-blocking flows and integrate external systems with clear failure behavior.',
      tasks: [
        {
          id: 'java-plan-webflux-client',
          title: 'Build a non-blocking WebFlux flow',
          description: 'Compose Mono and Flux operations with WebClient, keep blocking work off event-loop threads, and define cancellation and error behavior.',
          topics: ['WebFlux', 'Mono', 'Flux', 'Non-blocking I/O'],
        },
        {
          id: 'java-plan-reactive-backpressure',
          title: 'Handle backpressure in a stream',
          description: 'Choose a bounded demand strategy for a fast producer and slow consumer, then test cancellation and resource cleanup.',
          topics: ['Reactive Streams', 'Backpressure', 'Cancellation'],
        },
        {
          id: 'java-plan-reactive-data-security',
          title: 'Connect reactive data and security',
          description: 'Use R2DBC and reactive security end to end, and verify the flow with WebTestClient rather than blocking adapters.',
          topics: ['R2DBC', 'Reactive data', 'Reactive security', 'WebTestClient'],
        },
        {
          id: 'java-plan-enterprise-integration',
          title: 'Integrate messaging and enterprise systems',
          description: 'Design an idempotent event handler using Kafka or a message queue, and document how REST clients, SOAP, batch jobs, and scheduled work report failures.',
          topics: [
            'Kafka',
            'Spring Cloud Stream',
            'Message queues',
            'REST clients',
            'SOAP',
            'Batch',
            'Scheduling',
            'Enterprise integration patterns',
          ],
        },
      ],
    },
    {
      title: 'Testing, contracts, and resilience',
      summary: 'Verify behavior from small units through service boundaries and production-like dependencies.',
      tasks: [
        {
          id: 'java-plan-integration-tests',
          title: 'Test service behavior at multiple levels',
          description: 'Combine unit tests, Spring integration tests, MockMvc or WebTestClient, and Testcontainers for dependencies that affect behavior.',
          topics: ['Unit tests', 'Integration tests', 'MockMvc', 'WebTestClient', 'Testcontainers'],
        },
        {
          id: 'java-plan-contract-tests',
          title: 'Verify API and event contracts',
          description: 'Add consumer/provider contract checks for a versioned API or message and make incompatible changes fail before deployment.',
          topics: ['Contract testing', 'Spring Cloud Contract', 'API documentation'],
        },
        {
          id: 'java-plan-security-load-tests',
          title: 'Measure security and load behavior',
          description: 'Exercise authentication failures and abuse limits, run a representative load test, and report coverage for critical behavior with an 85% goal rather than a blanket guarantee.',
          topics: ['Security testing', 'Load testing', 'Coverage measurement'],
        },
      ],
    },
    {
      title: 'Production performance and cloud delivery',
      summary: 'Tune from measurements and deploy services with health, observability, and scaling controls.',
      tasks: [
        {
          id: 'java-plan-jvm-performance',
          title: 'Profile JVM and asynchronous workloads',
          description: 'Use measurements to tune heap and garbage collection, manage memory and async work, and compare the selected connection-pool and caching settings.',
          topics: ['JVM tuning', 'Memory management', 'Async processing', 'Caching'],
        },
        {
          id: 'java-plan-container-deploy',
          title: 'Package and deploy a service',
          description: 'Build a lean Docker image, provide Kubernetes health probes and graceful termination, and externalize environment-specific configuration.',
          topics: ['Docker', 'Kubernetes', 'Health checks', 'Configuration'],
        },
        {
          id: 'java-plan-observability-scaling',
          title: 'Operate and scale a cloud service',
          description: 'Connect metrics, logs, traces, and alerts; define autoscaling signals and evaluate whether a service mesh is warranted.',
          topics: ['Monitoring', 'Observability', 'Auto-scaling', 'Service mesh'],
        },
        {
          id: 'java-plan-release-readiness',
          title: 'Review production readiness',
          description: 'Document API behavior, deployment and rollback steps, failure recovery, capacity assumptions, and the evidence supporting performance claims.',
          topics: ['API documentation', 'Release process', 'Reliability', 'Performance'],
        },
      ],
    },
  ],
}

export function isRoadmapStageUnlocked(
  stages: RoadmapStage[],
  completed: string[],
  stageIndex: number,
): boolean {
  if (stageIndex < 0 || stageIndex >= stages.length) return false
  if (stageIndex === 0) return true

  const previousStage = stages[stageIndex - 1]
  return previousStage.tasks.every((task) => completed.includes(task.id))
}
