/* NCA-AIIO Master Study Hub: imported practice exam mock-4 (ChatGPT set), added 2026-12-17. Kept outside quizzes/bank/ so the original-bank ledger rules do not apply. */
window.QUIZ_BANK = {
 "id": "mock-4",
 "title": "Mock exam 4 (ChatGPT set)",
 "prefix": "M4",
 "imported": true,
 "origin": "ChatGPT",
 "description": "A full-length outside practice exam generated with ChatGPT: 50 questions in the exam's domain weights, including two case studies and choose-two/choose-three questions.",
 "sourceNote": "Outside practice exam generated with ChatGPT and added to the hub on 2026-12-17. Questions, options, answers and explanations are as supplied, with hub notes where an NVIDIA product name has changed or a wording needs care. Each question links to the matching objective on the Exam Cheat Sheet and to a related NVIDIA page from the hub's own checked sources. Not written by NVIDIA and not checked as thoroughly as Mocks 1 to 3.",
 "built": "2026-12-17",
 "questions": [
  {
   "id": "M4-001",
   "n": 1,
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A bank trains a fraud model overnight. At checkout, its scoring service must return 99% of decisions within 40 ms, even during a sale. Which benchmark should the architect use to size the checkout service?",
   "options": [
    "Measure maximum transactions per second with unrestricted batch sizes.",
    "Measure end-to-end p99 latency at the projected peak request rate.",
    "Measure training examples per second on the overnight dataset.",
    "Measure average GPU execution time with one client at a time."
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "Large batches can improve throughput while customers wait too long.",
    "2": "Training speed determines how quickly the bank can refresh the model.",
    "3": "An isolated kernel or model timing leaves out queuing and concurrent requests."
   },
   "explanation": "The checkout deadline applies to individual requests under peak load. The 99th percentile captures slow responses that an average can hide, including time spent in the queue.",
   "lesson": "lessons/L15-1.html#o-EAK-2",
   "source": {
    "label": "NVIDIA glossary: AI inference",
    "url": "https://www.nvidia.com/en-in/glossary/ai-inference/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-002",
   "n": 2,
   "domain": "INF",
   "objective": "INF-1",
   "difficulty": "medium",
   "type": "design",
   "stem": "A research lab needs 46 GB of device memory for one training run, including all temporary buffers. Each server has 128 GB of host RAM. The code uses one GPU and supports neither sharding nor CPU offload. Which configuration meets the requirement with the least total GPU memory?",
   "options": [
    "Two 24 GB GPUs.",
    "One 80 GB GPU.",
    "One 40 GB GPU.",
    "One 48 GB GPU."
   ],
   "answer": [
    3
   ],
   "whyWrong": {
    "0": "The code cannot divide its working set between devices.",
    "1": "This configuration fits the workload but provides more memory than the qualifying alternative.",
    "2": "The missing 6 GB cannot be supplied by host memory under the stated constraints."
   },
   "explanation": "The entire 46 GB working set must fit on one device. A 48 GB GPU clears that threshold with the smallest qualifying capacity. Hub note: in practice a GPU's usable memory is slightly below its label (the driver and CUDA context take some), and \"GB\" may be decimal or binary, so a 2 GB margin is thin. Real sizing leaves headroom; what is tested here is the rule that the whole working set must fit on one device.",
   "lesson": "lessons/L15-1.html#o-INF-1",
   "source": {
    "label": "NVIDIA H200 GPU specifications",
    "url": "https://www.nvidia.com/en-us/data-center/h200/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-003",
   "n": 3,
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "easy",
   "type": "troubleshoot",
   "stem": "A GPU server stops responding to SSH and its host monitoring agent goes silent. The management network is reachable, and the operator needs the last hardware events before deciding whether to restart the server. What should the operator check FIRST?",
   "options": [
    "Read the system event log through the server's BMC.",
    "Review the scheduler's job accounting history.",
    "Request a fresh metric sample from the host agent.",
    "Open a new shell inside the training container."
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Job accounting records workload events but typically lacks the server's hardware event log.",
    "2": "The agent has already stopped reporting through the host.",
    "3": "A live container session depends on host services that may also be down."
   },
   "explanation": "The baseboard management controller (BMC) can expose hardware events through an independent management path. The operator can inspect power and temperature history even when the host OS is unresponsive.",
   "lesson": "lessons/L15-1.html#o-OPS-1",
   "source": {
    "label": "DGX H100/H200 User Guide: using the BMC",
    "url": "https://docs.nvidia.com/dgx/dgxh100-user-guide/bmc.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-004",
   "n": 4,
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "easy",
   "type": "compare",
   "stem": "An insurer compares two claims classifiers. One uses a decision tree learned from historical claims. The other uses a neural network with many hidden layers trained on the same records. How should the team classify the two approaches?",
   "options": [
    "The tree uses machine learning, while the network falls outside machine learning.",
    "Both use deep learning because both learn from labeled examples.",
    "Both use machine learning, and only the neural network uses deep learning.",
    "Only the neural network uses machine learning because the tree has rules."
   ],
   "answer": [
    2
   ],
   "whyWrong": {
    "0": "Deep learning belongs within machine learning.",
    "1": "Labels indicate supervised learning and say little about model architecture.",
    "3": "A fitted tree learns its decision rules from data."
   },
   "explanation": "Both classifiers learn patterns from examples, so both use machine learning. The multilayer neural network also fits the more specific category of deep learning.",
   "lesson": "lessons/L15-1.html#o-EAK-3",
   "source": {
    "label": "NVIDIA Glossary: Deep Learning",
    "url": "https://www.nvidia.com/en-us/glossary/deep-learning/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-005",
   "n": 5,
   "domain": "INF",
   "objective": "INF-7",
   "difficulty": "hard",
   "type": "multi",
   "pick": 2,
   "stem": "A weather lab sees training slow down only when a job spans two racks. Input batches are cached, compute time is stable, and traces show long gradient exchanges. Several jobs share the links between racks. Which measurements would BEST test whether congestion on those links is delaying the job? (Choose two.)",
   "options": [
    "Record the negotiated link speed of each server at startup.",
    "Sample inter-rack switch queue depths during the slow exchanges.",
    "Compare local disk read latency before and after cache warmup.",
    "Compare same-rack and cross-rack collective times at equal payload sizes.",
    "Compare GPU memory occupancy across the two racks."
   ],
   "answer": [
    1,
    3
   ],
   "whyWrong": {
    "0": "A link can negotiate its rated speed and still experience contention later.",
    "2": "The data is already cached when the communication delay occurs.",
    "4": "Allocated device memory does not measure how long packets wait between racks."
   },
   "explanation": "The team needs evidence of contention on the suspected path and a comparison that isolates that path. Queue growth during exchanges plus slower cross-rack collectives at equal message sizes would support the hypothesis.",
   "lesson": "lessons/L15-1.html#o-INF-7",
   "source": {
    "label": "NVIDIA DGX SuperPOD RA with DGX GB200: Network Fabrics",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture-scalable-infrastructure-gb200/latest/network-fabrics.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-006",
   "n": 6,
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "easy",
   "type": "scenario",
   "stem": "A university wants students to start with a versioned, NVIDIA-maintained PyTorch container that includes compatible user-space libraries. The lab already manages the host drivers. Where should the instructor look FIRST?",
   "options": [
    "The model directories of a Triton Inference Server repository.",
    "The system images in the lab's BMC firmware catalog.",
    "The runtime packages in the CUDA Toolkit installer.",
    "The PyTorch container collection in the NVIDIA NGC Catalog."
   ],
   "answer": [
    3
   ],
   "whyWrong": {
    "0": "These directories hold models and serving configuration for an inference deployment.",
    "1": "BMC images update management firmware rather than a training environment.",
    "2": "The toolkit provides development components without supplying the requested PyTorch container."
   },
   "explanation": "The NGC Catalog distributes versioned NVIDIA framework containers. Pinning a specific release gives students a consistent starting environment on compatible hosts. Hub note: Triton Inference Server, mentioned in option A, is now called NVIDIA Dynamo-Triton (renamed March 2025).",
   "lesson": "lessons/L15-1.html#o-EAK-1",
   "source": {
    "label": "NVIDIA Optimized Framework Containers FAQ",
    "url": "https://developer.nvidia.com/deep-learning-frameworks-faq"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-007",
   "n": 7,
   "domain": "INF",
   "objective": "INF-4",
   "difficulty": "medium",
   "type": "multi",
   "pick": 2,
   "stem": "A film studio needs a large GPU pool for a three-week production run. Its existing servers are busy, and a supplier quotes a ten-week delivery time. Which findings would most strongly support renting cloud capacity for the run? (Choose two.)",
   "options": [
    "The provider can reserve the required GPU types for the production dates.",
    "The lowest advertised price applies to a three-year commitment.",
    "The on-site storage array has sufficient space for the final frames.",
    "The provider lists the GPU type in a different region with no available quota.",
    "A transfer test gets the source assets into the region before rendering starts."
   ],
   "answer": [
    0,
    4
   ],
   "whyWrong": {
    "1": "That rate gives little information about the cost of a three-week rental.",
    "2": "Local capacity alone says little about getting assets to a cloud renderer on time.",
    "3": "A catalog listing without usable quota leaves the deadline at risk."
   },
   "explanation": "The studio has a hard deadline and only a temporary increase in demand. Confirmed access to the right GPUs and a feasible transfer window address two reasons a short rental could fail.",
   "lesson": "lessons/L15-1.html#o-INF-4",
   "source": {
    "label": "NVIDIA blog: AI on premises vs in the cloud",
    "url": "https://blogs.nvidia.com/blog/whats-difference-between-ai-on-premises-in-the-cloud/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-008",
   "n": 8,
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "medium",
   "type": "troubleshoot",
   "stem": "A Kubernetes training pod requests four GPUs. Two eligible nodes each have three free GPUs, and the scheduler reports insufficient GPU resources. The application must run in one pod. What is the BEST next step?",
   "options": [
    "Increase the number of scheduler replicas serving the cluster.",
    "Divide the request between two containers in the same pod.",
    "Free four GPUs on one eligible node.",
    "Raise the namespace GPU quota from six to eight."
   ],
   "answer": [
    2
   ],
   "whyWrong": {
    "0": "Additional scheduler instances cannot combine free devices across nodes.",
    "1": "Containers in the same pod still share a node and their GPU requests add up.",
    "3": "A higher quota changes the permitted total without freeing devices on a node."
   },
   "explanation": "Kubernetes places a pod on one node. Although six GPUs are free in aggregate, neither node can satisfy a four-GPU request until capacity is consolidated.",
   "lesson": "lessons/L15-1.html#o-OPS-2",
   "source": {
    "label": "NVIDIA GPU Operator: getting started",
    "url": "https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/getting-started.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-009",
   "n": 9,
   "domain": "EAK",
   "objective": "EAK-8",
   "difficulty": "easy",
   "type": "compare",
   "stem": "A parcel company profiles two tasks. Dispatch follows a chain of dependent routing rules for one parcel at a time. Image processing applies the same filter to millions of independent pixels already in device memory. Which starting placement BEST matches the two processors?",
   "options": [
    "Run dispatch on the CPU and the filter on the GPU.",
    "Run both on the GPU to exploit its large number of cores.",
    "Run both on the CPU to reduce device transfer overhead.",
    "Run dispatch on the GPU and the filter on the CPU."
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "More cores cannot remove the dependencies in the dispatch logic.",
    "2": "The image data is already on the GPU, so CPU filtering adds a transfer.",
    "3": "The dependent rules offer little parallel work, while the pixel operations offer plenty."
   },
   "explanation": "A CPU handles the branch-heavy sequence well because each decision depends on the preceding result. The image filter exposes large amounts of data parallelism that a GPU can exploit.",
   "lesson": "lessons/L15-1.html#o-EAK-8",
   "source": {
    "label": "CUDA C++ Best Practices Guide",
    "url": "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-010",
   "n": 10,
   "domain": "INF",
   "objective": "INF-3",
   "difficulty": "hard",
   "type": "design",
   "stem": "A colocation site plans a row with a 160 kW peak IT load. Either power feed must carry the entire row during failover. Liquid cooling removes 75% of the heat, and room air removes the rest. Which proposal meets every requirement? All ratings are usable capacities after required margins.",
   "options": [
    "Each feed 170 kW, liquid 115 kW, air 55 kW.",
    "Each feed 165 kW, liquid 125 kW, air 45 kW.",
    "Each feed 175 kW, liquid 140 kW, air 35 kW.",
    "Each feed 100 kW, liquid 135 kW, air 50 kW."
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "The liquid loop falls 5 kW short of its assigned heat load.",
    "2": "The room still has to remove 40 kW, exceeding the air capacity.",
    "3": "The feeds can carry the load together, but one surviving feed would be 60 kW short."
   },
   "explanation": "Each feed must independently carry 160 kW. The liquid loop needs 120 kW of heat removal and the room needs 40 kW. Spare capacity on one cooling path cannot cover a shortfall on the other under the fixed split.",
   "lesson": "lessons/L15-1.html#o-INF-3",
   "source": {
    "label": "NVIDIA DGX SuperPOD Data Center Design: Cooling and Airflow Optimization",
    "url": "https://docs.nvidia.com/dgx-superpod/design-guides/dgx-superpod-data-center-design-h100/latest/cooling.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-011",
   "n": 11,
   "domain": "EAK",
   "objective": "EAK-5",
   "difficulty": "easy",
   "type": "scenario",
   "stem": "A packaging plant already rejects damaged cartons using an image classifier. Technicians now need the position and extent of each dent so they can see where the damage occurs. Which task should the team add?",
   "options": [
    "Estimate the total number of dents per carton.",
    "Classify each carton by its most severe defect.",
    "Rank cartons by an image-level anomaly score.",
    "Train a detector to localize individual dents."
   ],
   "answer": [
    3
   ],
   "whyWrong": {
    "0": "A count omits the position of each defect.",
    "1": "A severity label summarizes the carton without locating each dent.",
    "2": "Ranking helps prioritize review but gives no coordinates."
   },
   "explanation": "Object detection can locate individual defects and return a bounding box for each one. Those coordinates let technicians see several dents in a single image. Hub note: a detector returns a bounding box per dent. If technicians needed the exact outline of each dent, segmentation would be the closer fit, but it is not among the options.",
   "lesson": "lessons/L15-1.html#o-EAK-5",
   "source": {
    "label": "NVIDIA blog: real-time visual inspection with TAO and DeepStream",
    "url": "https://developer.nvidia.com/blog/build-a-real-time-visual-inspection-pipeline-with-nvidia-tao-6-and-nvidia-deepstream-8/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-012",
   "n": 12,
   "domain": "OPS",
   "objective": "OPS-3",
   "difficulty": "medium",
   "type": "multi",
   "pick": 2,
   "stem": "A training run slows down after 20 minutes. The GPUs stay busy, but their clock rates fall as the room warms. Which observations together would provide the strongest evidence of thermal throttling? (Choose two.)",
   "options": [
    "GPU temperature reaches the reported slowdown threshold as clocks fall.",
    "The model holds most of the GPU memory throughout the run.",
    "A thermal slowdown flag becomes active during the low-clock intervals.",
    "The training queue contains more pending jobs than usual.",
    "GPU power stays near its configured cap during the run."
   ],
   "answer": [
    0,
    2
   ],
   "whyWrong": {
    "1": "A stable allocation can persist at any temperature or clock rate.",
    "3": "Pending jobs indicate demand for resources and reveal little about the active GPU's clocks.",
    "4": "Power limiting can also reduce clocks, so this observation alone cannot isolate heat."
   },
   "explanation": "Temperature reaching the device's slowdown threshold connects the change to heat. A simultaneous thermal slowdown indication identifies the reason the GPU reduced its clocks.",
   "lesson": "lessons/L15-1.html#o-OPS-3",
   "source": {
    "label": "NVIDIA DCGM field constants (clock event reasons)",
    "url": "https://docs.nvidia.com/datacenter/dcgm/latest/dcgm-api/dcgm-api-field-constants.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-013",
   "n": 13,
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A retailer wants to run a supported language model inside its own data center. Developers want a packaged inference service with a standard API and minimal work assembling the serving software. Which NVIDIA offering BEST matches that request?",
   "options": [
    "Build a custom inference engine with the TensorRT SDK.",
    "Start from a NeMo training recipe for the model family.",
    "Deploy an NVIDIA NIM microservice for the selected model.",
    "Install the CUDA Toolkit on each inference host."
   ],
   "answer": [
    2
   ],
   "whyWrong": {
    "0": "The SDK can optimize execution, but the team would still need to provide and operate the API layer.",
    "1": "Training recipes help adapt models and leave the serving requirement open.",
    "3": "CUDA supplies development tools and libraries at a lower layer than a model service."
   },
   "explanation": "An NVIDIA NIM microservice packages a supported model's inference capabilities behind an API. The retailer can deploy the service locally on compatible infrastructure and integrate it with its application.",
   "lesson": "lessons/L15-1.html#o-EAK-6",
   "source": {
    "label": "NVIDIA Developer: NIM",
    "url": "https://developer.nvidia.com/nim"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-014",
   "n": 14,
   "domain": "INF",
   "objective": "INF-2",
   "difficulty": "hard",
   "type": "case",
   "case": {
    "title": "A Ticketing Platform on Opening Day",
    "text": "A ticketing platform has 12 identical GPUs in a shared pool. Its online ranking model runs as independent replicas, each using one GPU and sustaining 80 requests per second within the latency target. The forecast peak is 600 requests per second, evenly balanced across healthy replicas. The service must handle that peak even if one serving GPU fails, with no time to start a replacement. Offline experiments use the same pool, can resume from checkpoints, and have no fixed deadline. The team can reserve capacity before tickets go on sale."
   },
   "stem": "What is the smallest number of online replicas the platform should have running before the sale?",
   "options": [
    "Seven replicas.",
    "Eight replicas.",
    "Nine replicas.",
    "Ten replicas."
   ],
   "answer": [
    2
   ],
   "whyWrong": {
    "0": "Seven healthy replicas can handle only 560 requests per second.",
    "1": "This meets peak demand until one serving GPU fails.",
    "3": "Ten would leave enough capacity after a failure, but nine already meet the stated goal."
   },
   "explanation": "Eight healthy replicas can handle 640 requests per second, just above the peak. Starting nine keeps eight available after a single failure.",
   "lesson": "lessons/L15-1.html#o-INF-2",
   "source": {
    "label": "NVIDIA glossary: AI inference",
    "url": "https://www.nvidia.com/en-in/glossary/ai-inference/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-015",
   "n": 15,
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "medium",
   "type": "multi",
   "pick": 2,
   "case": {
    "title": "A Ticketing Platform on Opening Day",
    "text": "A ticketing platform has 12 identical GPUs in a shared pool. Its online ranking model runs as independent replicas, each using one GPU and sustaining 80 requests per second within the latency target. The forecast peak is 600 requests per second, evenly balanced across healthy replicas. The service must handle that peak even if one serving GPU fails, with no time to start a replacement. Offline experiments use the same pool, can resume from checkpoints, and have no fixed deadline. The team can reserve capacity before tickets go on sale."
   },
   "stem": "The team is comparing two online batching policies before the sale. Which measurements are MOST useful for deciding whether each policy can handle real traffic within the response deadline? (Choose two.)",
   "options": [
    "Training loss after a fixed number of optimization steps.",
    "Average execution time per item inside a fully formed batch.",
    "Sustained completions per second under a replay of the expected traffic.",
    "Peak GPU utilization during a single full batch.",
    "High-percentile response time measured from arrival through completion."
   ],
   "answer": [
    2,
    4
   ],
   "whyWrong": {
    "0": "Training loss assesses model fitting, while the test changes only how requests are served.",
    "1": "This timing misses the wait to form a batch and can mask slow requests.",
    "3": "A busy GPU can coexist with a growing backlog or excessive delay."
   },
   "explanation": "The platform needs enough completed requests per second and acceptable response times for users who wait the longest. Batch formation can add delay before GPU execution, so timing must include the queue.",
   "lesson": "lessons/L15-1.html#o-EAK-2",
   "source": {
    "label": "NVIDIA AI inference technical overview",
    "url": "https://www.nvidia.com/content/dam/en-zz/Solutions/data-center/gated-resources/inference-technical-overview.pdf"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-016",
   "n": 16,
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "medium",
   "type": "case",
   "case": {
    "title": "A Ticketing Platform on Opening Day",
    "text": "A ticketing platform has 12 identical GPUs in a shared pool. Its online ranking model runs as independent replicas, each using one GPU and sustaining 80 requests per second within the latency target. The forecast peak is 600 requests per second, evenly balanced across healthy replicas. The service must handle that peak even if one serving GPU fails, with no time to start a replacement. Offline experiments use the same pool, can resume from checkpoints, and have no fixed deadline. The team can reserve capacity before tickets go on sale."
   },
   "stem": "Which scheduling policy would BEST protect opening-day service while still using spare capacity for experiments?",
   "options": [
    "Reserve peak capacity in advance and backfill gaps with resumable experiments.",
    "Give online requests higher queue priority while leaving running experiments uninterrupted.",
    "Split the pool evenly between online service and experiments during the sale.",
    "Reclaim GPUs from experiments when customers first exceed the latency target."
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Queue priority alone may leave long experiments occupying GPUs when the sale starts.",
    "2": "Half the pool cannot meet even the normal peak before a failure.",
    "3": "Starting recovery after a breach leaves customers waiting during the transition."
   },
   "explanation": "A scheduled reservation makes the online allocation predictable before the surge. Checkpointing allows the team to reclaim experimental capacity ahead of time and resume work later.",
   "lesson": "lessons/L15-1.html#o-OPS-2",
   "source": {
    "label": "NVIDIA Run:ai: how the scheduler works",
    "url": "https://docs.nvidia.com/run-ai/self-hosted/documentation/platform-management/runai-scheduler/scheduling/how-the-scheduler-works"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-017",
   "n": 17,
   "domain": "INF",
   "objective": "INF-8",
   "difficulty": "easy",
   "type": "concept",
   "stem": "Which protocol carries RDMA traffic over a routed IP network using UDP on Ethernet?",
   "options": [
    "RoCE v1.",
    "RoCE v2.",
    "iWARP.",
    "Native InfiniBand."
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "The first version operates at Ethernet Layer 2 without the routable UDP/IP encapsulation.",
    "2": "iWARP supports RDMA over TCP rather than the specified UDP transport.",
    "3": "Native InfiniBand uses its own fabric protocols."
   },
   "explanation": "RoCE v2 encapsulates RDMA traffic in UDP/IP packets. That encapsulation allows routing between IP subnets over an appropriately designed Ethernet fabric.",
   "lesson": "lessons/L15-1.html#o-INF-8",
   "source": {
    "label": "NVIDIA DOCA: RDMA over Converged Ethernet",
    "url": "https://docs.nvidia.com/doca/sdk/RDMA-over-Converged-Ethernet/index.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-018",
   "n": 18,
   "domain": "EAK",
   "objective": "EAK-4",
   "difficulty": "medium",
   "type": "multi",
   "pick": 2,
   "stem": "A small translation company can now build a specialized model in weeks with the same staff and labeled dataset that proved inadequate a few years ago. Which developments BEST explain how it could reduce both the amount of learning required and the time per training step? (Choose two.)",
   "options": [
    "Increasing the number of validation examples scored after each epoch.",
    "Fine-tuning a pretrained multilingual model on the company's examples.",
    "Archiving more frequent copies of each intermediate checkpoint.",
    "Adding more replicas of the completed model to the serving pool.",
    "Using GPU-accelerated libraries for the model's dense matrix operations."
   ],
   "answer": [
    1,
    4
   ],
   "whyWrong": {
    "0": "Extra evaluation can improve confidence while increasing elapsed time.",
    "2": "Frequent saves can reduce recovery work after failure but add I/O during normal training.",
    "3": "Serving replicas increase prediction capacity after training."
   },
   "explanation": "A pretrained model carries language patterns learned from a larger corpus, reducing the work needed for specialization. Accelerated matrix operations can shorten each remaining training step.",
   "lesson": "lessons/L15-1.html#o-EAK-4",
   "source": {
    "label": "NVIDIA blog: What are foundation models?",
    "url": "https://blogs.nvidia.com/blog/what-are-foundation-models/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-019",
   "n": 19,
   "domain": "INF",
   "objective": "INF-10",
   "difficulty": "easy",
   "type": "scenario",
   "stem": "A cloud provider finds that virtual switching consumes host CPU cores it could rent to customers. It wants packet processing to run on a separately managed device in each server. Which change BEST meets both goals?",
   "options": [
    "Offload the virtual switch data path to a BlueField DPU.",
    "Run the switch in a privileged container on the host.",
    "Pin the virtual switch to dedicated host CPU cores.",
    "Increase buffering on the top-of-rack Ethernet switch."
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Container packaging leaves packet processing on the same server CPU.",
    "2": "Pinning makes CPU consumption predictable but keeps those cores unavailable to customers.",
    "3": "External buffering does little for CPU work performed by the host virtual switch."
   },
   "explanation": "A BlueField DPU can run supported networking services on its own processing resources. Moving the switching work there frees host CPU capacity and gives the provider a separate management boundary.",
   "lesson": "lessons/L15-1.html#o-INF-10",
   "source": {
    "label": "Offloading and Isolating Data Center Workloads with NVIDIA BlueField DPU (NVIDIA Technical Blog)",
    "url": "https://developer.nvidia.com/blog/offloading-and-isolating-data-center-workloads-with-bluefield-dpu/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-020",
   "n": 20,
   "domain": "EAK",
   "objective": "EAK-7",
   "difficulty": "medium",
   "type": "troubleshoot",
   "stem": "An MLOps engineer retrains a model using the same code commit and random seed as last month. Accuracy changes sharply. The training job reads a table named “latest,” and records are corrected in place. What should the engineer do FIRST to investigate reproducibility?",
   "options": [
    "Increase the number of epochs and compare the new final accuracy.",
    "Rebuild the inference engine with a different precision setting.",
    "Repeat the current run several times against the current table.",
    "Compare dataset fingerprints or snapshots for the two runs."
   ],
   "answer": [
    3
   ],
   "whyWrong": {
    "0": "More epochs change the experiment and obscure the source of the discrepancy.",
    "1": "An inference build change introduces another variable before the training inputs have been checked.",
    "2": "Repeated runs test consistency today but cannot establish what the earlier run read."
   },
   "explanation": "The name “latest” may have resolved to different records on the two dates. A snapshot identifier or content manifest can establish whether the training inputs actually matched.",
   "lesson": "lessons/L15-1.html#o-EAK-7",
   "source": {
    "label": "NVIDIA glossary: MLOps",
    "url": "https://www.nvidia.com/en-us/glossary/mlops/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-021",
   "n": 21,
   "domain": "INF",
   "objective": "INF-5",
   "difficulty": "medium",
   "type": "multi",
   "pick": 3,
   "stem": "A genomics center is adding GPU workers that can be rebuilt from a clean image. Applications already support checkpointing. Jobs must resume on another node after a worker fails. The team also needs consistent software and a way to allocate idle GPUs to queued work. Which components most directly address these requirements? (Choose three.)",
   "options": [
    "Shared durable storage for completed training checkpoints.",
    "A load balancer that routes HTTP calls to healthy replicas.",
    "A versioned training image accessible from every worker.",
    "A scheduler that tracks GPU requests and allocations.",
    "A local scratch volume as the sole checkpoint location."
   ],
   "answer": [
    0,
    2,
    3
   ],
   "whyWrong": {
    "1": "Request routing does not allocate GPUs to queued training jobs.",
    "4": "Checkpoints stored only on a failed worker may be inaccessible to its replacement."
   },
   "explanation": "A shared persistent store keeps completed checkpoints accessible after a worker is lost. A versioned image reproduces the software environment, and a GPU-aware scheduler assigns work to available devices. The training application must also save and restore its state.",
   "lesson": "lessons/L15-1.html#o-INF-5",
   "source": {
    "label": "DGX SuperPOD (H200) storage architecture",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture/scalable-infrastructure-h200/latest/storage-architecture.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-022",
   "n": 22,
   "domain": "OPS",
   "objective": "OPS-4",
   "difficulty": "medium",
   "type": "compare",
   "stem": "A design firm has two options for its virtual workstations. It can pass an entire GPU through to a single VM or use supported time-sliced NVIDIA vGPU profiles. How do the options differ when several designers work at once?",
   "options": [
    "Both require each VM to reserve a separate physical GPU.",
    "Passthrough shares the device, while each time-sliced vGPU owns a full GPU.",
    "Passthrough dedicates the device, while time-sliced vGPUs share its processing time.",
    "Both give each VM a permanent subset of the physical compute cores."
   ],
   "answer": [
    2
   ],
   "whyWrong": {
    "0": "Several supported time-sliced vGPUs can coexist on one device.",
    "1": "This reverses how the two configurations assign a physical GPU.",
    "3": "Time slicing schedules access over time without permanently assigning a core subset to each VM."
   },
   "explanation": "Whole-device passthrough assigns the physical GPU to one VM. With supported time-sliced vGPU profiles, multiple VMs can use the same GPU by taking turns on its processing engines.",
   "lesson": "lessons/L15-1.html#o-OPS-4",
   "source": {
    "label": "NVIDIA AI Enterprise: NVIDIA vGPU for Compute Overview",
    "url": "https://docs.nvidia.com/ai-enterprise/release-8/latest/infra-software/vgpu/overview.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-023",
   "n": 23,
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A logistics company already has a web service that handles authentication, routing, and batching. Profiling shows most response time is spent executing a supported ONNX model on an NVIDIA GPU. Which tool should the team evaluate to optimize the model while retaining its existing service?",
   "options": [
    "Use Triton to replace the service's request routing and batching.",
    "Use TensorRT to build an optimized engine for the target GPU.",
    "Use NCCL to coordinate gradient reductions across training workers.",
    "Use RAPIDS cuDF to accelerate tabular feature preparation."
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "Replacing the front end targets functions the company plans to retain and misses the measured execution bottleneck.",
    "2": "Gradient synchronization applies to distributed training, outside the measured inference path.",
    "3": "The profile points to model execution rather than data preparation."
   },
   "explanation": "TensorRT can build an optimized inference engine from a compatible ONNX model. The team can benchmark that engine inside the existing service and verify the accuracy of its outputs. Hub note: Triton Inference Server, mentioned in option A, is now called NVIDIA Dynamo-Triton (renamed March 2025). The exam may use either name.",
   "lesson": "lessons/L15-1.html#o-EAK-1",
   "source": {
    "label": "NVIDIA TensorRT SDK",
    "url": "https://developer.nvidia.com/tensorrt"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-024",
   "n": 24,
   "domain": "INF",
   "objective": "INF-9",
   "difficulty": "easy",
   "type": "design",
   "stem": "A research institute is expanding an existing native InfiniBand compute fabric. It needs a compatible NVIDIA switch family for the new rack and wants to preserve the fabric protocol. Which option fits?",
   "options": [
    "NVIDIA Quantum InfiniBand switches.",
    "NVIDIA Spectrum Ethernet switches.",
    "NVIDIA ConnectX InfiniBand adapters.",
    "NVIDIA NVSwitch devices."
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Spectrum switches provide Ethernet connectivity, which would change the fabric protocol.",
    "2": "A compatible adapter connects a server to the fabric but does not supply the rack switch.",
    "3": "NVSwitch connects GPUs within an NVLink domain and cannot replace a native InfiniBand fabric switch."
   },
   "explanation": "NVIDIA Quantum is an InfiniBand switching family. It matches the existing compute fabric without requiring a protocol migration.",
   "lesson": "lessons/L15-1.html#o-INF-9",
   "source": {
    "label": "NVIDIA Quantum InfiniBand Switches and Appliances",
    "url": "https://www.nvidia.com/en-us/networking/infiniband-switching/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-025",
   "n": 25,
   "domain": "EAK",
   "objective": "EAK-8",
   "difficulty": "medium",
   "type": "multi",
   "pick": 2,
   "stem": "A mapping company is selecting kernels for an initial GPU port. Data for each candidate is already on the device. Which workloads are MOST likely to benefit from GPU parallelism? (Choose two.)",
   "options": [
    "Apply the same normalization to millions of independent map tiles.",
    "Update one route estimate through a strictly serial sequence of dependent steps.",
    "Follow a single linked list in which each entry reveals the next address.",
    "Compute large dense matrix products for groups of satellite images.",
    "Execute one short decision chain for a single interactive request."
   ],
   "answer": [
    0,
    3
   ],
   "whyWrong": {
    "1": "Each step waits for the previous estimate, limiting concurrent execution.",
    "2": "The next memory access depends on the result of the current one.",
    "4": "A single short sequence exposes too little work to occupy many GPU threads."
   },
   "explanation": "The tile operation exposes many independent units of work with a common instruction pattern. Large dense matrix products also offer extensive parallel arithmetic and can use optimized GPU libraries.",
   "lesson": "lessons/L15-1.html#o-EAK-8",
   "source": {
    "label": "CUDA C++ Best Practices Guide",
    "url": "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-026",
   "n": 26,
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A university is adding 40 bare-metal compute nodes in two hardware groups. Administrators want to assign a standard operating system image to each group and reprovision failed nodes centrally. Which NVIDIA tool BEST fits this responsibility?",
   "options": [
    "Use DCGM Exporter to distribute the group images.",
    "Use Slurm accounting to restore the host operating systems.",
    "Use Base Command Manager to provision the node groups.",
    "Use GPU Operator to install the bare-metal operating systems."
   ],
   "answer": [
    2
   ],
   "whyWrong": {
    "0": "The exporter publishes GPU metrics for collection by monitoring systems.",
    "1": "Accounting records jobs and resource use without providing operating system images.",
    "3": "GPU Operator manages GPU software on Kubernetes nodes after the underlying hosts are available."
   },
   "explanation": "NVIDIA Base Command Manager supports centralized node provisioning and software image assignment. Grouping machines with common requirements makes replacement nodes easier to bring back to a known baseline. Name note: NVIDIA Base Command Manager was formerly called Bright Cluster Manager; recognize both names.",
   "lesson": "lessons/L15-1.html#o-OPS-1",
   "source": {
    "label": "NVIDIA Base Command Manager",
    "url": "https://www.nvidia.com/en-us/data-center/base-command-manager/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-027",
   "n": 27,
   "domain": "INF",
   "objective": "INF-6",
   "difficulty": "hard",
   "type": "multi",
   "pick": 3,
   "stem": "A deployment manager must approve delivery of a fully assembled liquid-cooled rack. The room has enough total electrical and cooling capacity. The rack must stay upright and cannot be disassembled on site. Which checks are most important before releasing the shipment? (Choose three.)",
   "options": [
    "Confirm the production job queue has enough work for the new rack.",
    "Check crate height, doorway clearance, and turning space along the route.",
    "Verify freight elevator limits, floor loading, and concentrated wheel loads.",
    "Compare the building's annual energy efficiency with nearby facilities.",
    "Match the rack's coolant, flow, and connection requirements to the site."
   ],
   "answer": [
    1,
    2,
    4
   ],
   "whyWrong": {
    "0": "Expected demand informs the purchase decision but cannot establish physical readiness.",
    "3": "Annual efficiency does not establish whether this rack can reach its bay or connect to utilities."
   },
   "explanation": "The complete rack must pass through the entire delivery route, stay within structural and transport limits, and connect to the available cooling system. Room-level capacity alone establishes none of these conditions.",
   "lesson": "lessons/L15-1.html#o-INF-6",
   "source": {
    "label": "DGX SuperPOD data center design (DGX H100): planning",
    "url": "https://docs.nvidia.com/dgx-superpod/design-guides/dgx-superpod-data-center-design-h100/latest/planning.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-028",
   "n": 28,
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "easy",
   "type": "concept",
   "stem": "Which example illustrates a traditional rule-based AI system whose decision logic comes entirely from human experts?",
   "options": [
    "A clustering algorithm groups incidents by patterns found in repair logs.",
    "A classifier fits its decision boundaries to labeled service records.",
    "A control agent adjusts its policy using rewards from simulated repairs.",
    "A diagnostic engine applies a specialist's hand-coded rules to reported symptoms."
   ],
   "answer": [
    3
   ],
   "whyWrong": {
    "0": "The algorithm discovers the groups from examples, even without labels.",
    "1": "The labeled records determine the boundaries through a training process.",
    "2": "Reward feedback changes the agent's behavior through reinforcement learning."
   },
   "explanation": "An expert system can make inferences by applying rules supplied by people. This illustrates how AI can include systems that operate without fitting a model to training data.",
   "lesson": "lessons/L15-1.html#o-EAK-3",
   "source": {
    "label": "NVIDIA glossary: machine learning",
    "url": "https://www.nvidia.com/en-gb/glossary/machine-learning/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-029",
   "n": 29,
   "domain": "INF",
   "objective": "INF-2",
   "difficulty": "hard",
   "type": "troubleshoot",
   "stem": "A lab doubles a synchronous training job from four GPUs to eight, keeping the global batch fixed at 256 examples. With eight GPUs, each device now computes for 35 ms and waits 45 ms in gradient synchronization, up from 10 ms of synchronization. Data loading remains fast. Which experiment would BEST test whether the job has too little computation per exchange?",
   "options": [
    "Repeat the four-GPU baseline and measure only the time to save a checkpoint.",
    "Test eight GPUs with 64 examples each and compare compute time with exchange time.",
    "Keep the same batch and double the data loader's worker count.",
    "Test eight GPUs with 16 examples each and compare only peak memory use."
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "Checkpoint duration gives little information about gradient synchronization at eight GPUs.",
    "2": "Input delivery is already fast, so this tests a different hypothesis.",
    "3": "The smaller local batch further reduces work per exchange, and memory alone cannot test the time balance."
   },
   "explanation": "The local batch fell from 64 examples to 32 while synchronization became more expensive. Restoring 64 examples per GPU in a controlled benchmark increases useful work per exchange. A permanent global batch change would also require checking learning behavior.",
   "lesson": "lessons/L15-1.html#o-INF-2",
   "source": {
    "label": "NVIDIA Megatron Core: Parallelism Strategies Guide",
    "url": "https://docs.nvidia.com/megatron-core/developer-guide/latest/user-guide/parallelism-guide.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-030",
   "n": 30,
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "easy",
   "type": "scenario",
   "stem": "A data engineering team spends most of its time joining, filtering, and grouping large tables before training. The tables fit in GPU memory, and the team prefers a Python DataFrame interface. Which NVIDIA library should it evaluate FIRST?",
   "options": [
    "NCCL for communication among GPU processes.",
    "NVIDIA DALI for image decoding and augmentation.",
    "RAPIDS cuDF for GPU DataFrame operations.",
    "TensorRT for optimized neural network execution."
   ],
   "answer": [
    2
   ],
   "whyWrong": {
    "0": "Collective communication primitives do not provide the requested DataFrame operations.",
    "1": "DALI targets data loading and preprocessing such as image transformation, whereas the measured work consists of relational operations.",
    "3": "Model execution starts after the costly table operations."
   },
   "explanation": "RAPIDS cuDF provides GPU-accelerated DataFrame operations including joins and groupings. It fits the existing tabular workflow and targets the expensive preprocessing stage.",
   "lesson": "lessons/L15-1.html#o-EAK-6",
   "source": {
    "label": "NVIDIA RAPIDS",
    "url": "https://developer.nvidia.com/rapids"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-031",
   "n": 31,
   "domain": "INF",
   "objective": "INF-3",
   "difficulty": "medium",
   "type": "compare",
   "stem": "Two facilities report annual energy use over the same period. Site East used 12 GWh in total, including 10 GWh for IT. Site West used 9 GWh in total, including 6 GWh for IT. Which comparison of power usage effectiveness (PUE) is accurate?",
   "options": [
    "East has the lower PUE because its overhead per IT kWh is smaller.",
    "West has the lower PUE because its total annual consumption is smaller.",
    "East has the higher PUE because its IT equipment consumes more energy.",
    "West has the lower PUE because its IT share of total energy is smaller."
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Total energy alone ignores the difference in IT load.",
    "2": "A larger IT energy denominator does not by itself increase the ratio.",
    "3": "A smaller IT share corresponds to a larger total-to-IT ratio."
   },
   "explanation": "PUE divides total facility energy by IT equipment energy for the same period. East scores 12/10 = 1.20 and West scores 9/6 = 1.50. East has less overhead per unit of IT energy even though its total energy use is higher.",
   "lesson": "lessons/L15-1.html#o-INF-3",
   "source": {
    "label": "NVIDIA glossary: energy efficiency",
    "url": "https://www.nvidia.com/en-us/glossary/energy-efficiency/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-032",
   "n": 32,
   "domain": "OPS",
   "objective": "OPS-3",
   "difficulty": "easy",
   "type": "troubleshoot",
   "stem": "An operator sees 92% of GPU memory occupied but only 3% GPU utilization in repeated samples. An inference process keeps its model loaded, request logs show long quiet periods, and response times are normal. What is the MOST likely explanation?",
   "options": [
    "The server has exhausted GPU memory and is rejecting new work.",
    "The GPU spends most of its time computing at full capacity.",
    "The model reloads all weights from disk for each incoming request.",
    "The model stays resident while the GPU waits for requests."
   ],
   "answer": [
    3
   ],
   "whyWrong": {
    "0": "High occupancy alone does not show allocation failures or rejected requests.",
    "1": "Repeated low activity readings and sparse arrivals are inconsistent with sustained computation.",
    "2": "The process keeps its weights loaded, so repeated disk loading is unnecessary."
   },
   "explanation": "The service retains weights in device memory so it can respond to the next request. During quiet periods, few kernels run even though the allocation remains large.",
   "lesson": "lessons/L15-1.html#o-OPS-3",
   "source": {
    "label": "NVML API: nvmlUtilization_t",
    "url": "https://docs.nvidia.com/deploy/nvml-api/structnvmlUtilization__t.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-033",
   "n": 33,
   "domain": "EAK",
   "objective": "EAK-4",
   "difficulty": "easy",
   "type": "scenario",
   "stem": "A regional retailer already has a useful demand forecasting algorithm and sufficient sales history. Several stores postponed adoption because each team had to assemble a separate software environment. Which change would MOST directly lower that barrier?",
   "options": [
    "Train an independent forecasting architecture for every store.",
    "Distribute one tested container with fixed dependency versions.",
    "Give each store a larger GPU for weekly training.",
    "Increase the number of historical seasons included in training."
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "Additional architectures can increase the number of environments that need maintenance.",
    "2": "Additional compute can reduce runtime but leaves dependency management to each store.",
    "3": "More history changes the dataset while leaving the setup burden in place."
   },
   "explanation": "A tested, reusable environment spreads the setup work across stores. Teams can reproduce the dependencies without solving the same installation issues at every location.",
   "lesson": "lessons/L15-1.html#o-EAK-4",
   "source": {
    "label": "NVIDIA NGC: GPU-optimized containers",
    "url": "https://www.nvidia.com/en-in/gpu-cloud/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-034",
   "n": 34,
   "domain": "INF",
   "objective": "INF-1",
   "difficulty": "hard",
   "type": "multi",
   "pick": 2,
   "stem": "An engineering team is fine-tuning a model that fits on one GPU for inference. With a fixed microbatch, training exceeds device memory during backward propagation and the first optimizer update. The team must keep the model and numerical precision unchanged. Which techniques could reduce peak memory per GPU? (Choose two.)",
   "options": [
    "Replicate all training state at unchanged local batch size.",
    "Increase the microbatch size on each device.",
    "Recompute selected activations during the backward pass.",
    "Shard optimizer state across the available GPUs.",
    "Save full model snapshots to shared storage more frequently."
   ],
   "answer": [
    2,
    3
   ],
   "whyWrong": {
    "0": "Each replica still holds the complete optimizer state and the same local activations.",
    "1": "More examples per pass usually require more activation memory.",
    "4": "Writing recovery files does not remove the active tensors needed for the current update."
   },
   "explanation": "Activation checkpointing trades extra computation for fewer retained intermediate values. Sharding optimizer state distributes training buffers among GPUs. Both address memory costs introduced during training while preserving the specified precision.",
   "lesson": "lessons/L15-1.html#o-INF-1",
   "source": {
    "label": "NVIDIA Megatron Bridge: Activation Recomputation",
    "url": "https://docs.nvidia.com/nemo/megatron-bridge/latest/training/activation-recomputation.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-035",
   "n": 35,
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "medium",
   "type": "troubleshoot",
   "stem": "A team moves a GPU container to a second server. The same image works on the original machine, and the new host lists the GPU in nvidia-smi. At startup, the application reports “CUDA driver version is insufficient for CUDA runtime version.” What should the engineer check FIRST?",
   "options": [
    "Check host driver compatibility with the container's CUDA runtime.",
    "Compare the GPU memory capacity with the size of the training dataset.",
    "Check whether the model repository includes a matching tokenizer.",
    "Install a newer CUDA compiler in the application image."
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "The message identifies a software version problem before dataset sizing becomes relevant.",
    "2": "Tokenizer mismatches affect model inputs after the runtime initializes.",
    "3": "Changing the compiler inside the container leaves the host driver unchanged."
   },
   "explanation": "The container supplies a CUDA runtime that depends on a compatible host driver. The host utility can detect a GPU even when that driver cannot support the application's runtime. Hub note: the usual fixes are to update the host driver, run a container image built for an older CUDA release, or, on data center GPUs, install the CUDA forward compatibility package on the host.",
   "lesson": "lessons/L15-1.html#o-EAK-1",
   "source": {
    "label": "NVIDIA Container Toolkit: installation guide",
    "url": "https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-036",
   "n": 36,
   "domain": "INF",
   "objective": "INF-4",
   "difficulty": "hard",
   "type": "case",
   "case": {
    "title": "A Rail Depot With an Unreliable Link",
    "text": "A rail operator records vibration and temperature from wheel bearings at a remote depot. Its maintenance records include the date of each confirmed bearing failure. An internal policy keeps raw sensor readings inside the depot but permits approved summary reports to leave. The wide area link can go down for hours, and local staff still need a new risk score every minute. The depot has a GPU server and a local operations console. Central IT wants to distinguish a failed scoring process from a lost connection."
   },
   "stem": "Which deployment plan BEST satisfies the depot's data policy and scoring deadline during a network outage?",
   "options": [
    "Send approved features to a cloud endpoint and cache the last score locally.",
    "Stream raw readings to a dedicated cloud server over an encrypted link.",
    "Train centrally on approved summaries and run scoring in two cloud regions.",
    "Run scoring locally and queue approved reports for later upload."
   ],
   "answer": [
    3
   ],
   "whyWrong": {
    "0": "A cached score cannot reflect new readings during a long outage.",
    "1": "Encryption leaves raw data outside the depot and the service dependent on the link.",
    "2": "Regional redundancy still leaves the depot dependent on its own network connection."
   },
   "explanation": "Keeping both the scoring process and its input stream at the depot removes the wide area link from the one-minute decision path. Approved reports can wait locally until the link returns.",
   "lesson": "lessons/L15-1.html#o-INF-4",
   "source": {
    "label": "NVIDIA Blog: developing AI on premises vs in the cloud",
    "url": "https://blogs.nvidia.com/blog/whats-difference-between-ai-on-premises-in-the-cloud/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-037",
   "n": 37,
   "domain": "EAK",
   "objective": "EAK-5",
   "difficulty": "easy",
   "type": "case",
   "case": {
    "title": "A Rail Depot With an Unreliable Link",
    "text": "A rail operator records vibration and temperature from wheel bearings at a remote depot. Its maintenance records include the date of each confirmed bearing failure. An internal policy keeps raw sensor readings inside the depot but permits approved summary reports to leave. The wide area link can go down for hours, and local staff still need a new risk score every minute. The depot has a GPU server and a local operations console. Central IT wants to distinguish a failed scoring process from a lost connection."
   },
   "stem": "Which prediction target would BEST help maintenance staff prioritize bearings likely to fail in the next seven days?",
   "options": [
    "Forecast the total number of spare bearings needed across the network next month.",
    "Estimate each bearing's current temperature from its latest vibration sample.",
    "Estimate seven-day failure risk per bearing from recent readings.",
    "Group bearings by similarities in their operating speed and installation date."
   ],
   "answer": [
    2
   ],
   "whyWrong": {
    "0": "An inventory forecast does not identify which local bearings need attention this week.",
    "1": "This reconstructs a current measurement without estimating a future failure.",
    "3": "Groups can aid analysis but do not directly quantify the specified failure risk."
   },
   "explanation": "The historical failure dates let the team label each observation window according to what happened over the following week. A risk score based on information available at prediction time supports preventive scheduling.",
   "lesson": "lessons/L15-1.html#o-EAK-5",
   "source": {
    "label": "NVIDIA Technical Blog: Manufacturing the Future of AI with Edge Computing",
    "url": "https://developer.nvidia.com/blog/manufacturing-the-future-of-ai-with-edge-computing/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-038",
   "n": 38,
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "medium",
   "type": "multi",
   "pick": 2,
   "case": {
    "title": "A Rail Depot With an Unreliable Link",
    "text": "A rail operator records vibration and temperature from wheel bearings at a remote depot. Its maintenance records include the date of each confirmed bearing failure. An internal policy keeps raw sensor readings inside the depot but permits approved summary reports to leave. The wide area link can go down for hours, and local staff still need a new risk score every minute. The depot has a GPU server and a local operations console. Central IT wants to distinguish a failed scoring process from a lost connection."
   },
   "stem": "Which signals should the depot record locally so an operator can distinguish a stalled scoring process from a wide area link outage? (Choose two.)",
   "options": [
    "Time of the most recent score successfully written at the depot.",
    "Results of periodic connectivity probes to a reliable off-site endpoint.",
    "Time of the most recent summary upload acknowledged by central IT.",
    "Average GPU memory allocated by the process since startup.",
    "Number of active users signed in to the local console."
   ],
   "answer": [
    0,
    1
   ],
   "whyWrong": {
    "2": "An upload acknowledgment may be stale during normal gaps between reports, and either failure can interrupt new reports.",
    "3": "A stalled process may continue holding its allocations.",
    "4": "Console activity reflects staffing and can continue during either failure."
   },
   "explanation": "A timestamp from the last successful scoring cycle shows whether the application is producing fresh results. An independent reachability test from the depot separates that result from the condition of the remote link.",
   "lesson": "lessons/L15-1.html#o-OPS-1",
   "source": {
    "label": "DGX H100/H200 User Guide: using the BMC",
    "url": "https://docs.nvidia.com/dgx/dgxh100-user-guide/bmc.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-039",
   "n": 39,
   "domain": "INF",
   "objective": "INF-8",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A network engineer is reviewing a training fabric where many senders can converge on one receiver. The team wants switches to signal rising congestion before buffers overflow so endpoints can reduce their sending rates. Which mechanism BEST matches that goal?",
   "options": [
    "Increase the maximum transmission unit on every link.",
    "Enable ECN marking with compatible endpoint congestion control.",
    "Use equal-cost multipath routing to distribute flows.",
    "Enable priority flow control to pause an upstream traffic class."
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "Larger frames can reduce per-packet overhead but do not report queue growth.",
    "2": "Path selection can spread traffic but cannot by itself signal congestion to the endpoints.",
    "3": "Priority flow control applies link-level backpressure instead of sending an end-to-end congestion indication for rate adjustment."
   },
   "explanation": "Explicit Congestion Notification (ECN) allows a switch to mark packets as congestion builds. With compatible endpoint feedback and rate control, senders can respond before congestion causes significant packet loss.",
   "lesson": "lessons/L15-1.html#o-INF-8",
   "source": {
    "label": "NVIDIA Cumulus Linux: RDMA over Converged Ethernet (RoCE)",
    "url": "https://docs.nvidia.com/networking-ethernet-software/cumulus-linux-59/Layer-1-and-Switch-Ports/Quality-of-Service/RDMA-over-Converged-Ethernet-RoCE/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-040",
   "n": 40,
   "domain": "EAK",
   "objective": "EAK-7",
   "difficulty": "hard",
   "type": "multi",
   "pick": 3,
   "stem": "A bank must reproduce which model served a disputed transaction, prove the release passed validation, and restore the prior release within minutes. Developers retrain nightly, and a model name may be reused. Which controls should the MLOps lead implement? (Choose three.)",
   "options": [
    "Record the nightly training job's start time as the sole release identifier.",
    "Log the immutable model version with each scored transaction.",
    "Rebuild the prior model from the current training table when rollback starts.",
    "Attach validation results and release approval to each registered version.",
    "Keep the previous tested model and runtime available for redeployment."
   ],
   "answer": [
    1,
    3,
    4
   ],
   "whyWrong": {
    "0": "A training timestamp alone cannot show which version actually handled a request during rollout.",
    "2": "Changed inputs can produce a different artifact, and retraining can exceed the recovery window."
   },
   "explanation": "An immutable version identifier in the transaction record connects a decision to the exact model. Validation evidence tied to that identifier documents approval. A retained, tested deployment makes rollback possible without retraining.",
   "lesson": "lessons/L15-1.html#o-EAK-7",
   "source": {
    "label": "NVIDIA glossary: MLOps",
    "url": "https://www.nvidia.com/en-us/glossary/mlops/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-041",
   "n": 41,
   "domain": "INF",
   "objective": "INF-7",
   "difficulty": "medium",
   "type": "design",
   "stem": "A large training job exchanges GPU buffers between servers through RDMA-capable network adapters. Profiling shows copies through host memory consume time on every transfer. The hardware and software support direct device access. Which design targets this overhead most directly?",
   "options": [
    "Use GPUDirect RDMA between the adapters and GPU memory.",
    "Use GPUDirect Storage between local NVMe drives and GPU memory.",
    "Add NVLink bandwidth between GPUs within each existing server.",
    "Stage each transfer in a larger pool of pinned host buffers."
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "The measured transfers run between servers' GPU buffers without storage I/O.",
    "2": "Faster local GPU links leave the adapter's host staging path unchanged.",
    "3": "Pinned buffers can speed staged copies but still route the payload through host memory."
   },
   "explanation": "GPUDirect RDMA lets compatible network adapters exchange data directly with GPU memory. Removing intermediate host buffers targets the copies observed in the inter-server path.",
   "lesson": "lessons/L15-1.html#o-INF-7",
   "source": {
    "label": "NVIDIA GPUDirect",
    "url": "https://developer.nvidia.com/gpudirect"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-042",
   "n": 42,
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A university uses Slurm for a shared GPU cluster. One group ran most of last week's jobs, and another has used very little of its allocation. Administrators want past usage to affect the order of eligible jobs while letting either group use idle capacity. Which policy BEST fits?",
   "options": [
    "Give shorter jobs priority based solely on requested runtime.",
    "Start every eligible job strictly in submission order.",
    "Factor account fair-share history into job priority.",
    "Reserve half of the GPUs exclusively for each group at all times."
   ],
   "answer": [
    2
   ],
   "whyWrong": {
    "0": "Job length may influence throughput but does not account for historical allocation use.",
    "1": "Arrival time alone ignores the groups' previous consumption.",
    "3": "An exclusive split can leave devices idle when only one group has work."
   },
   "explanation": "A fair-share factor in job priority can favor groups that have consumed less relative to their assigned shares. When there is no competing demand, the active group can still use available resources.",
   "lesson": "lessons/L15-1.html#o-OPS-2",
   "source": {
    "label": "Base Command Manager administrator manual: workload management",
    "url": "https://docs.nvidia.com/base-command-manager/product-manuals/admin/workloadmanagement"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-043",
   "n": 43,
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "hard",
   "type": "troubleshoot",
   "stem": "A retailer reuses its offline scoring configuration for an interactive recommendation API. It waits for 64 requests or a 100 ms timeout before running a batch. At low traffic, p95 response time is 108 ms, GPU execution takes 8 ms, and the service target is 50 ms. Which change should the team test FIRST?",
   "options": [
    "Cap the batch wait at 25 ms and measure latency and throughput again.",
    "Split the same low traffic across two replicas with the current policy.",
    "Optimize GPU execution from 8 ms to 4 ms while retaining the timeout.",
    "Double the maximum batch size while retaining the 100 ms timeout."
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Each replica would see fewer arrivals and could still wait the full 100 ms.",
    "2": "Saving 4 ms cannot offset a queue delay that alone exceeds the target.",
    "3": "At low traffic the service is already waiting for the timer, so a larger batch is unlikely to fill sooner."
   },
   "explanation": "The observed latency is almost exactly the batch wait plus execution time. A 25 ms wait leaves about 25 ms for execution and other overhead within the target. Testing under realistic load will show whether throughput remains adequate.",
   "lesson": "lessons/L15-1.html#o-EAK-2",
   "source": {
    "label": "NVIDIA glossary: AI inference",
    "url": "https://www.nvidia.com/en-in/glossary/ai-inference/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-044",
   "n": 44,
   "domain": "INF",
   "objective": "INF-5",
   "difficulty": "easy",
   "type": "troubleshoot",
   "stem": "A media lab adds eight GPU workers. They all pause when reading new training shards, the shared file server reaches its throughput limit, and a test with data cached locally restores normal GPU activity. Which component should the team investigate FIRST?",
   "options": [
    "The GPU cooling system on each new worker.",
    "The network used for model gradient synchronization.",
    "The scheduler's policy for ordering pending training jobs.",
    "The shared storage system and its aggregate read path."
   ],
   "answer": [
    3
   ],
   "whyWrong": {
    "0": "A change in input location resolves the symptom without changing the cooling setup.",
    "1": "The pauses occur during file reads and disappear when those reads are served locally.",
    "2": "The affected jobs are already running and waiting for input."
   },
   "explanation": "The pauses coincide with shared reads, and local caching restores performance. These observations point to contention along the shared storage path as worker demand increases.",
   "lesson": "lessons/L15-1.html#o-INF-5",
   "source": {
    "label": "DGX SuperPOD (B200) key components: local system RAM as cache",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture-scalable-infrastructure-b200/latest/dgx-superpod-components.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-045",
   "n": 45,
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A pre-sales engineer is planning an enterprise cluster built from several DGX systems. The customer wants an NVIDIA reference architecture covering compute, networking, management, and storage for a modest initial installation. Which resource should the engineer use as the starting point?",
   "options": [
    "An NVIDIA HGX platform description for server manufacturers.",
    "An NVIDIA DGX BasePOD reference architecture.",
    "A list of NVIDIA-Certified Systems from hardware partners.",
    "A hardware service manual for one DGX system."
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "HGX describes a building block for accelerated servers and leaves the cluster services to be designed.",
    "2": "A compatibility list helps select individual systems but leaves cluster topology and shared services unspecified.",
    "3": "A service manual focuses on maintaining a single system."
   },
   "explanation": "A DGX BasePOD reference architecture describes how multiple DGX systems fit together with the surrounding infrastructure. Its cluster-level guidance matches the customer's planning scope.",
   "lesson": "lessons/L15-1.html#o-EAK-6",
   "source": {
    "label": "NVIDIA DGX BasePOD reference architecture: overview",
    "url": "https://docs.nvidia.com/dgx-basepod/reference-architecture-infrastructure-foundation-enterprise-ai/latest/dgx-basepod-overview.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-046",
   "n": 46,
   "domain": "OPS",
   "objective": "OPS-4",
   "difficulty": "hard",
   "type": "multi",
   "pick": 2,
   "stem": "A hosted analytics provider must place two customers on one physical GPU in separate VMs. Each needs 18 GB of device memory and dedicated GPU compute resources. The platform supports MIG-backed vGPUs. Which checks are essential before promising this arrangement? (Choose two.)",
   "options": [
    "Confirm that both guest systems can access the same host swap file.",
    "Verify that two supported MIG instances of at least 18 GB each can coexist.",
    "Verify that two time-sliced VMs can alternate on the same GPU instance.",
    "Check platform support for assigning each VM a vGPU on a distinct MIG instance.",
    "Confirm that total physical GPU memory exceeds 36 GB regardless of profile layout."
   ],
   "answer": [
    1,
    3
   ],
   "whyWrong": {
    "0": "Host swap cannot supply dedicated GPU compute or guaranteed device memory.",
    "2": "Alternating on one instance shares its compute resources over time.",
    "4": "Aggregate capacity alone cannot establish whether two suitable profiles can coexist."
   },
   "explanation": "The device must support a simultaneous layout with enough memory for each customer's working set. The virtualization stack must also support exposing separate GPU instances to the two VMs so they have dedicated compute resources.",
   "lesson": "lessons/L15-1.html#o-OPS-4",
   "source": {
    "label": "NVIDIA AI Enterprise: NVIDIA vGPU for Compute Overview",
    "url": "https://docs.nvidia.com/ai-enterprise/release-8/latest/infra-software/vgpu/overview.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-047",
   "n": 47,
   "domain": "INF",
   "objective": "INF-9",
   "difficulty": "medium",
   "type": "design",
   "stem": "A telecom operator is building a scale-out training cluster. Its operations team requires Ethernet switches, routable RDMA between workers, and a fabric designed for heavy collective traffic. Which design BEST fits the requirements?",
   "options": [
    "Use conventional Ethernet with TCP sockets for every gradient exchange.",
    "Use Ethernet for management and native InfiniBand for collective traffic.",
    "Use Spectrum-X Ethernet with RoCE v2 and validated congestion control.",
    "Use an Ethernet storage network with RDMA only for file access."
   ],
   "answer": [
    2
   ],
   "whyWrong": {
    "0": "This preserves Ethernet but fails the requirement for an RDMA data path.",
    "1": "This design retains Ethernet only for management, leaving the training fabric outside the operator's requirement.",
    "3": "Accelerating the storage path alone leaves the training workers without the requested RDMA transport for collectives."
   },
   "explanation": "Spectrum-X provides an Ethernet platform for AI workloads, and RoCE v2 supports routed RDMA. The operator should validate the complete fabric under representative collective traffic before rollout.",
   "lesson": "lessons/L15-1.html#o-INF-9",
   "source": {
    "label": "NVIDIA news: Spectrum-XGS Ethernet",
    "url": "https://nvidianews.nvidia.com/news/nvidia-introduces-spectrum-xgs-ethernet-to-connect-distributed-data-centers-into-giga-scale-ai-super-factories"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-048",
   "n": 48,
   "domain": "INF",
   "objective": "INF-2",
   "difficulty": "easy",
   "type": "scenario",
   "stem": "A weather service has a backlog of independent regional forecasts. Each forecast already fits on one GPU and finishes before its individual deadline. The service wants more completed forecasts per hour without changing the code. Which scaling approach is BEST?",
   "options": [
    "Replace each GPU with a higher-memory model of equal compute speed.",
    "Split a single forecast across GPUs using model parallelism.",
    "Run duplicate copies of each forecast and keep the first result.",
    "Run different regional forecasts concurrently on additional GPUs."
   ],
   "answer": [
    3
   ],
   "whyWrong": {
    "0": "The forecasts already fit, so extra capacity alone offers little reason to expect more completions.",
    "1": "Splitting the model requires software support and targets the runtime of one forecast.",
    "2": "Redundant work consumes capacity without increasing the number of distinct forecasts completed."
   },
   "explanation": "Independent forecasts can run simultaneously with no need to exchange intermediate results. Assigning separate jobs to additional GPUs increases aggregate throughput while preserving the existing application.",
   "lesson": "lessons/L15-1.html#o-INF-2",
   "source": {
    "label": "NVIDIA Megatron Core: Parallelism Strategies Guide",
    "url": "https://docs.nvidia.com/megatron-core/developer-guide/latest/user-guide/parallelism-guide.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-049",
   "n": 49,
   "domain": "INF",
   "objective": "INF-10",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A service provider has installed BlueField DPUs. Its engineers want to develop a custom packet classification service that uses the devices' acceleration capabilities while keeping tenant CPU cores available. Which software should they evaluate FIRST?",
   "options": [
    "NVIDIA NCCL for distributing collective operations among GPUs.",
    "NVIDIA DOCA for programming infrastructure services on BlueField.",
    "NVIDIA DCGM for collecting health metrics across GPU servers.",
    "NVIDIA CUDA for developing GPU compute kernels."
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "NCCL addresses communication among accelerator processes rather than packet classification on a DPU.",
    "2": "DCGM helps monitor GPUs and lacks the requested packet-processing development role.",
    "3": "CUDA targets GPU computation and does not serve as the BlueField infrastructure development framework."
   },
   "explanation": "NVIDIA DOCA provides interfaces for developing infrastructure applications that use supported BlueField capabilities. The service can move packet processing away from tenant CPU cores.",
   "lesson": "lessons/L15-1.html#o-INF-10",
   "source": {
    "label": "NVIDIA DOCA Software Framework",
    "url": "https://developer.nvidia.com/networking/doca"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M4-050",
   "n": 50,
   "domain": "OPS",
   "objective": "OPS-3",
   "difficulty": "medium",
   "type": "concept",
   "stem": "On a supported, unpartitioned GPU, what does the utilization.memory percentage reported by nvidia-smi measure?",
   "options": [
    "The share of sampled time with device memory reads or writes.",
    "The share of total device memory currently allocated to processes.",
    "The share of sampled time with a GPU kernel running.",
    "The share of peak memory bandwidth achieved during the sample."
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Allocated bytes describe capacity in use, which can stay high even during idle periods.",
    "2": "Kernel activity is tracked separately by the GPU utilization metric.",
    "3": "The counter measures time with memory activity. It does not measure the volume of data moved per second."
   },
   "explanation": "This metric tracks how much of the sampling interval included access to device memory. Frequent small transfers can keep the metric high even when the workload uses relatively little bandwidth.",
   "lesson": "lessons/L15-1.html#o-OPS-3",
   "source": {
    "label": "NVML API: nvmlUtilization_t",
    "url": "https://docs.nvidia.com/deploy/nvml-api/structnvmlUtilization__t.html"
   },
   "verified": "2026-12-17"
  }
 ]
};
