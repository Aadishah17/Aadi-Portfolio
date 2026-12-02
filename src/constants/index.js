const projectAssetBase = `${import.meta.env.BASE_URL}assets/projects/`;

export const myProjects = [
  {
    id: "cudadl",
    title: "CUDADL",
    description:
      "A deep-learning framework in modern C++17 and CUDA, built around custom GPU memory management and kernels.",
    subDescription: [
      "Built a stream-ordered memory pool with cudaMallocAsync and RAII-managed buffers to reuse GPU memory between allocations.",
      "Wrote a mixed-precision Tensor Core GEMM kernel that reached up to 97% of cuBLAS throughput and a 4.9× speedup over a naive CUDA implementation.",
      "Added FP32, FP16, and BF16 tensor support with fused Bias+ReLU/GELU kernels, reaching up to 1.6× speedup.",
    ],
    benchmark: {
      title: "253× speedup in the 64 MiB allocation benchmark",
      setup: "NVIDIA GeForce RTX 5070 Laptop GPU · 1,000 iterations with a 64 MiB FP32 buffer",
      timings: [
        { label: "cudaMalloc / cudaFree", average: "3,257.33 µs" },
        { label: "Pooled cudaMallocAsync / cudaFreeAsync", average: "12.87 µs" },
      ],
      method: "Both loops request a buffer allocation, zero fill, and free. The baseline uses CUDA events on the default stream, while the pool uses events on a nonblocking stream.",
      source: "https://github.com/Aadishah17/cuda/blob/081c30742bd2201a2f8f6a9c1525571548524ccb/README.md#L119-L125",
    },
    github: "https://github.com/Aadishah17/cuda",
    live: "",
    image: `${projectAssetBase}cudadl.svg`,
    layout: "landscape",
    tags: [
      { id: 1, name: "Modern C++17", path: "assets/logos/cplusplus.svg" },
      { id: 2, name: "CUDA 13.x", path: "" },
      { id: 3, name: "cuBLAS", path: "" },
      { id: 4, name: "CMake", path: "" },
    ],
  },
  {
    id: "kompass",
    title: "Kompass",
    description:
      "A SwiftUI navigation prototype that estimates routes on the device when a network connection is unavailable.",
    subDescription: [
      "Uses CoreLocation updates to show position and heading during a trip.",
      "Lets users search bundled places or enter coordinates without a connection.",
      "Draws the estimated path in MapKit and updates trip progress as the user moves.",
    ],
    implementation: {
      title: "From destination to offline guidance",
      intro: "Once the app has a start and destination, it can calculate guidance on the phone.",
      steps: [
        {
          title: "Find a destination",
          detail: "Search local places or enter latitude and longitude. Apple Maps search can add results when a connection is available.",
        },
        {
          title: "Estimate distance and ETA",
          detail: "CoreLocation measures the distance between the endpoints. The app estimates travel time using assumed speeds, about 5 km/h for walking and 50 km/h for driving.",
        },
        {
          title: "Draw the route",
          detail: "The app generates checkpoints between the endpoints, draws the path in MapKit, and uses live location updates to track progress.",
        },
      ],
      note: "Use the offline path as a rough guide. Actual routes and travel times depend on roads and traffic.",
      sources: [
        { label: "Route calculation", href: "https://github.com/Aadishah17/kompass/blob/f5e17f662f3262be98ba0e0de68c43bdb202a399/kompass-main/kompass.swiftpm/App/ContentView.swift#L2286-L2360" },
        { label: "Local and online search", href: "https://github.com/Aadishah17/kompass/blob/f5e17f662f3262be98ba0e0de68c43bdb202a399/kompass-main/kompass.swiftpm/Services/SearchCompleter.swift#L57-L125" },
      ],
    },
    github: "https://github.com/Aadishah17/kompass",
    live: "",
    featureHref: "#parul-feature",
    image: `${projectAssetBase}kompass.svg`,
    layout: "portrait",
    tags: [
      { id: 1, name: "Swift", path: "" },
      { id: 2, name: "SwiftUI", path: "" },
      { id: 3, name: "MapKit", path: "" },
      { id: 4, name: "CoreLocation", path: "" },
    ],
  },
  {
    id: "cloudprint",
    title: "CloudPrint",
    description:
      "A print job platform with a .NET 10 API, PostgreSQL, and optional Azure Service Bus messaging.",
    subDescription: [
      "Registers printers and accepts print job metadata through a REST API.",
      "Processes jobs in a background worker and sends them to a network printer simulator.",
      "The dashboard shows job status and lets you inject delays and failures to observe retries.",
    ],
    implementation: {
      title: "How a print job survives a queue failure",
      intro: "If Azure Service Bus is down when a job is submitted, the worker can still pick it up from PostgreSQL.",
      steps: [
        {
          title: "Save before publishing",
          detail: "The API saves the queued job in PostgreSQL first. When Azure Service Bus is configured, it publishes the job ID and correlation ID.",
        },
        {
          title: "Claim and recover",
          detail: "A worker claims the job with a lease that expires. The poller picks up eligible jobs and requeues jobs with expired leases. Temporary failures retry with exponential backoff.",
        },
        {
          title: "Handle repeat delivery",
          detail: "The worker checks job state before dispatch. It passes the job ID as an idempotency key, and the simulator returns the recorded result for a job it has already completed.",
        },
      ],
      note: "In local Docker runs, the worker uses database polling. The simulator keeps completed job IDs in memory, so its duplicate protection is scoped to the running simulator.",
      sources: [
        { label: "Job processing code", href: "https://github.com/Aadishah17/CloudPrint/blob/d8f2c9f5be1cc5c4ac38f282837a3e6c4dd77bf6/src/CloudPrint.Infrastructure/CloudPrintService.cs#L189-L299" },
        { label: "Worker and simulator design", href: "https://github.com/Aadishah17/CloudPrint/blob/d8f2c9f5be1cc5c4ac38f282837a3e6c4dd77bf6/README.md#L134-L164" },
      ],
    },
    github: "https://github.com/Aadishah17/CloudPrint",
    live: "",
    image: `${projectAssetBase}cloudprint.svg`,
    layout: "landscape",
    tags: [
      { id: 1, name: "C# / .NET 10", path: "assets/logos/dotnetcore.svg" },
      { id: 2, name: "PostgreSQL", path: "" },
      { id: 3, name: "Azure Service Bus", path: "assets/logos/azure.svg" },
      { id: 4, name: "Docker", path: "" },
    ],
  },
  {
    id: "collablearn",
    title: "CollabLearn",
    description:
      "A full-stack skill-learning platform with AI-powered course recommendations through the Gemini API.",
    subDescription: [
      "Built a MERN application with Google OAuth 2.0 sign-in and Redux-based state management.",
      "Reduced API response latency by 30% with targeted MongoDB indexes.",
      "The production site is deployed on Vercel.",
    ],
    github: "https://github.com/Aadishah17/CollabLearn",
    live: "https://collab-learn-xi.vercel.app",
    image: `${projectAssetBase}collablearn-landing.webp`,
    layout: "landscape",
    tags: [
      { id: 1, name: "React", path: "assets/logos/react.svg" },
      { id: 2, name: "Node.js", path: "" },
      { id: 3, name: "MongoDB", path: "" },
      { id: 4, name: "Gemini API", path: "" },
      { id: 5, name: "Redux", path: "" },
    ],
  },
  {
    id: "goldenhour",
    title: "GoldenHour",
    description:
      "An Android prototype for helping bystanders share an accident location, perform quick triage, and contact emergency services.",
    subDescription: [
      "Added location sharing, victim triage, and one-tap 108/112 calls to the response flow.",
      "Used MVVM, Hilt, and Coroutines/Flow across the Android app.",
      "Built a simulated hospital dashboard that displays ambulance telemetry.",
    ],
    github: "https://github.com/Aadishah17/golden-hour",
    live: "",
    image: `${projectAssetBase}goldenhour_mockup.png`,
    layout: "portrait",
    tags: [
      { id: 1, name: "Kotlin", path: "" },
      { id: 2, name: "Jetpack Compose", path: "" },
      { id: 3, name: "Hilt", path: "" },
      { id: 4, name: "MVVM", path: "" },
    ],
  },
];

export const mySocials = [
  { name: "GitHub", href: "https://github.com/Aadishah17" },
  { name: "LinkedIn", href: "https://linkedin.com/in/aadi-shah-6535672a6" },
  { name: "LeetCode", href: "https://leetcode.com/u/Aadi__17" },
  { name: "Email", href: "mailto:shahaadi285@gmail.com" },
];

export const experiences = [
  {
    title: "Software Engineering Intern",
    job: "ZM Lifestyle · Hybrid, Mumbai",
    date: "May–June 2025",
    contents: [
      "Shipped React.js features for the core product dashboard as part of a five-engineer Agile team.",
      "Resolved more than 10 defects in the legacy codebase, improving application stability by 15% and reducing incoming error reports.",
      "Worked with the team through daily stand-ups and peer code reviews.",
    ],
  },
  {
    title: "B.Tech, Computer Science & Engineering",
    job: "Parul University · Vadodara, Gujarat",
    date: "2023–May 2027",
    contents: [
      "Bachelor of Technology in Computer Science & Engineering; expected graduation May 2027.",
    ],
  },
];
