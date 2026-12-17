/* NCA-AIIO Master Study Hub: official NVIDIA course quiz (Coursera, Module 4). Questions and options by NVIDIA; answers and explanations written for this hub, facts checked on NVIDIA sites 2026-12-16. */
window.QUIZ_BANK = {
 "id": "official",
 "title": "Official Mock: NVIDIA course quiz",
 "prefix": "OF",
 "official": true,
 "passMark": 70,
 "description": "The 25 graded questions from NVIDIA's own Coursera course, AI Infrastructure and Operations Fundamentals (Module 4), with answers and explanations added for this hub.",
 "sourceNote": "Questions and options are NVIDIA's, from the Module 4 graded assignment of the Coursera course AI Infrastructure and Operations Fundamentals; the course pass mark is 70%. NVIDIA does not show the answer key, so the answers and explanations were written for this hub from the course content and checked on NVIDIA's websites on 2026-12-16.",
 "built": "2026-12-16",
 "questions": [
  {
   "id": "OF-001",
   "n": 1,
   "domain": "INF",
   "objective": "INF-2",
   "secondary": [
    "INF-5"
   ],
   "difficulty": "medium",
   "type": "compare",
   "tests": "DGX BasePOD = DGX systems + NVIDIA networking + partner storage + NVIDIA software, to speed up AI deployment",
   "concept": "official-basepod-definition",
   "stem": "Which of the following accurately describes the NVIDIA DGX BasePOD reference architecture?",
   "options": [
    "It allows the flexibility of an AI infrastructure based on NVIDIA DGX systems combined with 3rd party networking.",
    "It provides infrastructure, networking, and software components to accelerate deployment and execution of AI workloads.",
    "It consists of NVIDIA DGX systems, networking systems, and storage solutions, excluding software.",
    "It is a standalone AI software solution without any hardware integration."
   ],
   "answer": [
    1
   ],
   "explanation": "DGX BasePOD is NVIDIA's tested blueprint for an enterprise AI cluster. It brings together NVIDIA DGX systems, NVIDIA networking (InfiniBand or Ethernet), storage from NVIDIA-validated partners and a software layer: Base Command for cluster management with Slurm or Kubernetes, NGC, and NVIDIA AI Enterprise. Because all of that is designed and tested together, teams can deploy and run AI workloads sooner. The words that make this option right are \"networking, and software\": BasePOD is a full stack, not only hardware.",
   "whyWrong": {
    "0": "This swaps the parts. The third-party element in BasePOD is the storage, from NVIDIA-validated storage partners. The networking in the design is NVIDIA's own InfiniBand or Ethernet.",
    "2": "The software stack (Base Command, NGC, NVIDIA AI Enterprise) is a core part of BasePOD. \"Excluding software\" is the giveaway: without it you would just have a rack of hardware.",
    "3": "BasePOD is built around DGX hardware, networking and storage. It is not a software-only product."
   },
   "lesson": "lessons/L11-1.html#basepod-stack",
   "source": {
    "label": "NVIDIA DGX BasePOD reference architecture: overview",
    "url": "https://docs.nvidia.com/dgx-basepod/reference-architecture-infrastructure-foundation-enterprise-ai/latest/dgx-basepod-overview.html"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-002",
   "n": 2,
   "domain": "INF",
   "objective": "INF-9",
   "secondary": [
    "INF-2"
   ],
   "difficulty": "easy",
   "type": "compare",
   "tests": "NVLink is a direct, high-speed GPU-to-GPU interconnect, much faster than PCIe",
   "concept": "official-nvlink-purpose",
   "stem": "What is the main purpose of NVIDIA's NVLink interconnect in a multi-GPU setup?",
   "options": [
    "To communicate between the GPU and a CPU, surpassing PCIe speeds.",
    "To enable high-speed data transfer and communication between GPUs, significantly faster than PCIe speeds.",
    "To optimize GPU memory management for efficient data storage and retrieval.",
    "To allocate power resources evenly among GPUs to prevent overheating."
   ],
   "answer": [
    1
   ],
   "explanation": "NVLink is NVIDIA's direct GPU-to-GPU link. In a traditional server, GPUs talk over PCIe, which becomes the bottleneck when they swap large amounts of data during training. NVLink gives each GPU many times the bandwidth of PCIe. NVLink Switch (NVSwitch) then extends it so every GPU in a server or rack can reach every other one at full speed. In short, NVLink scales up GPUs working as one.",
   "whyWrong": {
    "0": "Tempting, because NVIDIA does use a version of NVLink between CPU and GPU: NVLink-C2C inside Grace Hopper and Grace Blackwell superchips. But the question asks about a multi-GPU setup, where NVLink's main job is GPU-to-GPU traffic. CPU-to-GPU links in most servers are PCIe.",
    "2": "NVLink moves data between GPUs. It does not manage how data is stored or retrieved in a GPU's memory.",
    "3": "Power is handled by the power supplies and the GPUs' own power management, not by an interconnect."
   },
   "lesson": "lessons/L07-3.html#nvlink",
   "source": {
    "label": "NVIDIA NVLink and NVLink Switch",
    "url": "https://www.nvidia.com/en-us/data-center/nvlink/"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-003",
   "n": 3,
   "domain": "INF",
   "objective": "INF-9",
   "secondary": [
    "INF-8"
   ],
   "difficulty": "easy",
   "type": "compare",
   "tests": "InfiniBand gives low latency, high throughput and in-network offloads (RDMA, SHARP)",
   "concept": "official-infiniband-benefits",
   "stem": "How does InfiniBand enhance the performance of AI workloads?",
   "options": [
    "By offering low latency, high throughput, and intelligent offloading features for optimized data processing",
    "By offering high latency, low throughput, and intelligent offloading features for optimized data processing.",
    "By providing CPU-to-GPU communication at incredibly high speeds.",
    "By prioritizing data transmission based on computational requirements."
   ],
   "answer": [
    0
   ],
   "explanation": "InfiniBand is a network built for HPC and AI. It has very low latency and high throughput (NVIDIA Quantum-X800 switches run at 800 Gb/s per port). It also has intelligent offloads: RDMA moves data memory to memory without involving the CPU, and NVIDIA SHARP performs collective operations such as all-reduce inside the switches, which cuts the data GPUs must exchange during training.",
   "whyWrong": {
    "1": "This is option A with latency and throughput reversed. High latency and low throughput would slow distributed training: InfiniBand is chosen for the opposite. Read every word in near-identical options.",
    "2": "InfiniBand connects servers to each other and to storage (scale-out). Communication between a CPU and a GPU inside a server uses PCIe, or NVLink-C2C in Grace superchips.",
    "3": "Vague, and not what defines InfiniBand. Its benefit comes from low latency, high bandwidth, RDMA and in-network computing, not from ranking traffic by \"computational requirements\"."
   },
   "lesson": "lessons/L08-2.html#infiniband",
   "source": {
    "label": "NVIDIA Technical Blog: SHARP in-network computing on InfiniBand",
    "url": "https://developer.nvidia.com/blog/advancing-performance-with-nvidia-sharp-in-network-computing"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-004",
   "n": 4,
   "domain": "INF",
   "objective": "INF-4",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "A maturing cloud AI project with rising cost and latency should move to hybrid: iterate on-prem, scale in the cloud",
   "concept": "official-hybrid-strategy",
   "stem": "In the past six months, your cloud-based AI project has grown substantially, with increased scale and expenses. What started as experimental with sporadic GPU usage has now evolved into a more complex phase requiring frequent iterations of complex models. Concurrently, escalating GPU and storage costs, coupled with rising latency, are impacting the overall models performance. What strategy would you recommend to manage costs and optimize performance in the cloud for your AI project?",
   "options": [
    "Open a support ticket with the cloud provider to investigate and address latency and cost issues affecting the project.",
    "Consider moving to a cloud provider with more competitive pricing and better performance to reduce costs and improve project efficiency.",
    "Consider moving the entire AI project to an on-premises environment to gain better control over costs and performance.",
    "Adopt a hybrid approach where you develop and iterate on-premises, then deploy at scale in the cloud to balance cost and performance needs."
   ],
   "answer": [
    3
   ],
   "explanation": "The scenario describes the course's AI maturity curve. The cloud is ideal for sporadic experiments: low barrier to entry and you pay only when you use it. Once work turns into frequent, heavy iterations, pay-per-hour GPUs and growing data (data gravity) push costs past an inflection point. NVIDIA's answer is hybrid. Do the constant development and iteration on dedicated on-prem systems, where a fixed cost buys unlimited runs. Keep the cloud for elastic, large-scale deployment. That balances cost and performance instead of trading one for the other.",
   "whyWrong": {
    "0": "A ticket might fix a misconfiguration, but it does not address the real cause: usage changed from sporadic to frequent, and pay-per-hour pricing punishes steady heavy use.",
    "1": "Switching providers keeps the same pay-per-use model, adds migration work and data-transfer cost, and doesn't change the usage pattern behind the bills.",
    "2": "On-prem gives cost control for steady work, but moving everything gives up the cloud's elasticity for scaling out deployment. It's possible, but not the balanced, best answer the scenario asks for."
   },
   "lesson": "lessons/L12-4.html#hybrid",
   "source": {
    "label": "NVIDIA Blog: developing AI on premises vs in the cloud",
    "url": "https://blogs.nvidia.com/blog/whats-difference-between-ai-on-premises-in-the-cloud/"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-005",
   "n": 5,
   "domain": "EAK",
   "objective": "EAK-5",
   "difficulty": "easy",
   "type": "compare",
   "tests": "Real-time image analysis to identify cancer cells is an AI use case in healthcare",
   "concept": "official-healthcare-ai",
   "stem": "Which of the following exemplifies the application of AI in the healthcare sector?",
   "options": [
    "Enabling real-time image analysis for cancer cell identification.",
    "Enhancing communication between medical professionals and patients.",
    "Managing patients' medical appointments.",
    "Automating administrative tasks in hospital management systems."
   ],
   "answer": [
    0
   ],
   "explanation": "Spotting cancer cells in images is a classic AI task: a deep learning model trained on labelled images recognises patterns a person would take much longer to find. The course's example is Invenio Imaging, whose system uses NVIDIA GPUs to analyse tissue biopsies in the operating room and return results in minutes, while the patient is still in surgery.",
   "whyWrong": {
    "1": "Better communication is a worthy goal, and chatbots can help, but as written this is a general improvement, not a specific AI application.",
    "2": "Scheduling appointments is ordinary software. Nothing in the option needs a model that learns from data.",
    "3": "Administrative automation is usually rules-based workflow software. It can include AI, but the option does not describe one, so it is the weaker example."
   },
   "lesson": "lessons/L01-1.html#devices",
   "source": {
    "label": "NVIDIA Blog: healthcare AI startup analyzes cancer cells in the operating room",
    "url": "https://blogs.nvidia.com/blog/2023/09/27/healthcare-ai-startup-analyzes-cancer-cells-in-the-operating-room"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-006",
   "n": 6,
   "domain": "OPS",
   "objective": "OPS-1",
   "secondary": [
    "OPS-2"
   ],
   "difficulty": "medium",
   "type": "compare",
   "tests": "Workload management and monitoring allocate resources, schedule jobs and check resource usage",
   "concept": "official-workload-management-purpose",
   "stem": "Why are workload management and monitoring considered critical tasks in an AI cluster?",
   "options": [
    "They facilitate communication between different components of the AI cluster.",
    "They ensure efficient resource allocation, job scheduling, and checking resource usage.",
    "They involve ensuring proper hardware installation and maintenance within the cluster.",
    "They optimize energy consumption and reduce operational costs in the AI cluster."
   ],
   "answer": [
    1
   ],
   "explanation": "The course splits cluster operations into three jobs: provisioning, resource management and workload management. Workload management gets users' jobs onto GPUs: it allocates resources, queues and schedules jobs (Slurm, Kubernetes, NVIDIA Run:ai). Workload monitoring checks that jobs actually use what they were given, for example GPU utilisation from DCGM, and restarts failed jobs. Because GPUs are expensive, keeping them allocated well and busy is what makes the cluster pay off.",
   "whyWrong": {
    "0": "Communication between components is the job of the cluster's networks (compute fabric, in-band and out-of-band management networks), not of workload management.",
    "2": "Installing and maintaining hardware is provisioning and resource management, which the course treats as separate jobs.",
    "3": "Better scheduling can save energy as a side effect, but that isn't why these tasks are critical. Power and cooling efficiency belong to facility and resource management."
   },
   "lesson": "lessons/L13-1.html#workloads",
   "source": {
    "label": "NVIDIA Base Command Manager: workload management",
    "url": "https://docs.nvidia.com/base-command-manager/product-manuals/admin/workloadmanagement"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-007",
   "n": 7,
   "domain": "EAK",
   "objective": "EAK-8",
   "difficulty": "easy",
   "type": "compare",
   "tests": "GPUs provide the parallel processing that AI training needs",
   "concept": "official-gpu-benefit",
   "stem": "What are the benefits of using GPUs to run AI workloads?",
   "options": [
    "GPUs offer enhanced compatibility with legacy hardware systems, simplifying integration processes.",
    "GPUs provide the parallel processing power required to train AI models.",
    "GPUs are optimized for serial tasks required by AI models.",
    "GPUs have large main memory, so trying to access data results in fewer cache misses."
   ],
   "answer": [
    1
   ],
   "explanation": "Training a neural network is mostly matrix math that can be split into thousands of independent pieces. A GPU has thousands of simpler cores (plus Tensor Cores for matrix math) that work on those pieces at the same time, so it trains models far faster than a CPU, whose few powerful cores are built for serial work.",
   "whyWrong": {
    "0": "Legacy compatibility is not a GPU strength. GPUs need their own drivers and CUDA software, and often extra power and cooling.",
    "2": "Reversed: CPUs are optimised for serial tasks; GPUs for parallel ones. Watch for swapped CPU/GPU roles.",
    "3": "A GPU's memory is much smaller than a server's main memory. Its advantage is very high memory bandwidth and hiding memory delays by switching between many threads, not fewer cache misses."
   },
   "lesson": "lessons/L04-1.html#cpu-gpu",
   "source": {
    "label": "NVIDIA: AI computing (CUDA, AlexNet and the GPU)",
    "url": "https://www.nvidia.com/en-eu/about-nvidia/ai-computing/"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-008",
   "n": 8,
   "domain": "INF",
   "objective": "INF-1",
   "secondary": [
    "INF-3"
   ],
   "difficulty": "easy",
   "type": "tradeoff",
   "tests": "Configure GPU servers by balancing GPU choice and count against the workload's needs",
   "concept": "official-gpu-config-balance",
   "stem": "When deploying GPUs in a server system, what factors should you consider for efficient configuration?",
   "options": [
    "Choose the largest possible GPU models.",
    "Optimize power supply to maximize energy consumption.",
    "Balance GPU configurations based on workload requirements.",
    "Use only air cooling for GPUs."
   ],
   "answer": [
    2
   ],
   "explanation": "An efficient configuration starts from the workload: training or inference, model size and memory needs, precision, how much the GPUs must talk to each other (NVLink or PCIe), and the power and cooling the site can supply. Matching the GPU model and count to those needs avoids both bottlenecks and idle, expensive hardware.",
   "whyWrong": {
    "0": "Bigger is not automatically better. An oversized GPU can sit idle, costs more and may exceed the rack's power and cooling budget. Pick the GPU by the workload, not by the biggest number.",
    "1": "The aim is to deliver enough power efficiently. Maximising energy consumption only adds cost and heat.",
    "3": "\"Only\" is the giveaway. Air cooling tops out around 30 kW per rack; dense GPU racks need water-based or direct liquid cooling."
   },
   "lesson": "lessons/L07-2.html#matrix",
   "source": {
    "label": "NVIDIA Enterprise Reference Architectures",
    "url": "https://www.nvidia.com/en-us/technologies/enterprise-reference-architecture/"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-009",
   "n": 9,
   "domain": "EAK",
   "objective": "EAK-1",
   "secondary": [
    "EAK-7"
   ],
   "difficulty": "easy",
   "type": "compare",
   "tests": "NGC containers make AI development and deployment on GPUs faster and portable",
   "concept": "official-ngc-benefit",
   "stem": "Which is a benefit that organizations can achieve when using NGC containers?",
   "options": [
    "NGC containers help with faster and more portable development and deployment of AI applications on GPUs.",
    "NGC containers offer accelerated applications and tools to run health care workloads.",
    "NGC containers provide a job scheduler to manage the allocation of resources and launch jobs on a cluster.",
    "NGC containers are a cloud-native, multi-GPU enabled, open platform for virtual collaboration and real-time photorealistic simulation."
   ],
   "answer": [
    0
   ],
   "explanation": "NGC containers package a GPU-optimised framework or SDK with everything it needs, tested and tuned to work together, and updated monthly. The same container runs on bare metal, Kubernetes or virtual machines, on-prem, in the cloud or at the edge. Teams skip the setup work, and what works on one system works on the next.",
   "whyWrong": {
    "1": "This describes a domain platform such as NVIDIA Clara for healthcare. NGC hosts healthcare containers among many others, but healthcare is not the general benefit of NGC containers.",
    "2": "That is a workload manager such as Slurm. A container is what a scheduler runs, not the scheduler itself.",
    "3": "That is NVIDIA Omniverse, the platform for 3D collaboration and physically accurate real-time simulation. A distractor taken from another NVIDIA product."
   },
   "lesson": "lessons/L05-1.html#ngc",
   "source": {
    "label": "NVIDIA NGC: GPU-optimized containers",
    "url": "https://www.nvidia.com/en-in/gpu-cloud/"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-010",
   "n": 10,
   "domain": "INF",
   "objective": "INF-5",
   "secondary": [
    "INF-1"
   ],
   "difficulty": "medium",
   "type": "tradeoff",
   "tests": "Key storage considerations for AI: speed, caching and distributed storage",
   "concept": "official-storage-considerations",
   "stem": "What are the key considerations for storage infrastructure for AI workloads?",
   "options": [
    "The capacity of the storage devices.",
    "Throughput is the most important consideration.",
    "Brand familiarity to the storage solution vendor.",
    "Speed, caching, and distributed storage."
   ],
   "answer": [
    3
   ],
   "explanation": "Storage has to keep the GPUs fed. The course stresses three things. Speed: training re-reads the whole dataset every epoch, so read and re-read performance matters most. Caching: keep data close to the GPU in RAM or local NVMe after the first read. Distributed storage: shared parallel file systems and object storage that scale out and give every node the same data. Capacity and throughput count too, but each is only one part of the picture.",
   "whyWrong": {
    "0": "Capacity is necessary but not enough. A huge but slow system still leaves expensive GPUs waiting.",
    "1": "Throughput matters, but \"the most important\" ignores latency, re-read speed, caching and scale. Be wary of options that crown one factor.",
    "2": "Brand familiarity is a buying preference, not a technical consideration. NVIDIA points to validated, NVIDIA-Certified storage that meets the performance needs."
   },
   "lesson": "lessons/L09-1.html#requirements",
   "source": {
    "label": "DGX SuperPOD (H200) reference architecture: storage architecture",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture/scalable-infrastructure-h200/latest/storage-architecture.html"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-011",
   "n": 11,
   "domain": "INF",
   "objective": "INF-7",
   "secondary": [
    "INF-9"
   ],
   "difficulty": "medium",
   "type": "tradeoff",
   "tests": "AI on Ethernet needs careful attention to bandwidth, latency and congestion",
   "concept": "official-ethernet-ai-considerations",
   "stem": "Which of the following statements best addresses the considerations of running AI workloads on Ethernet networks?",
   "options": [
    "AI workloads on Ethernet networks are unaffected by network latency, as most of the processing happens on the local hardware and not over the network.",
    "AI workloads are incompatible with Ethernet networks due to their limited data processing capabilities.",
    "AI workloads on Ethernet networks require careful consideration of network bandwidth, latency, and congestion.",
    "Ethernet networks, which are built for general clouds or traditional data centers, provide reliable support for large workloads such as generative AI."
   ],
   "answer": [
    2
   ],
   "explanation": "Distributed training sends a few huge, synchronised bursts between GPUs (east-west traffic), and one slow path delays every GPU. Traditional Ethernet was built for many small, independent flows, so with AI traffic it can suffer congestion, dropped packets and long tail latency. Running AI on Ethernet works, but you have to plan bandwidth per GPU, latency and congestion control: RoCE configured for lossless or congestion-managed operation, or NVIDIA Spectrum-X, which adds adaptive routing and congestion control end to end.",
   "whyWrong": {
    "0": "GPUs in different servers exchange gradients at every training step, so network latency directly slows the job. The network is part of the computer.",
    "1": "Ethernet carries plenty of AI work today, using RDMA over Converged Ethernet (RoCE) and platforms such as Spectrum-X. Incompatible is wrong.",
    "3": "The trap: ordinary Ethernet built for general cloud or enterprise traffic is not tuned for the large synchronised flows of generative AI. That gap is why NVIDIA built Spectrum-X."
   },
   "lesson": "lessons/L08-1.html#fabric",
   "source": {
    "label": "NVIDIA Spectrum-X Ethernet for AI",
    "url": "https://www.nvidia.com/en-us/networking/spectrumx/"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-012",
   "n": 12,
   "domain": "INF",
   "objective": "INF-5",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Fast read I/O plus data caching gives the best overall storage performance for AI",
   "concept": "official-storage-best-performance",
   "stem": "Which storage solution offers the best overall performance for AI workloads?",
   "options": [
    "A storage solution that offers fast read IO along with data caching.",
    "A storage solution that offers the best read and re-read performance.",
    "A storage solution that manages data as objects.",
    "A storage solution that offers the highest bandwidth."
   ],
   "answer": [
    0
   ],
   "explanation": "This is the course's own summary of the storage lesson: choosing storage with fast read I/O plus data caching usually gives the best overall performance for most AI workloads. Training reads the dataset in random order every epoch. The first read comes from shared storage; caching it in the server's RAM or local NVMe makes every later epoch fast and takes load off the shared system. NVIDIA's DGX SuperPOD design uses local system RAM as the first, automatic cache for exactly this reason.",
   "whyWrong": {
    "1": "The closest distractor. Read and re-read speed is the key metric for deep learning training, but this option names only the metric, not the design. In practice fast re-reads come from caching, which is why the course's answer pairs fast reads with caching.",
    "2": "Object storage scales to huge capacity at low cost, so it suits data lakes and archives, but it is the far, slower tier, not the fastest way to feed GPUs.",
    "3": "Bandwidth alone ignores latency, small-file handling and caching. A high-bandwidth system with no cache can still leave GPUs waiting on random re-reads."
   },
   "lesson": "lessons/L09-1.html#access",
   "source": {
    "label": "DGX SuperPOD (B200) key components: local system RAM as cache",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture-scalable-infrastructure-b200/latest/dgx-superpod-components.html"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-013",
   "n": 13,
   "domain": "EAK",
   "objective": "EAK-5",
   "secondary": [
    "EAK-3"
   ],
   "difficulty": "easy",
   "type": "compare",
   "tests": "LLMs generate human-like text from input prompts",
   "concept": "official-llm-role",
   "stem": "How are Large Language Models (LLMs) utilized in generative artificial intelligence (GenAI)?",
   "options": [
    "LLMs are exclusively used for image recognition tasks.",
    "LLMs are used to generate human-like text based on input prompts.",
    "LLMs are employed for highly accurate and complex math calculations.",
    "LLMs are used to generate random sequences of words without any specific context."
   ],
   "answer": [
    1
   ],
   "explanation": "A large language model is trained on huge amounts of text and learns to predict the next token. Given a prompt, it uses that skill to write human-like text: answers, summaries, translations, code. NVIDIA calls LLMs one of the most popular examples of language-based generative models.",
   "whyWrong": {
    "0": "Image recognition is a computer-vision task. \"Exclusively\" is also a red flag: LLMs work mainly with language.",
    "2": "LLMs predict likely text; they don't calculate. They can make arithmetic mistakes, which is why precise math is handed to calculators or tools the model calls.",
    "3": "An LLM's output follows the prompt and context. Sampling adds some variety, but the text is not random."
   },
   "lesson": "lessons/L03-1.html#llm",
   "source": {
    "label": "NVIDIA Glossary: What is generative AI?",
    "url": "https://www.nvidia.com/en-us/glossary/generative-ai/"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-014",
   "n": 14,
   "domain": "INF",
   "objective": "INF-3",
   "difficulty": "easy",
   "type": "compare",
   "tests": "GPUs have high heat output relative to other computing components",
   "concept": "official-gpu-heat",
   "stem": "Which of the following statements best reflects the thermal characteristics of GPUs?",
   "options": [
    "GPUs generate minimal heat due to their efficient power utilization.",
    "GPUs are known for their high heat output relative to other computing components.",
    "GPUs efficiently convert power to heat, leading to reduced heat output.",
    "GPUs consume power primarily for computational tasks, minimizing heat generation."
   ],
   "answer": [
    1
   ],
   "explanation": "Almost every watt a chip draws turns into heat. Data center GPUs draw hundreds of watts each (the course cites 250 to 500 W; an H100 SXM is rated up to 700 W, and Blackwell GPUs draw more), against far less for most other components. That makes GPUs the hottest parts in the data center and puts GPU racks well beyond typical CPU racks, so cooling has to be planned around them.",
   "whyWrong": {
    "0": "GPUs are efficient per unit of work: they finish jobs with less total energy. Per chip, though, they draw a lot of power, and that power becomes heat.",
    "2": "Turning power into heat is the problem, not a saving. Doing it \"efficiently\" would mean more heat, not less, so the statement contradicts itself.",
    "3": "Power used for computation still ends up as heat. There is no way to compute without producing it."
   },
   "lesson": "lessons/L10-1.html#heat",
   "source": {
    "label": "DGX SuperPOD data center design: planning",
    "url": "https://docs.nvidia.com/dgx-superpod/design-guides/dgx-superpod-data-center-design-h100/latest/planning.html"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-015",
   "n": 15,
   "domain": "INF",
   "objective": "INF-9",
   "secondary": [
    "INF-2"
   ],
   "difficulty": "medium",
   "type": "trap",
   "tests": "NVSwitch connects NVLinks so every GPU can talk to every other at full speed (all-to-all)",
   "concept": "official-nvswitch-all-to-all",
   "stem": "Which feature best characterizes NVIDIA NVSwitch technology?",
   "options": [
    "It enhances the processing power of individual GPUs by optimizing memory management.",
    "It provides advanced security features for GPU-based applications, to protect sensitive data during communication.",
    "It provides GPU-to-GPU communication at incredibly high speeds, especially during \"all to all\" operations.",
    "It enables virtualization of GPU resources, allowing for seamless allocation among multiple virtual machines."
   ],
   "answer": [
    2
   ],
   "explanation": "NVLink links GPUs directly, but only the pairs that are wired together. NVSwitch is a switch chip that connects many NVLinks, so every GPU can talk to every other GPU at full NVLink speed at the same time. That matters most for all-to-all traffic, such as the token exchange in mixture-of-experts models and all-reduce in training. A DGX H100 uses NVSwitch to join its 8 GPUs; GB200 NVL72 racks join 72. NVIDIA's site now calls it NVLink Switch; the exam may use either name.",
   "whyWrong": {
    "0": "NVSwitch doesn't change what a single GPU can compute or how it manages memory. It connects GPUs to each other.",
    "1": "Protection of data in use comes from features such as NVIDIA Confidential Computing, not from NVSwitch.",
    "3": "Sharing a GPU among virtual machines is the job of NVIDIA vGPU software (and MIG for partitioning), not NVSwitch."
   },
   "lesson": "lessons/L07-3.html#nvswitch",
   "source": {
    "label": "NVIDIA NVLink and NVLink Switch",
    "url": "https://www.nvidia.com/en-us/data-center/nvlink/"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-016",
   "n": 16,
   "domain": "EAK",
   "objective": "EAK-4",
   "secondary": [
    "EAK-3"
   ],
   "difficulty": "easy",
   "type": "recall",
   "tests": "Spam filters were one of the first practical uses of AI (machine learning)",
   "concept": "official-first-ai-use",
   "stem": "What application exemplified one of the first uses of AI?",
   "options": [
    "Spam filters.",
    "Image classification.",
    "Object recognition.",
    "Virtual personal assistants."
   ],
   "answer": [
    0
   ],
   "explanation": "In the course's history of AI, early programs (1950s) played games such as checkers but had little practical use. Machine learning arrived in the 1980s, and spam filters became its classic example once email spam became a problem: a model learned from emails marked as spam which words signalled junk. The other three options only became practical with deep learning on GPUs, decades later.",
   "whyWrong": {
    "1": "Image classification became practical with deep learning, around 2012, when AlexNet trained on GPUs.",
    "2": "Object recognition also depends on the deep learning breakthroughs of the 2010s.",
    "3": "Virtual assistants came much later and rely on modern speech recognition and language models."
   },
   "lesson": "lessons/L02-1.html#evolution",
   "source": {
    "label": "NVIDIA Blog: the difference between AI, machine learning and deep learning",
    "url": "https://blogs.nvidia.com/blog/2016/07/29/whats-difference-artificial-intelligence-machine-learning-deep"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-017",
   "n": 17,
   "domain": "EAK",
   "objective": "EAK-4",
   "secondary": [
    "EAK-8"
   ],
   "difficulty": "easy",
   "type": "compare",
   "tests": "GPUs enabled the deep learning breakthrough by running neural-network training in parallel",
   "concept": "official-gpu-dl-breakthrough",
   "stem": "What factor contributed to GPUs becoming essential for the breakthroughs in Deep Learning (DL)?",
   "options": [
    "GPUs facilitate the parallel processing required for training deep neural networks more efficiently.",
    "GPUs offload the processing of training models with large amounts of data to CPUs to achieve a high degree of parallelism.",
    "GPUs are primarily used for rendering graphics in deep learning, enhancing the visualizations of the models.",
    "GPUs are mainly used for data storage of large data sets for deep learning."
   ],
   "answer": [
    0
   ],
   "explanation": "Deep neural networks learn by repeating huge numbers of matrix multiplications, and most of them can run at the same time. GPUs, made programmable for general computing by CUDA in 2006, do that in parallel across thousands of cores. In 2012 AlexNet, trained on GPUs, won the ImageNet competition by a wide margin, and GPUs plus big datasets plus better algorithms set off the deep learning boom.",
   "whyWrong": {
    "1": "Reversed: the work is offloaded from CPUs to GPUs, not the other way round. CPUs have far fewer cores, so offloading to them would reduce parallelism.",
    "2": "GPUs began as graphics chips, but in deep learning they do the computation, not draw pictures of the model.",
    "3": "Datasets live on storage systems. GPU memory holds only the data and model being worked on right now."
   },
   "lesson": "lessons/L04-1.html#rise",
   "source": {
    "label": "NVIDIA: AI computing (CUDA, AlexNet and the GPU)",
    "url": "https://www.nvidia.com/en-eu/about-nvidia/ai-computing/"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-018",
   "n": 18,
   "domain": "INF",
   "objective": "INF-5",
   "secondary": [
    "INF-2"
   ],
   "difficulty": "easy",
   "type": "compare",
   "tests": "Reference architectures give a proven foundational design that organizations customize",
   "concept": "official-reference-architecture-benefit",
   "stem": "What are some benefits of utilizing reference architectures in designing systems for dense computing environments?",
   "options": [
    "Reference architectures decrease cost but also decrease reliability.",
    "Reference architectures are primarily used to increase design complexity and customization.",
    "Reference architectures provide a foundational design that can be customized to meet organizational requirements.",
    "Reference architectures outline recommended designs based on average system performance."
   ],
   "answer": [
    2
   ],
   "explanation": "Dense AI clusters are hard to design: compute, several networks, storage, power, cooling and software all have to fit. A reference architecture such as DGX BasePOD, DGX SuperPOD or NVIDIA's Enterprise Reference Architectures is a tested blueprint for all of that. Starting from it cuts design time and risk, and you adapt it to your own size, workloads and policies.",
   "whyWrong": {
    "0": "Reference architectures improve reliability, because the design has already been tested. Any cost saving doesn't come at reliability's expense.",
    "1": "The opposite: they reduce complexity by giving you a proven starting point. Customisation happens on top of the blueprint.",
    "3": "They are built on validated designs and best practices for the target workloads, not on \"average system performance\"."
   },
   "lesson": "lessons/L11-1.html#why-ra",
   "source": {
    "label": "NVIDIA Enterprise Reference Architectures",
    "url": "https://www.nvidia.com/en-us/technologies/enterprise-reference-architecture/"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-019",
   "n": 19,
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "easy",
   "type": "trap",
   "tests": "Generative AI creates new content; traditional AI detects patterns and makes decisions",
   "concept": "official-genai-vs-traditional",
   "stem": "What is the difference between generative artificial intelligence (GenAI) and traditional AI?",
   "options": [
    "Generative AI focuses on detecting patterns and making decisions, while traditional AI produces new content based on training data.",
    "Generative AI creates new content based on learned patterns, while traditional AI focuses on detecting patterns and making decisions.",
    "GenAI can perform text classification, but traditional AI can't.",
    "For many use cases GenAI is less compute intensive compared to traditional AI."
   ],
   "answer": [
    1
   ],
   "explanation": "Traditional (predictive) AI analyses data to classify, predict or decide: is this transaction fraud, is this email spam. Generative AI learns the patterns in its training data and uses them to create new content: text, images, code, audio. They complement each other; many enterprise systems use both.",
   "whyWrong": {
    "0": "The two definitions are swapped, a classic exam trap. Check that each half of the sentence matches the right term.",
    "2": "Text classification (spam, sentiment) is a classic traditional-AI task. Both kinds can do it.",
    "3": "Generative models, especially large ones, usually need more compute to train and to serve, not less."
   },
   "lesson": "lessons/L03-1.html#what",
   "source": {
    "label": "NVIDIA Glossary: What is generative AI?",
    "url": "https://www.nvidia.com/en-us/glossary/generative-ai/"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-020",
   "n": 20,
   "domain": "OPS",
   "objective": "OPS-4",
   "difficulty": "medium",
   "type": "multi",
   "pick": 2,
   "tests": "vGPU gives multiple VMs direct access to one physical GPU, with bare-metal performance for virtualized compute",
   "concept": "official-vgpu-benefits",
   "stem": "NVIDIA virtual GPU (vGPU) software offers the following benefits. Select two.",
   "options": [
    "Enables multiple virtual machines to have direct access to a single physical GPU.",
    "Provides a set of pre-trained models customized for the cloud.",
    "Provides a set of libraries specialized in model training.",
    "Supports bare-metal performance for compute workloads that are running virtualized."
   ],
   "answer": [
    0,
    3
   ],
   "explanation": "NVIDIA's vGPU documentation says the software lets multiple virtual machines have simultaneous, direct access to a single physical GPU, using the same NVIDIA drivers as a non-virtualised system. The Virtual GPU Manager on the hypervisor shares the GPU among VMs. NVIDIA also advertises bare-metal performance: AI and other compute workloads in VMs run at, or very close to, the speed they would on the physical server.",
   "whyWrong": {
    "1": "Pretrained models come from the NGC catalog, NIM or NeMo. vGPU virtualises GPU hardware; it doesn't ship models.",
    "2": "Training libraries (CUDA-X, cuDNN, frameworks) run inside the VM. vGPU makes the GPU available to them; it doesn't provide them."
   },
   "lesson": "lessons/L05-1.html#vgpu-benefits",
   "source": {
    "label": "NVIDIA Virtual GPU Software User Guide: overview",
    "url": "https://docs.nvidia.com/vgpu/16.0/grid-vgpu-user-guide/"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-021",
   "n": 21,
   "domain": "INF",
   "objective": "INF-10",
   "difficulty": "easy",
   "type": "compare",
   "tests": "A DPU accelerates network traffic and offloads infrastructure tasks from the server CPU",
   "concept": "official-dpu-role",
   "stem": "Which of the following best defines the role of a data processing unit (DPU) in a modern computing environment?",
   "options": [
    "Accelerating machine learning algorithms for enhanced performance.",
    "Accelerating network traffic and offloading tasks from the server CPU.",
    "Managing GPU cooling and temperature regulation.",
    "Managing graphical processing tasks for improved display performance."
   ],
   "answer": [
    1
   ],
   "explanation": "A DPU such as NVIDIA BlueField combines a fast network interface, Arm CPU cores and hardware accelerators. Its job is to offload, accelerate and isolate infrastructure work (networking, storage and security) so the server's CPU cores are free for applications. A handy rule: the CPU is for general-purpose computing, the GPU for accelerated computing, the DPU for moving and processing data.",
   "whyWrong": {
    "0": "Accelerating machine learning is the GPU's role, not the DPU's.",
    "2": "Cooling and temperature control are handled by the facility, fans and system firmware, not a DPU.",
    "3": "Graphics and display work is what GPUs were originally built for."
   },
   "lesson": "lessons/L07-4.html#mission",
   "source": {
    "label": "NVIDIA BlueField DPU",
    "url": "https://www.nvidia.com/en-us/networking/products/data-processing-unit/"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-022",
   "n": 22,
   "domain": "INF",
   "objective": "INF-3",
   "secondary": [
    "INF-6"
   ],
   "difficulty": "medium",
   "type": "multi",
   "pick": 2,
   "tests": "Cold air is cheap but tops out near 30 kW/rack; water-cooled heat exchangers reject heat efficiently but cost more",
   "concept": "official-cooling-options",
   "stem": "Which of the following options accurately describes cooling methods for GPU chips? Select two.",
   "options": [
    "Water-cooled heat exchangers are inexpensive but become inefficient beyond 50 kW per rack.",
    "Water-cooled heat exchangers are known for efficient heat rejection and higher cost.",
    "Cooling via cold airflow is the accepted standard for high density cooling.",
    "Cold air is cost-effective but becomes inefficient beyond 30 kW per rack."
   ],
   "answer": [
    1,
    3
   ],
   "explanation": "The course compares two options. Cold air is inexpensive and the industry standard (with hot-aisle/cold-aisle containment), but it tops out around 30 kW per rack. Water-cooled heat exchangers, such as rear-door units, reject heat far more efficiently and are now the accepted standard for high-density racks, but they cost more. Added context: NVIDIA's newest rack-scale systems, such as GB200 and GB300 NVL72 at roughly 120 kW per rack, go further with direct-to-chip liquid cooling.",
   "whyWrong": {
    "0": "\"Inexpensive\" is wrong: higher cost is the main drawback of water-cooled heat exchangers. The 50 kW figure is borrowed from rear-door capacity to make the option sound plausible.",
    "2": "Cold air is the standard for ordinary densities. For high-density cooling the course says water-cooled heat exchangers are now the accepted standard."
   },
   "lesson": "lessons/L10-1.html#cooling-options",
   "source": {
    "label": "NVIDIA Blog: Blackwell platform water efficiency and liquid cooling",
    "url": "https://blogs.nvidia.com/blog/blackwell-platform-water-efficiency-liquid-cooling-data-centers/"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-023",
   "n": 23,
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "easy",
   "type": "compare",
   "tests": "Kubernetes' primary purpose is managing and automating containerized applications",
   "concept": "official-kubernetes-purpose",
   "stem": "What is the primary purpose of Kubernetes?",
   "options": [
    "Assigning AI workloads to available compute resources.",
    "Operationalizing ML training and inference.",
    "Managing the AI development workflow.",
    "Managing and automating containerized applications."
   ],
   "answer": [
    3
   ],
   "explanation": "Kubernetes is an open-source container orchestration platform: it deploys, scales, restarts and manages containerized applications across a cluster. It isn't AI-specific. In AI clusters, the NVIDIA GPU Operator equips Kubernetes nodes with the GPU software stack, and AI tools run on top of it, but its own purpose is container management.",
   "whyWrong": {
    "0": "Kubernetes does place pods on nodes with free resources, but that is one function, and it is not specific to AI. Assigning AI jobs to resources also describes Slurm and NVIDIA Run:ai.",
    "1": "Operationalising ML training and inference is MLOps. MLOps tools often run on Kubernetes, but that isn't Kubernetes' own purpose.",
    "2": "Managing the AI development workflow is the job of MLOps and development tools, not of Kubernetes itself."
   },
   "lesson": "lessons/L14-1.html#kubernetes",
   "source": {
    "label": "NVIDIA GPU Operator documentation",
    "url": "https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/index.html"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-024",
   "n": 24,
   "domain": "OPS",
   "objective": "OPS-2",
   "secondary": [
    "OPS-1"
   ],
   "difficulty": "medium",
   "type": "trap",
   "tests": "Slurm is the workload manager for scheduling and prioritizing jobs in an AI data center",
   "concept": "official-slurm-scheduling",
   "stem": "Which of the tools below would you use for workload management, scheduling and prioritizing jobs, in an AI Data Center?",
   "options": [
    "NVIDIA DCGM",
    "Ansible",
    "Kubernetes",
    "Slurm"
   ],
   "answer": [
    3
   ],
   "explanation": "Slurm is an open-source workload manager. It allocates nodes to users, keeps a queue of pending jobs and decides which runs next, with priorities, fair share, reservations and quality of service. It is built for queue-based batch scheduling of large parallel jobs, the typical AI training pattern. NVIDIA acquired SchedMD, Slurm's developer, in December 2025 and keeps Slurm open source.",
   "whyWrong": {
    "0": "DCGM (Data Center GPU Manager) monitors and diagnoses GPU health and telemetry. It reports on jobs but doesn't schedule them.",
    "1": "Ansible automates configuration and provisioning of servers. It doesn't queue or prioritise jobs.",
    "2": "The tempting one. Kubernetes can schedule GPU work, but it is a container orchestrator built for services. Queues of batch jobs with priorities and fair share are Slurm's specialty, so Slurm is the best answer."
   },
   "lesson": "lessons/L14-1.html#slurm",
   "source": {
    "label": "NVIDIA: Slurm workload manager",
    "url": "https://www.nvidia.com/en-sg/software/slurm/"
   },
   "verified": "2026-12-16"
  },
  {
   "id": "OF-025",
   "n": 25,
   "domain": "EAK",
   "objective": "EAK-8",
   "secondary": [
    "INF-1"
   ],
   "difficulty": "easy",
   "type": "compare",
   "tests": "Grace Hopper combines the Grace CPU and a Hopper (H100) GPU over high-bandwidth NVLink-C2C",
   "concept": "official-grace-hopper",
   "stem": "Which of the following statements accurately describes the NVIDIA Grace Hopper Superchip architecture?",
   "options": [
    "It combines the Grace CPU with a BlueField DPU for optimal performance in machine learning tasks.",
    "It combines the Grace CPU with the H100 GPU through the high-bandwidth NVLink interconnect.",
    "It prioritizes GPU performance over CPU capabilities for graphics-intensive applications.",
    "It focuses on optimizing power efficiency for gaming and multimedia entertainment applications."
   ],
   "answer": [
    1
   ],
   "explanation": "The GH200 Grace Hopper Superchip puts NVIDIA's Arm-based Grace CPU (72 cores) and a Hopper GPU, the H100 generation, on one module. They are joined by NVLink-C2C, a 900 GB/s coherent chip-to-chip version of NVLink, about 7 times faster than PCIe Gen5, so the GPU can use the CPU's large memory as one shared pool. Note: NVIDIA's product page now says \"Hopper GPU\", and later GH200 versions carry HBM3e memory; the exam may still say H100.",
   "whyWrong": {
    "0": "Grace pairs with a GPU here, not a DPU. BlueField DPUs offload networking, storage and security. (BlueField-4 does contain a Grace CPU, which makes this distractor tempting.)",
    "2": "Grace Hopper is built for giant AI and HPC workloads with a balanced CPU and GPU sharing memory, not for graphics-intensive applications.",
    "3": "It is a data center chip for AI and HPC, not a gaming or entertainment product."
   },
   "lesson": "lessons/L07-2.html#superchips",
   "source": {
    "label": "NVIDIA GH200 Grace Hopper Superchip",
    "url": "https://www.nvidia.com/en-us/data-center/grace-hopper-superchip/"
   },
   "verified": "2026-12-16"
  }
 ]
};
