/* NCA-AIIO Master Study Hub: imported practice exam mock-5 (Gemini set), added 2026-12-17. Kept outside quizzes/bank/ so the original-bank ledger rules do not apply. */
window.QUIZ_BANK = {
 "id": "mock-5",
 "title": "Mock exam 5 (Gemini set)",
 "prefix": "M5",
 "imported": true,
 "origin": "Gemini",
 "description": "A full-length outside practice exam generated with Gemini: 50 questions in the exam's domain weights, including two case studies and choose-two/choose-three questions.",
 "sourceNote": "Outside practice exam generated with Gemini and added to the hub on 2026-12-17. Questions, options, answers and explanations are as supplied, with hub notes where an NVIDIA product name has changed or a wording needs care. Each question links to the matching objective on the Exam Cheat Sheet and to a related NVIDIA page from the hub's own checked sources. Not written by NVIDIA and not checked as thoroughly as Mocks 1 to 3.",
 "built": "2026-12-17",
 "questions": [
  {
   "id": "M5-001",
   "n": 1,
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A regional bank has finished fine-tuning a fraud-detection deep learning model on historical transaction data. The bank now needs to deploy the model so that millions of credit card transactions per hour are scored in real time with minimal response delay. Which infrastructure characteristic is MOST critical for this new phase?",
   "options": [
    "Massive inter-node network bandwidth for synchronizing model weight gradients across GPUs",
    "High-capacity volatile memory to hold large backpropagation activations and optimizer states",
    "Low-latency execution and optimized throughput for processing individual or small-batch requests",
    "High-precision double-precision floating-point (FP64) throughput for numerical stability"
   ],
   "answer": [
    2
   ],
   "whyWrong": {
    "0": "Inter-node gradient synchronization is required during distributed training, not real-time single-request inference.",
    "1": "Backpropagation activations and optimizer states are training-time memory overhead.",
    "3": "FP64 is used in scientific HPC simulations; AI inference typically uses lower precision (e.g., FP16, BF16, FP8, INT8)."
   },
   "explanation": "Inference prioritizes low latency and high throughput when serving real-time requests individually or in small batches. Once training is complete, gradient synchronization and storing backpropagation activations are no longer required.",
   "lesson": "lessons/L15-1.html#o-EAK-2",
   "source": {
    "label": "NVIDIA blog: training vs inference",
    "url": "https://blogs.nvidia.com/blog/difference-deep-learning-training-inference-ai/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-002",
   "n": 2,
   "domain": "INF",
   "objective": "INF-3",
   "difficulty": "medium",
   "type": "troubleshoot",
   "stem": "A data center operator notices that several newly installed racks of high-density GPU servers are frequently triggering thermal throttling during peak LLM training runs, even though the room's ambient cold-aisle temperature meets traditional IT specifications. What is the MOST likely cause of this issue?",
   "options": [
    "The facility's Power Usage Effectiveness (PUE) ratio has dropped too low to support peak loads",
    "Traditional air-cooling airflow cannot dissipate the concentrated heat flux generated per rack unit",
    "The servers are running inference workloads that generate more heat than standard training jobs",
    "Redundant power distribution units (PDUs) are alternating current too rapidly during GPU idle states"
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "PUE is total facility energy divided by IT energy. A lower PUE is better (less overhead), and it does not limit how much load the site can carry or cause GPUs to throttle.",
    "2": "Training workloads typically sustain heavier thermal loads than lightweight inference workloads.",
    "3": "PDUs distribute power; they do not cause throttling by alternating current faster during idle states."
   },
   "explanation": "High-density GPU servers draw dramatically more power and generate far more concentrated heat per rack unit than traditional CPU servers. Legacy air-cooling infrastructure often cannot move enough heat away, leading to thermal throttling.",
   "lesson": "lessons/L15-1.html#o-INF-3",
   "source": {
    "label": "NVIDIA DGX SuperPOD Data Center Design: Cooling and Airflow Optimization",
    "url": "https://docs.nvidia.com/dgx-superpod/design-guides/dgx-superpod-data-center-design-h100/latest/cooling.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-003",
   "n": 3,
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "easy",
   "type": "design",
   "stem": "An MLOps engineer at an e-commerce company wants to deploy a trained recommendation model into production. The engineering team needs to maximize inference speed on NVIDIA GPUs while minimizing memory footprint by optimizing the trained model graph and fusing layers. Which NVIDIA software tool is BEST suited for this task?",
   "options": [
    "NVIDIA RAPIDS",
    "NVIDIA TensorRT",
    "NVIDIA NeMo",
    "NVIDIA Base Command Manager"
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "RAPIDS accelerates data science/dataframes on GPUs, not inference engine optimization.",
    "2": "NeMo is a framework for building and training generative AI/LLMs.",
    "3": "Base Command Manager handles cluster provisioning and management."
   },
   "explanation": "NVIDIA TensorRT is a high-performance deep learning inference optimizer and runtime that reduces latency and memory usage via layer fusion, precision calibration, and kernel auto-tuning.",
   "lesson": "lessons/L15-1.html#o-EAK-1",
   "source": {
    "label": "NVIDIA TensorRT SDK",
    "url": "https://developer.nvidia.com/tensorrt"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-004",
   "n": 4,
   "domain": "INF",
   "objective": "INF-10",
   "difficulty": "medium",
   "type": "multi",
   "pick": 2,
   "stem": "A cloud service provider is designing a multi-tenant AI cluster and wants to deploy NVIDIA BlueField DPUs in each host server. Which two operational benefits does offloading infrastructure tasks to a DPU provide? (Choose two.)",
   "options": [
    "It replaces the need for host GPUs during small-scale natural language processing inference",
    "It frees host CPU cycles for application workloads by handling networking, storage, and security",
    "It provides hardware-level isolation between the tenant workloads and the data center control plane",
    "It eliminates the requirement for high-speed switches inside the cluster's leaf-spine fabric",
    "It increases the available NVLink bandwidth between GPUs seated within the same server chassis"
   ],
   "answer": [
    1,
    2
   ],
   "whyWrong": {
    "0": "DPUs complement GPUs; they do not replace GPUs for AI compute.",
    "3": "High-speed switches are still required to interconnect servers in the fabric.",
    "4": "DPUs do not alter intra-node NVLink bandwidth between GPUs."
   },
   "explanation": "NVIDIA BlueField DPUs offload networking, storage, and security services from the host CPU (freeing CPU cores for workloads) and create an isolated hardware boundary between tenant workloads and the infrastructure control plane.",
   "lesson": "lessons/L15-1.html#o-INF-10",
   "source": {
    "label": "Offloading and Isolating Data Center Workloads with NVIDIA BlueField DPU (NVIDIA Technical Blog)",
    "url": "https://developer.nvidia.com/blog/offloading-and-isolating-data-center-workloads-with-bluefield-dpu/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-005",
   "n": 5,
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "easy",
   "type": "compare",
   "stem": "A healthcare startup is pitching a new diagnostic imaging tool to hospital executives. One executive asks how the company's deep learning approach differs from traditional machine learning. Which explanation is MOST accurate?",
   "options": [
    "Deep learning uses manually engineered rules to classify data, whereas traditional machine learning relies on multi-layer neural networks",
    "Deep learning automatically learns hierarchical features from raw data using multi-layer neural networks, reducing manual feature engineering",
    "Traditional machine learning requires specialized GPU clusters for all tasks, whereas deep learning runs efficiently on single-core CPUs",
    "Traditional machine learning is a specialized subset of deep learning that only processes unstructured image and audio files"
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "This reverses the definitions of traditional ML and deep learning.",
    "2": "Deep learning—not traditional ML—typically relies on GPUs for scale.",
    "3": "Deep learning is a subset of ML, not the other way around."
   },
   "explanation": "Deep learning is a subset of machine learning that uses multi-layer neural networks to automatically extract hierarchical features directly from raw data (such as medical images), minimizing manual feature engineering.",
   "lesson": "lessons/L15-1.html#o-EAK-3",
   "source": {
    "label": "NVIDIA glossary: deep learning",
    "url": "https://www.nvidia.com/en-us/glossary/deep-learning/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-006",
   "n": 6,
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "medium",
   "type": "troubleshoot",
   "stem": "A data center technician is responding to an alert that an AI compute node has become completely unresponsive over SSH, and the operating system appears to have panicked during a distributed job. Which component should the technician use FIRST to inspect hardware health logs and perform a hard power cycle remotely?",
   "options": [
    "The Slurm workload manager controller",
    "The NVIDIA GPU Operator inside Kubernetes",
    "The Baseboard Management Controller (BMC) via the out-of-band management network",
    "The nvidia-smi command-line utility running inside the host container"
   ],
   "answer": [
    2
   ],
   "whyWrong": {
    "0": "Slurm requires a responsive node OS/daemon to manage jobs.",
    "1": "GPU Operator runs inside Kubernetes on the host OS, which is currently hung.",
    "3": "nvidia-smi requires an active SSH/OS session to execute."
   },
   "explanation": "The Baseboard Management Controller (BMC) operates on a separate out-of-band management network independently of the host OS. It allows administrators to view hardware logs and power cycle unresponsive servers.",
   "lesson": "lessons/L15-1.html#o-OPS-1",
   "source": {
    "label": "DGX H100/H200 User Guide: using the BMC",
    "url": "https://docs.nvidia.com/dgx/dgxh100-user-guide/bmc.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-007",
   "n": 7,
   "domain": "EAK",
   "objective": "EAK-8",
   "difficulty": "easy",
   "type": "compare",
   "stem": "A telecommunications company is evaluating why its traditional CPU-based analytics servers struggle to finish deep learning model training within a reasonable timeframe. Which architectural characteristic BEST explains why GPUs outperform CPUs for these workloads?",
   "options": [
    "GPUs feature fewer, more complex cores optimized for sequential single-threaded instruction branching",
    "GPUs contain thousands of smaller, simpler cores designed for massively parallel matrix and vector operations",
    "GPUs run at significantly higher clock speeds per core to minimize branch-prediction latency",
    "GPUs rely exclusively on large host system RAM rather than dedicated high-bandwidth memory"
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "Few complex cores for sequential logic describes CPUs, not GPUs.",
    "2": "CPUs typically prioritize higher single-core clock speeds and branch prediction.",
    "3": "GPUs have their own dedicated memory: HBM on most data center training GPUs, GDDR on some others. They do not rely on host system RAM."
   },
   "explanation": "GPUs are designed for throughput with thousands of parallel cores optimized for matrix and vector math, which dominates deep learning workloads.",
   "lesson": "lessons/L15-1.html#o-EAK-8",
   "source": {
    "label": "NVIDIA: AI computing (CUDA, AlexNet and the GPU)",
    "url": "https://www.nvidia.com/en-eu/about-nvidia/ai-computing/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-008",
   "n": 8,
   "domain": "INF",
   "objective": "INF-8",
   "difficulty": "medium",
   "type": "multi",
   "pick": 2,
   "stem": "An infrastructure architect is building an Ethernet-based AI cluster to handle distributed training across dozens of nodes. To minimize communication latency and CPU overhead during GPU-to-GPU data transfers, the architect wants to bypass the operating system kernel and TCP/IP stack. Which two technologies directly support this goal? (Choose two.)",
   "options": [
    "RoCE (RDMA over Converged Ethernet)",
    "SNMP (Simple Network Management Protocol)",
    "GPUDirect RDMA",
    "HTTPS (Hypertext Transfer Protocol Secure)",
    "BGP (Border Gateway Protocol)"
   ],
   "answer": [
    0,
    2
   ],
   "whyWrong": {
    "1": "SNMP is a monitoring protocol.",
    "3": "HTTPS is an encrypted web application protocol running over TCP/IP.",
    "4": "BGP is a routing protocol for exchanging routes between autonomous systems."
   },
   "explanation": "RoCE enables Remote Direct Memory Access over Ethernet, and GPUDirect RDMA allows GPUs to transfer data directly across the network without bouncing through host CPU memory or the OS TCP/IP stack.",
   "lesson": "lessons/L15-1.html#o-INF-8",
   "source": {
    "label": "NVIDIA GPUDirect",
    "url": "https://developer.nvidia.com/gpudirect"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-009",
   "n": 9,
   "domain": "INF",
   "objective": "INF-4",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A pharmaceutical research lab trains proprietary molecular simulation models continuously throughout the year using massive, highly sensitive genomic datasets. Strict regulatory policies prohibit storing raw patient data outside company-controlled facilities. Which deployment model is BEST suited for this organization?",
   "options": [
    "Public cloud GPU instances using on-demand billing for all continuous training workloads",
    "An on-premises accelerated data center to ensure data sovereignty and predictable long-term costs",
    "Serverless inference endpoints hosted across multiple third-party public cloud regions",
    "A consumer-grade edge workstation deployment located inside each researcher's home office"
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "Storing raw regulated data on public cloud violates the stated policy and can be cost-inefficient for 24/7 steady-state training.",
    "2": "Serverless endpoints are for sporadic inference, not continuous sensitive training.",
    "3": "Consumer workstations lack the scale, security, and manageability needed for enterprise pharma research."
   },
   "explanation": "When workloads run continuously at high utilization and involve strict data sovereignty/compliance constraints, an on-premises AI data center provides full data control and better long-term cost predictability.",
   "lesson": "lessons/L15-1.html#o-INF-4",
   "source": {
    "label": "NVIDIA blog: AI on premises vs in the cloud",
    "url": "https://blogs.nvidia.com/blog/whats-difference-between-ai-on-premises-in-the-cloud/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-010",
   "n": 10,
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "An enterprise IT manager wants to deploy a production-ready AI platform with guaranteed software stability, long-term API support, security patching, and access to enterprise-grade technical support from NVIDIA. The team already runs Kubernetes on NVIDIA-Certified Systems. Which offering BEST meets this requirement?",
   "options": [
    "NVIDIA AI Enterprise",
    "NVIDIA GeForce Experience",
    "NVIDIA Studio Drivers",
    "NVIDIA Nsight Graphics"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "GeForce Experience was consumer gaming software, and NVIDIA has since replaced it with the NVIDIA app (released November 2024).",
    "2": "Studio Drivers target creative applications on RTX workstations and PCs, not enterprise Kubernetes platforms.",
    "3": "Nsight Graphics is a developer debugging/profiling tool."
   },
   "explanation": "NVIDIA AI Enterprise is an end-to-end, cloud-native software suite providing enterprise-grade support, security, API stability, and validated frameworks for deploying AI in production on NVIDIA-Certified Systems.",
   "lesson": "lessons/L15-1.html#o-EAK-6",
   "source": {
    "label": "NVIDIA AI Enterprise Licensing Guide: platform overview",
    "url": "https://docs.nvidia.com/ai-enterprise/planning-resource/licensing-guide/latest/platform-overview.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-011",
   "n": 11,
   "domain": "OPS",
   "objective": "OPS-4",
   "difficulty": "hard",
   "type": "design",
   "stem": "A financial services firm wants to partition several high-memory data center GPUs so that multiple independent, low-latency inference services can share a single physical GPU. Strict quality-of-service guarantees are required so that a traffic spike in one service cannot degrade the memory bandwidth or compute latency of another service on the same GPU. Which technology should the architect implement?",
   "options": [
    "Time-sliced GPU sharing using default CUDA streams",
    "NVIDIA Multi-Instance GPU (MIG)",
    "Containerized host-mode execution without resource limits",
    "Software-emulated CPU fallback inside virtual machines"
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "Time-slicing shares compute cycles without strict hardware memory/QoS isolation.",
    "2": "Running without limits allows one workload to starve others.",
    "3": "CPU fallback destroys low-latency GPU inference performance."
   },
   "explanation": "NVIDIA Multi-Instance GPU (MIG) physically partitions a supported GPU into isolated instances with dedicated compute slices, memory, and cache—ensuring predictable QoS and preventing \"noisy neighbor\" interference.",
   "lesson": "lessons/L15-1.html#o-OPS-4",
   "source": {
    "label": "NVIDIA Multi-Instance GPU (MIG)",
    "url": "https://www.nvidia.com/en-eu/technologies/multi-instance-gpu/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-012",
   "n": 12,
   "domain": "EAK",
   "objective": "EAK-4",
   "difficulty": "easy",
   "type": "concept",
   "stem": "Which combination of factors has contributed MOST significantly to the rapid improvement and enterprise adoption of deep learning over the past decade?",
   "options": [
    "Decreased dataset sizes, simpler linear algorithms, and single-core CPU clock-speed scaling",
    "Massively parallel GPU compute, availability of vast labeled/unlabeled datasets, and algorithmic breakthroughs like Transformers",
    "Elimination of networking requirements, reduced power consumption per server, and replacement of software frameworks with assembly code",
    "Complete standardization on proprietary on-premises hardware and the decline of open-source research"
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "Datasets have grown much larger, and single-core clock scaling has largely plateaued.",
    "2": "AI increases networking demands and relies heavily on high-level frameworks.",
    "3": "Open-source research has accelerated AI adoption, not hindered it."
   },
   "explanation": "Modern AI breakthroughs stem from the convergence of three pillars: massively parallel GPU compute, huge datasets for training, and architectural innovations such as deep neural networks and Transformers.",
   "lesson": "lessons/L15-1.html#o-EAK-4",
   "source": {
    "label": "NVIDIA blog: Accelerating AI with GPUs",
    "url": "https://blogs.nvidia.com/blog/accelerating-ai-artificial-intelligence-gpus/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-013",
   "n": 13,
   "domain": "INF",
   "objective": "INF-2",
   "difficulty": "medium",
   "type": "case",
   "case": {
    "title": "Autonomous Retail Analytics Modernization",
    "text": "A nationwide retail chain is modernizing its IT infrastructure to support two major AI initiatives: (1) training a next-generation demand-forecasting and computer vision model across 64 GPUs in its central data center, and (2) running real-time inventory inference on edge servers across 500 stores. The central data center currently uses legacy 10 Gbps Ethernet switches, standard air-cooled racks, and a standalone job submission script that assigns entire nodes manually to developers. Leadership wants to eliminate training bottlenecks, avoid power-related outages, and improve GPU utilization across the engineering team."
   },
   "stem": "For the central 64-GPU training cluster described in Case Study 1, the team wants to scale out across multiple servers while ensuring GPUs communicate as efficiently as possible both inside each node and between nodes. Which architecture strategy is BEST?",
   "options": [
    "Connect all GPUs across different racks exclusively through standard PCIe riser cables",
    "Combine high-bandwidth intra-node interconnects (NVLink/NVSwitch) with a non-blocking scale-out fabric (InfiniBand or Spectrum-X)",
    "Replace all server nodes with dual-socket CPUs connected over a redundant 10 Gbps Ethernet ring",
    "Run each training job independently on a single GPU and manually average model weights once a week"
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "PCIe cannot span across different server racks.",
    "2": "CPUs over 10 Gbps Ethernet will severely bottleneck 64-GPU deep learning training.",
    "3": "Isolated training without frequent gradient synchronization breaks distributed training convergence."
   },
   "explanation": "Optimal multi-node training requires a two-tier communication strategy: ultra-fast intra-node interconnects (NVLink/NVSwitch) combined with a high-bandwidth, low-latency, non-blocking scale-out fabric (InfiniBand or Spectrum-X).",
   "lesson": "lessons/L15-1.html#o-INF-2",
   "source": {
    "label": "NVIDIA Megatron Core: Parallelism Strategies Guide",
    "url": "https://docs.nvidia.com/megatron-core/developer-guide/latest/user-guide/parallelism-guide.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-014",
   "n": 14,
   "domain": "INF",
   "objective": "INF-7",
   "difficulty": "hard",
   "type": "case",
   "case": {
    "title": "Autonomous Retail Analytics Modernization",
    "text": "A nationwide retail chain is modernizing its IT infrastructure to support two major AI initiatives: (1) training a next-generation demand-forecasting and computer vision model across 64 GPUs in its central data center, and (2) running real-time inventory inference on edge servers across 500 stores. The central data center currently uses legacy 10 Gbps Ethernet switches, standard air-cooled racks, and a standalone job submission script that assigns entire nodes manually to developers. Leadership wants to eliminate training bottlenecks, avoid power-related outages, and improve GPU utilization across the engineering team."
   },
   "stem": "While testing the distributed training job across the 64 GPUs in Case Study 1, engineers observe that GPU utilization repeatedly drops to near zero for long intervals between compute steps. The legacy 10 Gbps Ethernet network is constantly congested. What is the MOST likely root cause of these utilization drops?",
   "options": [
    "The GPUs are waiting for gradient synchronization and collective communications to complete over an undersized network fabric",
    "The real-time retail store edge servers are consuming too much NVLink bandwidth inside the central data center",
    "The demand-forecasting model has finished training and has automatically switched into a low-power sleep state",
    "The central data center's air-cooling fans are throttling the Ethernet switch packet buffers directly"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Edge servers do not consume internal NVLink bandwidth inside the central cluster.",
    "2": "Periodic drops between active compute steps indicate a communication stall, not completed training.",
    "3": "Cooling fans do not directly throttle Ethernet switch packet buffers."
   },
   "explanation": "During distributed training, GPUs compute gradients quickly and then must synchronize them across nodes (e.g., via AllReduce). An undersized 10 Gbps network forces fast GPUs to sit idle waiting for communication to finish.",
   "lesson": "lessons/L15-1.html#o-INF-7",
   "source": {
    "label": "NVIDIA blog: Networking for data centers and the era of AI",
    "url": "https://developer.nvidia.com/blog/networking-for-data-centers-and-the-era-of-ai/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-015",
   "n": 15,
   "domain": "INF",
   "objective": "INF-6",
   "difficulty": "medium",
   "type": "multi",
   "pick": 2,
   "case": {
    "title": "Autonomous Retail Analytics Modernization",
    "text": "A nationwide retail chain is modernizing its IT infrastructure to support two major AI initiatives: (1) training a next-generation demand-forecasting and computer vision model across 64 GPUs in its central data center, and (2) running real-time inventory inference on edge servers across 500 stores. The central data center currently uses legacy 10 Gbps Ethernet switches, standard air-cooled racks, and a standalone job submission script that assigns entire nodes manually to developers. Leadership wants to eliminate training bottlenecks, avoid power-related outages, and improve GPU utilization across the engineering team."
   },
   "stem": "Before physically installing the new high-density GPU racks in the central data center described in Case Study 1, which two facility readiness factors must the operations team verify FIRST? (Choose two.)",
   "options": [
    "Floor weight-load capacity to support significantly heavier GPU server racks and cooling manifolds",
    "Available proximity to retail store point-of-sale checkout lanes",
    "Sufficient rack-level power delivery and cooling capacity to handle high-density thermal loads",
    "Presence of dedicated wireless Wi-Fi 6 access points inside each server rack",
    "Availability of high-definition display monitors mounted directly on the cold-aisle doors"
   ],
   "answer": [
    0,
    2
   ],
   "whyWrong": {
    "1": "Central data centers do not need physical proximity to retail checkout lanes.",
    "3": "Data center server racks use wired fiber/copper fabrics, not Wi-Fi 6.",
    "4": "Displays on cold-aisle doors are not critical facility requirements."
   },
   "explanation": "High-density GPU racks are significantly heavier and require far more electrical power and cooling capacity per rack than legacy IT equipment, making structural load and power/cooling readiness top priorities.",
   "lesson": "lessons/L15-1.html#o-INF-6",
   "source": {
    "label": "DGX SuperPOD data center design (DGX H100): planning",
    "url": "https://docs.nvidia.com/dgx-superpod/design-guides/dgx-superpod-data-center-design-h100/latest/planning.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-016",
   "n": 16,
   "domain": "EAK",
   "objective": "EAK-7",
   "difficulty": "easy",
   "type": "concept",
   "stem": "A software team is moving through the end-to-end AI development lifecycle—from ingesting raw data and training a model to deploying it in production and monitoring its performance. Which component serves specifically as a centralized catalog of GPU-optimized containers, pre-trained models, and SDKs to accelerate this workflow?",
   "options": [
    "NVIDIA NGC (NVIDIA GPU Cloud)",
    "Baseboard Management Controller (BMC)",
    "Intelligent Platform Management Interface (IPMI)",
    "Redundant Array of Independent Disks (RAID)"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "BMC and IPMI are hardware out-of-band management tools.",
    "2": "BMC and IPMI are hardware out-of-band management tools.",
    "3": "RAID is a disk storage redundancy technology."
   },
   "explanation": "NVIDIA NGC is the hub for GPU-optimized AI containers, pre-trained models, Helm charts, and SDKs that streamline the AI development and deployment lifecycle. Name note: NVIDIA's pages now call it NVIDIA NGC or the NGC catalog. \"NVIDIA GPU Cloud\" is where the name came from and still appears in a few documents, so recognize both.",
   "lesson": "lessons/L15-1.html#o-EAK-7",
   "source": {
    "label": "NVIDIA NGC: GPU-optimized containers",
    "url": "https://www.nvidia.com/en-in/gpu-cloud/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-017",
   "n": 17,
   "domain": "OPS",
   "objective": "OPS-3",
   "difficulty": "medium",
   "type": "troubleshoot",
   "stem": "An MLOps engineer uses a GPU monitoring dashboard to troubleshoot a slow training job. The dashboard shows GPU SM utilization at 15%, GPU memory utilization at 95%, and PCIe/network throughput spiking periodically. Which conclusion is MOST reasonable?",
   "options": [
    "The GPU compute cores are completely saturated and require higher clock speeds immediately",
    "The job is likely bottlenecked by memory capacity or data loading/communication stalls rather than raw compute speed",
    "The GPU hardware has suffered an uncorrectable ECC memory failure and must be replaced",
    "The power supply unit has failed, causing the GPU to shut down its high-bandwidth memory modules"
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "15% SM utilization means compute cores are mostly idle, not saturated.",
    "2": "High memory usage does not indicate an uncorrectable ECC fault.",
    "3": "A failed PSU would cause the server/GPU to drop offline, not sustain 95% VRAM usage."
   },
   "explanation": "Low SM (compute) utilization paired with high memory utilization and periodic network/PCIe spikes typically signals that the job is memory-bound or stalling while waiting for data ingestion or inter-node synchronization. Hub note: be careful with the word \"memory utilization\". In nvidia-smi, utilization.memory is the share of time device memory was being read or written, not how full it is (see Mock 4, question 50). If the 95% here meant memory capacity in use, it says nothing about speed on its own; the low SM figure plus bursts of PCIe/network traffic is what points to stalls rather than a compute limit.",
   "lesson": "lessons/L15-1.html#o-OPS-3",
   "source": {
    "label": "NVML API: nvmlUtilization_t",
    "url": "https://docs.nvidia.com/deploy/nvml-api/structnvmlUtilization__t.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-018",
   "n": 18,
   "domain": "INF",
   "objective": "INF-9",
   "difficulty": "medium",
   "type": "design",
   "stem": "A government research laboratory is building a dedicated AI supercomputer where ultra-low latency, adaptive routing, and maximum collective communication performance for massive multi-node training jobs are the top priorities. The lab does not need to merge this fabric with legacy enterprise office Ethernet traffic. Which high-speed interconnect option is MOST commonly selected for this use case?",
   "options": [
    "Standard unmanaged Gigabit Ethernet",
    "NVIDIA Quantum InfiniBand",
    "Token Ring fiber optics",
    "Wi-Fi 6E mesh networking"
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "Unmanaged Gigabit Ethernet is far too slow for AI supercomputers.",
    "2": "Token Ring and Wi-Fi 6E are obsolete or unsuitable for data center fabrics.",
    "3": "Token Ring and Wi-Fi 6E are obsolete or unsuitable for data center fabrics."
   },
   "explanation": "NVIDIA Quantum InfiniBand is purpose-built for HPC and AI supercomputing fabrics requiring ultra-low latency, native RDMA, and adaptive routing.",
   "lesson": "lessons/L15-1.html#o-INF-9",
   "source": {
    "label": "NVIDIA Quantum InfiniBand Switches and Appliances",
    "url": "https://www.nvidia.com/en-us/networking/infiniband-switching/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-019",
   "n": 19,
   "domain": "EAK",
   "objective": "EAK-5",
   "difficulty": "easy",
   "type": "multi",
   "pick": 2,
   "stem": "A technology consultant is presenting practical enterprise AI use cases to a manufacturing conglomerate. Which two applications are realistic examples of AI driving measurable operational value in manufacturing? (Choose two.)",
   "options": [
    "Predictive maintenance using sensor telemetry to detect equipment anomalies before failure",
    "Computer vision–based automated optical inspection to detect defects on assembly lines",
    "Replacing physical warehouse shelving with virtual reality headsets to eliminate gravity",
    "Increasing manual paper-based inventory logging to reduce server CPU utilization",
    "Disabling all factory-floor telemetry to improve network cable aesthetics"
   ],
   "answer": [
    0,
    1
   ],
   "whyWrong": {
    "2": "These are nonsensical distractors that do not represent AI value.",
    "3": "These are nonsensical distractors that do not represent AI value.",
    "4": "These are nonsensical distractors that do not represent AI value."
   },
   "explanation": "Predictive maintenance (preventing unplanned downtime) and automated optical inspection (detecting defects on production lines) are flagship industrial AI use cases.",
   "lesson": "lessons/L15-1.html#o-EAK-5",
   "source": {
    "label": "NVIDIA: AI in Manufacturing",
    "url": "https://www.nvidia.com/en-us/industries/manufacturing/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-020",
   "n": 20,
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A university AI lab runs a shared GPU cluster where researchers submit multi-node, tightly coupled MPI-based batch training jobs that require exclusive access to allocated nodes until completion. Which workload manager is MOST widely suited and traditionally deployed for this HPC/AI batch-scheduling style?",
   "options": [
    "Slurm Workload Manager",
    "DNS (Domain Name System)",
    "DHCP (Dynamic Host Configuration Protocol)",
    "NTP (Network Time Protocol)"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "DNS, DHCP, and NTP are core network infrastructure services, not GPU job schedulers.",
    "2": "DNS, DHCP, and NTP are core network infrastructure services, not GPU job schedulers.",
    "3": "DNS, DHCP, and NTP are core network infrastructure services, not GPU job schedulers."
   },
   "explanation": "Slurm is the standard open-source workload manager widely used in HPC and AI research clusters for queuing, prioritizing, and scheduling multi-node batch training jobs. Hub note: NVIDIA acquired SchedMD, the main developer of Slurm, in December 2025 and has said Slurm stays open source and vendor-neutral.",
   "lesson": "lessons/L15-1.html#o-OPS-2",
   "source": {
    "label": "NVIDIA: Slurm workload manager",
    "url": "https://www.nvidia.com/en-sg/software/slurm/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-021",
   "n": 21,
   "domain": "INF",
   "objective": "INF-1",
   "difficulty": "hard",
   "type": "design",
   "stem": "An AI startup is planning to train a 70-billion-parameter large language model (LLM) from scratch. The engineering lead asks why the company cannot simply use standard entry-level workstation GPUs with limited VRAM interconnected only via standard PCIe slots. Which constraint is the MOST critical reason?",
   "options": [
    "Workstation GPUs cannot execute Python scripts required by modern deep learning frameworks",
    "Large models require massive high-bandwidth GPU memory (HBM) and high-speed NVLink/NVSwitch interconnects to store model states and synchronize weights efficiently",
    "Standard PCIe slots permanently corrupt floating-point numbers during multi-epoch training runs",
    "Entry-level GPUs do not support containerized software environments such as Docker"
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "Workstation GPUs can run Python and Docker containers.",
    "3": "Workstation GPUs can run Python and Docker containers.",
    "2": "PCIe does not corrupt floating-point data; it is simply far slower than NVLink/NVSwitch."
   },
   "explanation": "Training a 70B-parameter LLM requires massive HBM capacity to store model weights, gradients, and optimizer states, along with high-bandwidth NVLink/NVSwitch interconnects to avoid crippling PCIe communication bottlenecks.",
   "lesson": "lessons/L15-1.html#o-INF-1",
   "source": {
    "label": "NVIDIA H200 GPU specifications",
    "url": "https://www.nvidia.com/en-us/data-center/h200/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-022",
   "n": 22,
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "easy",
   "type": "concept",
   "stem": "What is the primary role of NVIDIA CUDA within the AI software stack?",
   "options": [
    "It acts as the physical power cable connecting a GPU server to the rack power distribution unit",
    "It provides a parallel computing platform and programming model that enables software to harness GPUs for general-purpose compute",
    "It replaces the Linux operating system kernel inside enterprise data center switches",
    "It schedules Kubernetes pods across multi-region public cloud availability zones"
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "CUDA is software, not a physical power cable.",
    "2": "Switch OSes are separate from CUDA.",
    "3": "Kubernetes schedules pods; CUDA does not."
   },
   "explanation": "CUDA is NVIDIA's parallel computing platform and programming model that enables developers and frameworks (like PyTorch and TensorFlow) to execute general-purpose computations on GPUs.",
   "lesson": "lessons/L15-1.html#o-EAK-1",
   "source": {
    "label": "CUDA Programming Guide: introduction",
    "url": "https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/introduction.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-023",
   "n": 23,
   "domain": "INF",
   "objective": "INF-5",
   "difficulty": "easy",
   "type": "multi",
   "pick": 3,
   "stem": "An infrastructure engineer is reviewing the bill of materials for a new accelerated AI cluster designed for distributed deep learning. Which three logical components are essential building blocks of this cluster? (Choose three.)",
   "options": [
    "Compute nodes equipped with GPUs (such as DGX or NVIDIA-Certified Systems)",
    "High-speed, low-latency scale-out networking fabric (switches, NICs/DPUs, cables)",
    "High-throughput parallel or distributed storage capable of feeding training datasets without stalling GPUs",
    "Consumer-grade inkjet printers connected to every compute rack",
    "Legacy dial-up modems for out-of-band telemetry collection"
   ],
   "answer": [
    0,
    1,
    2
   ],
   "whyWrong": {
    "3": "Printers and dial-up modems are irrelevant to modern AI clusters.",
    "4": "Printers and dial-up modems are irrelevant to modern AI clusters."
   },
   "explanation": "Every accelerated AI cluster relies on three foundational pillars: GPU compute nodes, a high-speed scale-out network fabric, and high-throughput storage capable of feeding data rapidly to GPUs.",
   "lesson": "lessons/L15-1.html#o-INF-5",
   "source": {
    "label": "DGX SuperPOD with DGX GB200: architecture",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture-scalable-infrastructure-gb200/latest/dgx-superpod-architecture.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-024",
   "n": 24,
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A hospital network wants to deploy a pre-trained large language model as a standardized, containerized inference microservice that includes optimized engines and standard APIs so its internal app developers can integrate it quickly without building inference pipelines from scratch. Which NVIDIA solution directly addresses this need?",
   "options": [
    "NVIDIA NIM (NVIDIA Inference Microservices)",
    "NVIDIA DCGM (Data Center GPU Manager)",
    "NVIDIA NVSwitch",
    "NVIDIA Baseboard Management Controller"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "DCGM is for GPU telemetry and health monitoring.",
    "2": "NVSwitch is a high-speed GPU interconnect chip.",
    "3": "BMC is for out-of-band server management."
   },
   "explanation": "NVIDIA NIM provides pre-built, containerized, optimized inference microservices with industry-standard APIs for rapid enterprise deployment of foundation models. Name note: NVIDIA's own name is \"NVIDIA NIM\" (NIM microservices); the expansion in the option is the question writer's, not an official product name.",
   "lesson": "lessons/L15-1.html#o-EAK-6",
   "source": {
    "label": "NVIDIA Developer: NIM",
    "url": "https://developer.nvidia.com/nim"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-025",
   "n": 25,
   "domain": "OPS",
   "objective": "OPS-3",
   "difficulty": "medium",
   "type": "troubleshoot",
   "stem": "An operator uses NVIDIA DCGM to monitor a large cluster of GPUs. During a routine audit, one GPU repeatedly logs Xid errors along with rising uncorrectable ECC memory error counts. What is the BEST immediate operational action?",
   "options": [
    "Ignore the alerts because ECC memory errors are normal during heavy graphics rendering",
    "Drain active workloads from the affected node, run diagnostics, and schedule the GPU for replacement/RMA if faults persist",
    "Increase the GPU power cap in BIOS to force the memory modules to reset",
    "Disable all telemetry agents on the host so that log disk space is conserved"
   ],
   "answer": [
    1
   ],
   "whyWrong": {
    "0": "Uncorrectable ECC errors are serious hardware faults, not normal behavior.",
    "2": "Raising power caps can worsen instability.",
    "3": "Disabling telemetry hides critical failure warnings."
   },
   "explanation": "Repeated Xid errors paired with rising uncorrectable ECC memory errors signal potential hardware degradation. Draining the node prevents job crashes and silent data corruption while diagnostics verify if replacement is needed.",
   "lesson": "lessons/L15-1.html#o-OPS-3",
   "source": {
    "label": "DCGM documentation: health monitoring",
    "url": "https://docs.nvidia.com/datacenter/dcgm/latest/learn/modules/health-monitoring.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-026",
   "n": 26,
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "easy",
   "type": "scenario",
   "stem": "A data science team at an insurance company spends hours each day cleaning, joining, and aggregating multi-gigabyte tabular claim datasets on CPUs using Pandas before feeding them into machine learning models. The team wants to accelerate these data preparation pipelines directly on their existing NVIDIA GPUs with minimal code changes. Which NVIDIA library suite should they adopt?",
   "options": [
    "NVIDIA RAPIDS",
    "NVIDIA TensorRT",
    "NVIDIA DCGM",
    "NVIDIA Base Command Manager"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "TensorRT optimizes trained models for inference.",
    "2": "DCGM is for GPU monitoring and telemetry.",
    "3": "Base Command Manager manages cluster provisioning."
   },
   "explanation": "NVIDIA RAPIDS provides GPU-accelerated libraries (like cuDF) that mirror familiar Python/Pandas APIs to speed up ETL and data science workloads directly on GPUs.",
   "lesson": "lessons/L15-1.html#o-EAK-1",
   "source": {
    "label": "NVIDIA RAPIDS",
    "url": "https://developer.nvidia.com/rapids"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-027",
   "n": 27,
   "domain": "INF",
   "objective": "INF-9",
   "difficulty": "medium",
   "type": "design",
   "stem": "An enterprise bank is expanding its existing Ethernet-based data center to support distributed AI training and inference. The IT leadership team wants to leverage their staff's existing Ethernet operational expertise while gaining AI-optimized performance such as adaptive routing, congestion control, and high effective bandwidth. Which NVIDIA networking platform is BEST suited for this environment?",
   "options": [
    "NVIDIA Spectrum-X Ethernet",
    "Standard unmanaged Gigabit Ethernet switches",
    "Legacy Fiber Channel SAN fabric",
    "Dedicated token-ring LAN rings"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Unmanaged Gigabit Ethernet cannot support modern AI training bandwidth or congestion control.",
    "2": "Legacy Fiber Channel and token-ring are not used for modern AI cluster fabrics.",
    "3": "Legacy Fiber Channel and token-ring are not used for modern AI cluster fabrics."
   },
   "explanation": "NVIDIA Spectrum-X is an Ethernet-based networking platform purpose-built for AI, combining familiar Ethernet operations with AI-specific adaptive routing and congestion control.",
   "lesson": "lessons/L15-1.html#o-INF-9",
   "source": {
    "label": "NVIDIA blog: Optimize large-scale AI workloads with Spectrum-X",
    "url": "https://developer.nvidia.com/blog/optimize-large-scale-ai-workloads-with-nvidia-spectrum-x/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-028",
   "n": 28,
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "An enterprise AI platform team manages a shared cluster where developers deploy containerized inference microservices alongside intermittent training pipelines. The team wants automated container scheduling, self-healing, rolling updates, and seamless integration with the NVIDIA GPU Operator to manage GPU drivers and plugins as pods. Which orchestration platform is the MOST appropriate choice?",
   "options": [
    "Kubernetes",
    "Static BIOS boot scripts",
    "Manual SSH cron jobs",
    "Standalone FTP file servers"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Static BIOS scripts, cron jobs, and FTP servers do not provide container orchestration or self-healing.",
    "2": "Static BIOS scripts, cron jobs, and FTP servers do not provide container orchestration or self-healing.",
    "3": "Static BIOS scripts, cron jobs, and FTP servers do not provide container orchestration or self-healing."
   },
   "explanation": "Kubernetes excels at orchestrating containerized microservices and integrates directly with the NVIDIA GPU Operator to automate driver, runtime, and monitoring deployment.",
   "lesson": "lessons/L15-1.html#o-OPS-2",
   "source": {
    "label": "NVIDIA GPU Operator documentation",
    "url": "https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/index.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-029",
   "n": 29,
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "easy",
   "type": "compare",
   "stem": "A technical pre-sales engineer is explaining to a customer why a single-GPU edge appliance is often sufficient for factory-floor inference even though the customer needed a multi-node GPU cluster to train the model. Which statement BEST explains this difference?",
   "options": [
    "Inference executes a single forward pass with fixed weights, whereas training repeatedly computes forward passes, backpropagation, and weight updates across massive datasets",
    "Inference uses double-precision floating-point (FP64) math exclusively, whereas training only uses integer arithmetic",
    "Training runs without any memory requirements, whereas inference requires terabytes of NVMe storage per request",
    "Inference automatically shrinks the neural network architecture down to a single CPU instruction at runtime"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Inference typically uses lower precision (FP16/BF16/FP8/INT8), not FP64.",
    "2": "Training requires far more memory than inference.",
    "3": "Models do not shrink into a single CPU instruction at runtime."
   },
   "explanation": "Inference uses the trained weights as they are and runs only the forward pass (for an LLM, one forward pass per generated token). Training repeats forward passes, backpropagation and weight updates over huge datasets, and must hold gradients and optimizer states, so it needs far more compute and memory than serving one request.",
   "lesson": "lessons/L15-1.html#o-EAK-2",
   "source": {
    "label": "NVIDIA blog: training vs inference",
    "url": "https://blogs.nvidia.com/blog/difference-deep-learning-training-inference-ai/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-030",
   "n": 30,
   "domain": "INF",
   "objective": "INF-3",
   "difficulty": "medium",
   "type": "multi",
   "pick": 2,
   "stem": "A colocation provider is upgrading an older data center hall to host next-generation liquid-cooled GPU racks. The facilities team wants to maximize energy efficiency and lower the facility's Power Usage Effectiveness (PUE) closer to 1.0. Which two strategies directly support this objective? (Choose two.)",
   "options": [
    "Implement direct-to-chip liquid cooling to capture heat directly at the processor source",
    "Reduce rack spacing by blocking all hot-aisle exhaust vents to trap heat inside the servers",
    "Use hot-aisle/cold-aisle containment to prevent warm exhaust air from mixing with cool intake air",
    "Keep all redundant cooling chillers running at maximum capacity regardless of actual IT load",
    "Install high-wattage incandescent lighting inside every server cabinet to stabilize humidity"
   ],
   "answer": [
    0,
    2
   ],
   "whyWrong": {
    "1": "Blocking vents causes severe overheating.",
    "3": "Running chillers at max load wastes energy and worsens PUE.",
    "4": "Incandescent lights add unnecessary heat load."
   },
   "explanation": "Direct-to-chip liquid cooling removes heat far more efficiently than air, and hot-aisle/cold-aisle containment prevents air mixing—both lowering cooling overhead and driving PUE closer to 1.0.",
   "lesson": "lessons/L15-1.html#o-INF-3",
   "source": {
    "label": "NVIDIA DGX SuperPOD Data Center Design: Cooling and Airflow Optimization",
    "url": "https://docs.nvidia.com/dgx-superpod/design-guides/dgx-superpod-data-center-design-h100/latest/cooling.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-031",
   "n": 31,
   "domain": "OPS",
   "objective": "OPS-4",
   "difficulty": "hard",
   "type": "case",
   "case": {
    "title": "Multi-Tenant Healthcare AI Cloud",
    "text": "A regional healthcare consortium operates a shared AI platform serving three hospitals. Hospital A runs continuous medical imaging model training jobs across multiple nodes; Hospital B hosts a patient-facing clinical chatbot requiring predictable, low-latency responses around the clock; and Hospital C runs small experimental notebooks intermittently. Recently, IT operators noticed that (1) Hospital B's chatbot latency spikes whenever Hospital A starts a large training run, (2) administrators struggle to keep GPU drivers and monitoring agents consistent across servers, and (3) a single large GPU allocated to Hospital C sits mostly idle for hours."
   },
   "stem": "To address Hospital C's underutilized GPU while securely isolating multiple lightweight experimental workloads on a single physical GPU, which virtualization or sharing consideration is MOST important for the consortium to evaluate?",
   "options": [
    "Whether the workloads require strict hardware memory/compute isolation (such as MIG or vGPU) versus lightweight time-slicing",
    "Whether disabling ECC memory will automatically double the number of physical GPUs inside the server",
    "Whether replacing the GPUs with dual-core CPUs will improve containerized multi-tenancy",
    "Whether moving all notebooks to a single shared administrator account eliminates the need for GPU scheduling"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Disabling ECC reduces reliability and does not create extra physical GPUs.",
    "2": "Replacing GPUs with CPUs or sharing a single account undermines performance and security.",
    "3": "Replacing GPUs with CPUs or sharing a single account undermines performance and security."
   },
   "explanation": "Choosing between hardware-isolated partitioning (MIG/vGPU) and lightweight time-slicing ensures workloads get the right balance of security, isolation, QoS, and GPU utilization.",
   "lesson": "lessons/L15-1.html#o-OPS-4",
   "source": {
    "label": "NVIDIA AI Enterprise: MIG-backed vGPU",
    "url": "https://docs.nvidia.com/ai-enterprise/release-9/latest/infra-software/vgpu/features/mig-backed-vgpu.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-032",
   "n": 32,
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "medium",
   "type": "multi",
   "pick": 2,
   "case": {
    "title": "Multi-Tenant Healthcare AI Cloud",
    "text": "A regional healthcare consortium operates a shared AI platform serving three hospitals. Hospital A runs continuous medical imaging model training jobs across multiple nodes; Hospital B hosts a patient-facing clinical chatbot requiring predictable, low-latency responses around the clock; and Hospital C runs small experimental notebooks intermittently. Recently, IT operators noticed that (1) Hospital B's chatbot latency spikes whenever Hospital A starts a large training run, (2) administrators struggle to keep GPU drivers and monitoring agents consistent across servers, and (3) a single large GPU allocated to Hospital C sits mostly idle for hours."
   },
   "stem": "In Case Study 2, administrators struggle to maintain consistent GPU drivers, container runtimes, and cluster-wide health monitoring across all servers. Which two NVIDIA operational tools directly help standardize and automate these tasks? (Choose two.)",
   "options": [
    "NVIDIA Base Command Manager",
    "NVIDIA GPU Operator (for Kubernetes environments)",
    "NVIDIA GeForce Game Ready Drivers",
    "Microsoft Paint 3D",
    "Standard SNMP v1 community strings without encryption"
   ],
   "answer": [
    0,
    1
   ],
   "whyWrong": {
    "2": "Game Ready Drivers are for consumer gaming PCs.",
    "3": "Paint 3D and unencrypted SNMP v1 are unrelated or insecure.",
    "4": "Paint 3D and unencrypted SNMP v1 are unrelated or insecure."
   },
   "explanation": "Base Command Manager automates bare-metal provisioning and cluster management, while the NVIDIA GPU Operator automates GPU software components (drivers, container toolkit, DCGM) inside Kubernetes. Name note: NVIDIA Base Command Manager was formerly called Bright Cluster Manager.",
   "lesson": "lessons/L15-1.html#o-OPS-1",
   "source": {
    "label": "NVIDIA Base Command Manager: workload management",
    "url": "https://docs.nvidia.com/base-command-manager/product-manuals/admin/workloadmanagement"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-033",
   "n": 33,
   "domain": "INF",
   "objective": "INF-7",
   "difficulty": "hard",
   "type": "case",
   "case": {
    "title": "Multi-Tenant Healthcare AI Cloud",
    "text": "A regional healthcare consortium operates a shared AI platform serving three hospitals. Hospital A runs continuous medical imaging model training jobs across multiple nodes; Hospital B hosts a patient-facing clinical chatbot requiring predictable, low-latency responses around the clock; and Hospital C runs small experimental notebooks intermittently. Recently, IT operators noticed that (1) Hospital B's chatbot latency spikes whenever Hospital A starts a large training run, (2) administrators struggle to keep GPU drivers and monitoring agents consistent across servers, and (3) a single large GPU allocated to Hospital C sits mostly idle for hours."
   },
   "stem": "During the latency spikes described in Case Study 2, operators notice that Hospital A's massive distributed training dataset transfers are saturating the shared storage/network fabric used by Hospital B's real-time chatbot. Which architectural improvement BEST resolves this contention?",
   "options": [
    "Separate high-bandwidth training/storage traffic from latency-sensitive inference and management traffic using dedicated fabrics or proper QoS isolation",
    "Combine all management, BMC, storage, training, and public web traffic onto a single flat 1 Gbps Ethernet switch",
    "Disable GPU acceleration on Hospital B's chatbot so that it runs exclusively over the out-of-band BMC network",
    "Increase the batch size of Hospital A's training jobs to saturate the remaining switch buffers"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Combining all traffic onto a flat 1 Gbps switch worsens contention.",
    "2": "BMC networks are strictly for out-of-band management, not chatbot inference.",
    "3": "Increasing batch size does not relieve network buffer saturation."
   },
   "explanation": "Isolating high-throughput east-west training/storage traffic from latency-sensitive inference and management traffic prevents \"noisy neighbor\" network saturation.",
   "lesson": "lessons/L15-1.html#o-INF-7",
   "source": {
    "label": "NVIDIA Reference Architectures: Deep Dive",
    "url": "https://docs.nvidia.com/enterprise-reference-architectures/white-paper/latest/reference-architectures-deep-dive.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-034",
   "n": 34,
   "domain": "EAK",
   "objective": "EAK-8",
   "difficulty": "easy",
   "type": "concept",
   "stem": "Which task is a modern data center CPU generally better suited for than a GPU?",
   "options": [
    "Managing operating system processes, complex branching logic, and coordinating I/O across devices",
    "Performing billions of parallel matrix multiplications simultaneously during neural network training",
    "Executing uniform vector operations across massive batches of unstructured image pixels",
    "Running high-throughput transformer attention layers with low-precision tensor cores"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Parallel matrix math, uniform vector operations, and transformer attention layers are GPU strengths.",
    "2": "Parallel matrix math, uniform vector operations, and transformer attention layers are GPU strengths.",
    "3": "Parallel matrix math, uniform vector operations, and transformer attention layers are GPU strengths."
   },
   "explanation": "CPUs excel at general-purpose OS tasks, complex branching/control logic, and device I/O coordination due to their low-latency, high-single-thread-performance cores.",
   "lesson": "lessons/L15-1.html#o-EAK-8",
   "source": {
    "label": "CUDA C++ Best Practices Guide",
    "url": "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-035",
   "n": 35,
   "domain": "INF",
   "objective": "INF-10",
   "difficulty": "medium",
   "type": "troubleshoot",
   "stem": "A security engineer at a cloud provider discovers that software-defined networking, encryption, and firewall agents running on the host CPUs of an AI cluster are consuming a large portion of CPU cycles, starving data-loading pipelines that feed the GPUs. Which hardware component should be introduced to offload these infrastructure services?",
   "options": [
    "A Data Processing Unit (DPU) such as NVIDIA BlueField",
    "Additional solid-state NVMe cache drives in the front bay",
    "A larger uninterrupted power supply (UPS) unit in the rack",
    "A higher-resolution KVM console monitor attached to the head node"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "NVMe drives, UPS units, and KVM monitors do not offload CPU networking/security tasks.",
    "2": "NVMe drives, UPS units, and KVM monitors do not offload CPU networking/security tasks.",
    "3": "NVMe drives, UPS units, and KVM monitors do not offload CPU networking/security tasks."
   },
   "explanation": "A DPU (like NVIDIA BlueField) offloads networking, security, and storage services from the host CPU, freeing CPU cycles for data loading and application pipelines.",
   "lesson": "lessons/L15-1.html#o-INF-10",
   "source": {
    "label": "Offloading and Isolating Data Center Workloads with NVIDIA BlueField DPU (NVIDIA Technical Blog)",
    "url": "https://developer.nvidia.com/blog/offloading-and-isolating-data-center-workloads-with-bluefield-dpu/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-036",
   "n": 36,
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "medium",
   "type": "compare",
   "stem": "A customer asks for the key difference between deploying an NVIDIA DGX system versus building a cluster from NVIDIA-Certified Systems offered by OEM partners. Which explanation is MOST accurate?",
   "options": [
    "DGX systems are fully integrated, purpose-built AI systems engineered and supported directly by NVIDIA, while NVIDIA-Certified Systems are OEM servers validated by NVIDIA to meet enterprise AI performance and scalability standards",
    "DGX systems can only run CPU workloads, whereas NVIDIA-Certified Systems are restricted exclusively to consumer gaming",
    "NVIDIA-Certified Systems cannot run Linux operating systems, whereas DGX systems run exclusively on mobile OS platforms",
    "DGX systems are software-only container catalogs, while NVIDIA-Certified Systems are physical network switches"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "All three mischaracterize hardware vs software and supported OS/workloads.",
    "2": "All three mischaracterize hardware vs software and supported OS/workloads.",
    "3": "All three mischaracterize hardware vs software and supported OS/workloads."
   },
   "explanation": "DGX systems are turnkey, NVIDIA-engineered systems with full-stack support; NVIDIA-Certified Systems are OEM partner servers tested and validated by NVIDIA for enterprise AI workloads.",
   "lesson": "lessons/L15-1.html#o-EAK-6",
   "source": {
    "label": "NVIDIA HGX Platform",
    "url": "https://www.nvidia.com/en-us/data-center/hgx/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-037",
   "n": 37,
   "domain": "OPS",
   "objective": "OPS-3",
   "difficulty": "medium",
   "type": "troubleshoot",
   "stem": "An operator notices that a GPU's power draw is consistently hitting its configured cap and its clock speeds are stepping down, even though GPU temperature remains within safe operating limits. What is the MOST likely explanation?",
   "options": [
    "The GPU is experiencing power capping/throttling under a heavy compute load, which is normal behavior to stay within the configured power envelope",
    "The GPU memory modules have been physically disconnected from the PCIe bus",
    "The cooling fans have failed completely and caused an immediate emergency shutdown",
    "The server's out-of-band BMC network cable has been unplugged"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Disconnected memory, failed fans, or unplugged BMC cables would cause faults or shutdowns rather than normal power-cap regulation.",
    "2": "Disconnected memory, failed fans, or unplugged BMC cables would cause faults or shutdowns rather than normal power-cap regulation.",
    "3": "Disconnected memory, failed fans, or unplugged BMC cables would cause faults or shutdowns rather than normal power-cap regulation."
   },
   "explanation": "When temperatures are safe but power draw hits the configured cap and clocks dip, the GPU is simply regulating itself to remain within its assigned power envelope (power throttling). Hub note: nvidia-smi and DCGM report this as the \"SW Power Cap\" clock event (throttle) reason; a thermal cause would show a thermal slowdown reason instead.",
   "lesson": "lessons/L15-1.html#o-OPS-3",
   "source": {
    "label": "NVIDIA DCGM field constants (clock event reasons)",
    "url": "https://docs.nvidia.com/datacenter/dcgm/latest/dcgm-api/dcgm-api-field-constants.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-038",
   "n": 38,
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "easy",
   "type": "concept",
   "stem": "Which statement BEST represents the hierarchical relationship between Artificial Intelligence (AI), Machine Learning (ML), and Deep Learning (DL)?",
   "options": [
    "Deep learning is a subset of machine learning, which is a subset of artificial intelligence",
    "Artificial intelligence is a subset of deep learning, which is a subset of machine learning",
    "Machine learning and deep learning are completely unrelated fields with no overlap with artificial intelligence",
    "Artificial intelligence is exclusively a hardware technology, while ML and DL are purely physical cabling standards"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "These misstate the standard conceptual hierarchy.",
    "2": "These misstate the standard conceptual hierarchy.",
    "3": "These misstate the standard conceptual hierarchy."
   },
   "explanation": "AI is the broad umbrella field; ML is a subset of AI focused on learning from data; DL is a subset of ML using multi-layer neural networks.",
   "lesson": "lessons/L15-1.html#o-EAK-3",
   "source": {
    "label": "NVIDIA glossary: machine learning",
    "url": "https://www.nvidia.com/en-gb/glossary/machine-learning/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-039",
   "n": 39,
   "domain": "INF",
   "objective": "INF-8",
   "difficulty": "easy",
   "type": "concept",
   "stem": "In an AI data center, what is the primary benefit of using GPUDirect Storage (GDS) during large-scale model training?",
   "options": [
    "It enables a direct data path between local or remote storage and GPU memory, bypassing host CPU bounce buffers",
    "It compresses all raw training datasets using lossless audio codecs before saving them to tape",
    "It replaces the need for power supplies inside network-attached storage arrays",
    "It automatically converts relational SQL databases into visual PowerPoint presentations"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "These are inaccurate distractors.",
    "2": "These are inaccurate distractors.",
    "3": "These are inaccurate distractors."
   },
   "explanation": "GPUDirect Storage (GDS) establishes a direct DMA path between storage and GPU memory, eliminating unnecessary copies through host CPU memory bounce buffers.",
   "lesson": "lessons/L15-1.html#o-INF-8",
   "source": {
    "label": "NVIDIA Magnum IO GPUDirect Storage",
    "url": "https://developer.nvidia.com/gpudirect-storage"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-040",
   "n": 40,
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A systems administrator needs to manage bare-metal provisioning, OS image deployment, cluster health monitoring, and workload manager integration across a newly deployed rack of GPU servers from a single unified interface. Which NVIDIA management tool is specifically designed for this role?",
   "options": [
    "NVIDIA Base Command Manager",
    "NVIDIA TensorRT-LLM",
    "NVIDIA Omniverse Launcher",
    "NVIDIA GeForce Experience"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "TensorRT-LLM is an LLM inference engine.",
    "2": "Omniverse Launcher installed Omniverse desktop apps, not data center provisioning. NVIDIA deprecated it on October 1, 2025.",
    "3": "GeForce Experience was consumer gaming software, replaced by the NVIDIA app in November 2024."
   },
   "explanation": "NVIDIA Base Command Manager provides unified bare-metal provisioning, OS image management, cluster monitoring, and integration with schedulers like Slurm and Kubernetes. Name note: Base Command Manager was formerly Bright Cluster Manager. Two distractors are also retired: Omniverse Launcher was deprecated on October 1, 2025, and GeForce Experience was replaced by the NVIDIA app in November 2024.",
   "lesson": "lessons/L15-1.html#o-OPS-1",
   "source": {
    "label": "NVIDIA Base Command Manager",
    "url": "https://www.nvidia.com/en-us/data-center/base-command-manager/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-041",
   "n": 41,
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "medium",
   "type": "multi",
   "pick": 2,
   "stem": "A media streaming company plans to deploy a generative AI model for real-time video captioning serving tens of thousands of concurrent viewers. Which two architectural strategies are MOST effective for optimizing this inference workload? (Choose two.)",
   "options": [
    "Apply model quantization (e.g., FP8 or INT8) to reduce memory footprint and boost throughput",
    "Use dynamic batching in an inference server (such as NVIDIA Triton) to balance latency and GPU utilization",
    "Add extra optimizer states to GPU memory so backpropagation runs on every viewer stream",
    "Disable all GPU acceleration and force every video frame through single-threaded shell scripts",
    "Store full multi-epoch training checkpoints inside the client's web browser cache"
   ],
   "answer": [
    0,
    1
   ],
   "whyWrong": {
    "2": "Backpropagation/optimizer states are only for training.",
    "3": "Shell scripts and browser caches are unsuitable for large-scale real-time inference.",
    "4": "Shell scripts and browser caches are unsuitable for large-scale real-time inference."
   },
   "explanation": "Quantization (e.g., FP8/INT8) reduces memory bandwidth needs and speeds up inference, while dynamic batching maximizes GPU utilization while honoring latency targets. Name update: Triton is now NVIDIA Dynamo-Triton (renamed March 2025); dynamic batching works the same way.",
   "lesson": "lessons/L15-1.html#o-EAK-2",
   "source": {
    "label": "NVIDIA Dynamo-Triton (formerly Triton Inference Server)",
    "url": "https://developer.nvidia.com/dynamo-triton"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-042",
   "n": 42,
   "domain": "INF",
   "objective": "INF-4",
   "difficulty": "easy",
   "type": "scenario",
   "stem": "A retail startup wants to experiment with training a small AI prototype over a two-week period without making a large upfront capital expenditure (CapEx) on servers, rack space, or facility cooling. Which infrastructure approach is MOST suitable for this short-term need?",
   "options": [
    "Public cloud GPU instances using on-demand or pay-as-you-go pricing",
    "Constructing a brand-new dedicated Tier-4 on-premises data center building",
    "Purchasing a multi-rack liquid-cooled DGX SuperPOD with a five-year hardware lease",
    "Buying consumer laptops and linking them together over public Wi-Fi"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Building a Tier-4 facility or leasing a SuperPOD requires huge upfront cost and long lead times.",
    "2": "Building a Tier-4 facility or leasing a SuperPOD requires huge upfront cost and long lead times.",
    "3": "Consumer laptops over Wi-Fi are unsuitable for enterprise AI prototyping."
   },
   "explanation": "Short-term experimentation without CapEx is the textbook use case for public cloud on-demand GPU instances.",
   "lesson": "lessons/L15-1.html#o-INF-4",
   "source": {
    "label": "NVIDIA: Evolving Your Infrastructure for AI (Top Considerations for IT Leaders)",
    "url": "https://images.nvidia.com/aem-dam/Solutions/documents/bus-leader-industry-brief-evolving-for-ai-3150350.pdf"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-043",
   "n": 43,
   "domain": "INF",
   "objective": "INF-2",
   "difficulty": "hard",
   "type": "multi",
   "pick": 3,
   "stem": "An enterprise architect is scaling an AI training cluster from a single 8-GPU node to a multi-node cluster of 16 nodes (128 GPUs total). Which three considerations become significantly more critical during this scale-out transition? (Choose three.)",
   "options": [
    "Designing a high-bandwidth, low-latency, non-blocking inter-node network fabric (e.g., InfiniBand or Spectrum-X)",
    "Ensuring the storage subsystem can sustain parallel reads from all 16 nodes without starving GPUs",
    "Planning rack-level power distribution, cooling capacity, and structured cabling for higher density",
    "Installing a dedicated wireless mouse and keyboard on every compute node inside the cold aisle",
    "Disabling out-of-band BMC management interfaces to save electrical power"
   ],
   "answer": [
    0,
    1,
    2
   ],
   "whyWrong": {
    "3": "Mice/keyboards per node are unnecessary, and disabling BMC destroys remote manageability.",
    "4": "Mice/keyboards per node are unnecessary, and disabling BMC destroys remote manageability."
   },
   "explanation": "Scaling out to 16 nodes shifts bottlenecks to inter-node networking, parallel storage throughput, and rack-level power/cooling/cabling design.",
   "lesson": "lessons/L15-1.html#o-INF-2",
   "source": {
    "label": "NVIDIA blog: NVLink, the scale-up network for AI factories",
    "url": "https://developer.nvidia.com/blog/nvidia-nvlink-the-scale-up-network-for-ai-factories/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-044",
   "n": 44,
   "domain": "EAK",
   "objective": "EAK-7",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "An MLOps engineer needs to serve multiple different models (PyTorch, TensorRT, and ONNX) simultaneously from the same GPU cluster using standardized HTTP/gRPC endpoints, dynamic batching, and model versioning. Which NVIDIA software component is specifically built for this purpose?",
   "options": [
    "NVIDIA Triton Inference Server (now NVIDIA Dynamo-Triton)",
    "NVIDIA NVLink Bridge",
    "NVIDIA Quantum InfiniBand Switch",
    "Intelligent Platform Management Interface (IPMI)"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "NVLink Bridge, InfiniBand switches, and IPMI are hardware/management components, not model servers.",
    "2": "NVLink Bridge, InfiniBand switches, and IPMI are hardware/management components, not model servers.",
    "3": "NVLink Bridge, InfiniBand switches, and IPMI are hardware/management components, not model servers."
   },
   "explanation": "NVIDIA Triton Inference Server supports multiple frameworks concurrently (PyTorch, TensorRT, ONNX) with standardized HTTP/gRPC APIs, dynamic batching, and model versioning. Name update: NVIDIA renamed Triton Inference Server to NVIDIA Dynamo-Triton in March 2025, as part of the NVIDIA Dynamo platform. The exam may still say Triton Inference Server, so recognize both names.",
   "lesson": "lessons/L15-1.html#o-EAK-7",
   "source": {
    "label": "NVIDIA Dynamo-Triton (formerly Triton Inference Server)",
    "url": "https://developer.nvidia.com/dynamo-triton"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-045",
   "n": 45,
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "hard",
   "type": "troubleshoot",
   "stem": "On a shared multi-node AI cluster, engineers complain that small, single-GPU jobs are running fine, but 8-node distributed training jobs remain stuck in the pending queue even though 8 individual GPUs are free scattered across 8 different servers. What is the MOST likely cause?",
   "options": [
    "Cluster fragmentation and scheduling topology constraints prevent the scheduler from allocating contiguous, full-node resources required by the distributed job",
    "The GPU drivers on all 8 servers have been uninstalled simultaneously",
    "The cooling system has dropped the cold-aisle temperature below freezing",
    "The GPUs are running too fast to be tracked by the job scheduler"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Uninstalled drivers would cause errors, not healthy single-GPU jobs.",
    "2": "Cold temperatures and fast GPUs do not trap jobs in a pending queue.",
    "3": "Cold temperatures and fast GPUs do not trap jobs in a pending queue."
   },
   "explanation": "Scattered free GPUs cannot satisfy a multi-node job that needs full contiguous nodes or specific network-topology affinity, causing queue starvation due to cluster fragmentation. Hub note: an 8-node job typically asks for eight whole nodes (all their GPUs, often within one network block). Eight single GPUs spread over eight busy servers cannot satisfy that, however many GPUs are free in total.",
   "lesson": "lessons/L15-1.html#o-OPS-2",
   "source": {
    "label": "Base Command Manager administrator manual: workload management",
    "url": "https://docs.nvidia.com/base-command-manager/product-manuals/admin/workloadmanagement"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-046",
   "n": 46,
   "domain": "EAK",
   "objective": "EAK-4",
   "difficulty": "easy",
   "type": "scenario",
   "stem": "A business executive asks why pre-trained foundation models have drastically lowered the barrier for enterprises to adopt AI compared to five years ago. Which explanation is MOST accurate?",
   "options": [
    "Enterprises can fine-tune or prompt existing large pre-trained models with much smaller domain-specific datasets instead of training from scratch",
    "Foundation models eliminate the need for GPUs, networking, and data centers completely",
    "Foundation models require zero data privacy or governance controls when handling customer records",
    "Foundation models can only run on legacy single-core mainframe processors"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Foundation models still require GPUs/data centers and strong data governance.",
    "2": "Foundation models still require GPUs/data centers and strong data governance.",
    "3": "Foundation models still require GPUs/data centers and strong data governance."
   },
   "explanation": "Pre-trained foundation models allow enterprises to adapt general capabilities using smaller domain-specific datasets (via fine-tuning or RAG/prompting), drastically reducing training time and cost.",
   "lesson": "lessons/L15-1.html#o-EAK-4",
   "source": {
    "label": "NVIDIA Developer: Deep Learning Software (NGC catalog)",
    "url": "https://developer.nvidia.com/deep-learning-software"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-047",
   "n": 47,
   "domain": "INF",
   "objective": "INF-1",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A research team plans to train a computer vision model that requires large batch sizes of high-resolution 3D medical scans. During initial tests, the training script repeatedly crashes with an \"Out of Memory (OOM)\" error on the GPU. Which hardware resource upgrade MOST directly addresses this constraint?",
   "options": [
    "Selecting GPUs with larger High Bandwidth Memory (HBM/VRAM) capacity",
    "Adding faster cooling fans to the data center's hot-aisle exhaust",
    "Replacing the rack's uninterruptible power supply (UPS) battery pack",
    "Upgrading the out-of-band BMC management switch from 1 Gbps to 10 Gbps"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Cooling fans, UPS batteries, and BMC switches do not expand GPU memory capacity.",
    "2": "Cooling fans, UPS batteries, and BMC switches do not expand GPU memory capacity.",
    "3": "Cooling fans, UPS batteries, and BMC switches do not expand GPU memory capacity."
   },
   "explanation": "Out-of-Memory (OOM) errors occur when model weights, gradients, and large batch activations exceed available GPU VRAM/HBM capacity.",
   "lesson": "lessons/L15-1.html#o-INF-1",
   "source": {
    "label": "NVIDIA H200 GPU specifications",
    "url": "https://www.nvidia.com/en-us/data-center/h200/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-048",
   "n": 48,
   "domain": "EAK",
   "objective": "EAK-5",
   "difficulty": "easy",
   "type": "scenario",
   "stem": "A telecommunications provider wants to use AI to automatically route customer inquiries, summarize call transcripts in real time, and predict network tower congestion before service outages occur. Which pair of AI domains BEST covers these use cases?",
   "options": [
    "Natural Language Processing (NLP)/LLMs and predictive analytics/time-series ML",
    "3D architectural rendering and desktop word processing",
    "Manual spreadsheet macros and static rule-based firewalls",
    "Optical disc archiving and physical cable labeling"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "These do not address the telecom AI scenarios described.",
    "2": "These do not address the telecom AI scenarios described.",
    "3": "These do not address the telecom AI scenarios described."
   },
   "explanation": "Routing inquiries and summarizing call transcripts rely on NLP/LLMs, while predicting tower congestion relies on predictive analytics and time-series ML.",
   "lesson": "lessons/L15-1.html#o-EAK-5",
   "source": {
    "label": "NVIDIA Glossary: What Are Large Language Models?",
    "url": "https://www.nvidia.com/en-us/glossary/large-language-models/"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-049",
   "n": 49,
   "domain": "INF",
   "objective": "INF-5",
   "difficulty": "medium",
   "type": "troubleshoot",
   "stem": "A data center operator inspects a newly commissioned AI cluster where training performance scales poorly across nodes. All GPU servers pass local single-node benchmarks, and the storage array reports low utilization. Which cluster component should the operator investigate FIRST?",
   "options": [
    "The scale-out inter-node networking fabric (switches, transceivers, cables, or RDMA/adaptive routing settings)",
    "The front-panel bezel LEDs on the compute chassis",
    "The ergonomic chairs inside the network operations center (NOC)",
    "The print queue on the building's administrative copier"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "Chassis LEDs, NOC chairs, and copiers do not affect distributed training scaling.",
    "2": "Chassis LEDs, NOC chairs, and copiers do not affect distributed training scaling.",
    "3": "Chassis LEDs, NOC chairs, and copiers do not affect distributed training scaling."
   },
   "explanation": "When single-node GPU performance and storage are healthy but multi-node scaling is poor, the inter-node scale-out fabric (links, optics, switches, RDMA config) is the prime suspect.",
   "lesson": "lessons/L15-1.html#o-INF-5",
   "source": {
    "label": "DGX SuperPOD (H200) reference architecture: storage architecture",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture/scalable-infrastructure-h200/latest/storage-architecture.html"
   },
   "verified": "2026-12-17"
  },
  {
   "id": "M5-050",
   "n": 50,
   "domain": "INF",
   "objective": "INF-2",
   "difficulty": "medium",
   "type": "compare",
   "stem": "Which statement BEST distinguishes scaling up from scaling out in an accelerated AI infrastructure?",
   "options": [
    "Scaling up increases resources within a single node (e.g., more GPUs/memory via NVLink), while scaling out adds more interconnected nodes across a high-speed cluster fabric",
    "Scaling up always means moving workloads to a public cloud, while scaling out means shutting down on-premises servers",
    "Scaling up replaces GPUs with CPUs, while scaling out replaces Ethernet cables with Wi-Fi",
    "Scaling up is used exclusively for storage arrays, while scaling out is used exclusively for cooling chillers"
   ],
   "answer": [
    0
   ],
   "whyWrong": {
    "1": "These misdefine scale-up vs scale-out architecture concepts.",
    "2": "These misdefine scale-up vs scale-out architecture concepts.",
    "3": "These misdefine scale-up vs scale-out architecture concepts."
   },
   "explanation": "Scaling up adds capacity inside a single node (e.g., more GPUs linked by NVLink/NVSwitch), whereas scaling out adds more nodes interconnected via a high-speed cluster fabric. Hub note: with rack-scale systems such as GB200 NVL72, one NVLink scale-up domain now spans a whole rack of 72 GPUs, so \"scale up\" no longer means a single server only.",
   "lesson": "lessons/L15-1.html#o-INF-2",
   "source": {
    "label": "NVIDIA blog: NVLink, the scale-up network for AI factories",
    "url": "https://developer.nvidia.com/blog/nvidia-nvlink-the-scale-up-network-for-ai-factories/"
   },
   "verified": "2026-12-17"
  }
 ]
};
