/* NCA-AIIO Master Study Hub: question bank drill-infra. Original questions; facts checked on NVIDIA sites 2026-12-15. */
window.QUIZ_BANK = {
 "id": "drill-infra",
 "title": "Drill: AI Infrastructure",
 "prefix": "DI",
 "description": "80 questions, 8 on each AI Infrastructure objective, including cross-objective scenarios.",
 "built": "2026-12-15",
 "questions": [
  {
   "id": "DI-001",
   "domain": "INF",
   "objective": "INF-1",
   "secondary": [
    "EAK-2"
   ],
   "difficulty": "hard",
   "type": "trap",
   "tests": "NVFP4 (4-bit) training needs Blackwell Tensor Cores; Hopper supports FP8 but not FP4",
   "concept": "nvfp4-needs-blackwell",
   "stem": "A research team wants to pretrain its next LLM in the 4-bit NVFP4 format to save memory and raise throughput. Its cluster is built from DGX H100 systems. A colleague says: \"Hopper's Transformer Engine already does FP8, so NVFP4 will run there too.\" What should the team conclude?",
   "options": [
    "Hopper runs NVFP4 natively, so only the framework container needs an update",
    "It needs Blackwell-generation Tensor Cores; Hopper supports FP8 but not FP4",
    "NVFP4 is an inference-only format, so no GPU can use it for pretraining",
    "Any GPU with HBM3 memory supports NVFP4, because the format is a memory feature"
   ],
   "answer": [
    1
   ],
   "explanation": "Blackwell's fifth-generation Tensor Cores and second-generation Transformer Engine add FP4 (NVFP4). NVIDIA's Megatron Core low-precision guide lists FP8 recipes for Hopper, Ada and Blackwell, but FP4 only on Blackwell hardware. NVIDIA reports NVFP4 pretraining that matches FP8 accuracy, so the format is real for training, just not on Hopper.",
   "whyWrong": {
    "0": "Hopper's Transformer Engine adds FP8. FP4 Tensor Core math arrived with Blackwell's fifth-generation Tensor Cores, so a newer container cannot add it to Hopper.",
    "2": "NVIDIA has published NVFP4 pretraining recipes (Transformer Engine, Megatron Core) whose loss curves track FP8 baselines on Blackwell. It is not inference-only.",
    "3": "NVFP4 is a Tensor Core number format with block scaling. Support depends on the GPU architecture's math units, not on the type of memory."
   },
   "lesson": "lessons/L07-2.html#newer",
   "source": {
    "label": "NVIDIA Megatron Core: Low-Precision Training Guide",
    "url": "https://docs.nvidia.com/megatron-core/developer-guide/nightly/user-guide/features/low_precision_training.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-002",
   "domain": "INF",
   "objective": "INF-1",
   "secondary": [
    "INF-9"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Heavy intra-server GPU traffic favors SXM GPUs on an NVSwitch baseboard over PCIe cards linked only in bridged pairs",
   "concept": "sxm-vs-pcie-form-factor",
   "stem": "A company will fine-tune 30–70B-parameter models using tensor parallelism across all eight GPUs in each server. Two quotes arrive: 8-GPU HGX systems with SXM GPUs, or cheaper servers holding eight PCIe GPU cards joined in pairs by NVLink bridges. Which choice best fits this workload?",
   "options": [
    "The PCIe servers, since the NVLink bridges give each card full-speed links to all seven others",
    "Either one, since tensor-parallel traffic travels over the InfiniBand NICs, not inside the server",
    "The HGX SXM systems, since every GPU reaches every other one over a switched NVLink fabric",
    "The PCIe servers, since PCIe Gen5 moves GPU-to-GPU data faster than NVLink does"
   ],
   "answer": [
    2
   ],
   "explanation": "On HGX/DGX baseboards, SXM GPUs connect through NVSwitch so any GPU talks to any other at full NVLink speed (900 GB/s per H100). PCIe NVL cards link only in bridged pairs. NVIDIA's data center line card ranks HGX/DGX SXM as 'best' and PCIe as 'better', and its parallelism guidance keeps tensor parallelism inside a high-bandwidth NVLink domain.",
   "whyWrong": {
    "0": "NVLink bridges join only pairs of PCIe cards (600 GB/s per pair on H100 NVL). Traffic between different pairs falls back to PCIe.",
    "1": "Tensor parallelism is the most communication-heavy split and should stay inside the NVLink domain. The NICs carry traffic between servers.",
    "3": "An H100 SXM has 900 GB/s of NVLink bandwidth versus 128 GB/s for PCIe Gen5, so PCIe is the slower path."
   },
   "lesson": "lessons/L07-3.html#nvswitch",
   "source": {
    "label": "NVIDIA H100 GPU (SXM vs NVL specifications)",
    "url": "https://www.nvidia.com/en-us/data-center/h100/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-003",
   "domain": "INF",
   "objective": "INF-1",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Activation recomputation trades extra compute (about 30% for full-layer recompute) for much lower activation memory",
   "concept": "activation-recomputation",
   "stem": "An LLM training run with long sequences fails with out-of-memory errors because stored activations fill the GPUs' HBM. There is no budget for more GPUs this quarter, and the team can accept slower steps. Which change is most appropriate?",
   "options": [
    "Switch inter-node traffic from GPUDirect RDMA to TCP so less GPU memory is pinned",
    "Lower the GPU power limit so the memory controller uses less HBM",
    "Add local NVMe drives so the framework spills activations to disk automatically",
    "Turn on activation recomputation, trading extra compute for lower memory"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA's NeMo/Megatron documentation describes activation recomputation: checkpoint some activations and recompute the rest during backpropagation. Full transformer-layer recompute cuts activation memory sharply at roughly 30% extra compute per layer, which fits a team that can trade speed for memory. With more budget, context parallelism or more GPUs are alternatives.",
   "whyWrong": {
    "0": "The network transport is not what fills HBM. Dropping RDMA only slows communication and leaves activation memory unchanged.",
    "1": "Power limits change clocks and energy use. They do not change how much memory the job's activations need.",
    "2": "Frameworks do not transparently page activations to NVMe during training, and disk is far too slow for that. The standard fix is recomputation or more parallelism."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Megatron Bridge: Activation Recomputation",
    "url": "https://docs.nvidia.com/nemo/megatron-bridge/latest/training/activation-recomputation.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-004",
   "domain": "INF",
   "objective": "INF-1",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "H200 is the memory-upgraded Hopper GPU (141 GB HBM3e, 4.8 TB/s) that fits H100 platforms and software",
   "concept": "h200-memory-upgrade",
   "stem": "A team's fine-tuning jobs on HGX H100 systems are limited by GPU memory size and bandwidth, not by Tensor Core speed. They want the smallest possible change: same Hopper software and the same server designs, but more memory per GPU. Which GPU fits?",
   "options": [
    "NVIDIA H200, a Hopper GPU with 141 GB of HBM3e at 4.8 TB/s",
    "NVIDIA L40S, an Ada GPU that adds memory for graphics-heavy servers",
    "A BlueField-3 DPU in each server to extend the GPUs' memory",
    "Grace CPU-only servers, which hold more memory than any GPU"
   ],
   "answer": [
    0
   ],
   "explanation": "H200 is built on Hopper and carries 141 GB of HBM3e at 4.8 TB/s, about 1.76x the memory and 1.4x the bandwidth of H100. NVIDIA notes H200 plugs into the same boards and systems and uses the same software as H100, so it is the least disruptive upgrade for memory-bound work.",
   "whyWrong": {
    "1": "L40S has 48 GB of GDDR6, less than H100's 80 GB, and is a different architecture aimed at mixed AI and graphics work.",
    "2": "A DPU offloads networking, storage and security work. It does not add GPU memory.",
    "3": "Removing the GPUs would make training far slower. The bottleneck is GPU memory, so the fix is a GPU with more HBM."
   },
   "lesson": "lessons/L07-2.html#hopper",
   "source": {
    "label": "NVIDIA H200 GPU",
    "url": "https://www.nvidia.com/en-us/data-center/h200/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-005",
   "domain": "INF",
   "objective": "INF-1",
   "secondary": [
    "INF-4"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "tests": "DGX Station (GB300 desktop superchip, about 748 GB coherent memory) is the deskside system for models too large for DGX Spark",
   "concept": "dgx-station-gb300",
   "stem": "A research group must fine-tune and test models with several hundred billion parameters at a desk in an air-gapped lab that has no data center space. DGX Spark is too small for these models. Which NVIDIA system best fits?",
   "options": [
    "A GB200 NVL72 rack installed in the lab",
    "NVIDIA DGX Cloud capacity rented by the hour",
    "NVIDIA DGX Station (GB300 Desktop Superchip)",
    "An eight-GPU RTX PRO Server placed beside the desk"
   ],
   "answer": [
    2
   ],
   "explanation": "DGX Station is NVIDIA's deskside AI supercomputer. Its GB300 Grace Blackwell Ultra Desktop Superchip links a Grace CPU and Blackwell Ultra GPU over NVLink-C2C for up to 748 GB of coherent memory (NVIDIA's launch release said 784 GB; current product pages list 748 GB). NVIDIA positions it for models up to about 1 trillion parameters and notes air-gapped configurations for regulated settings.",
   "whyWrong": {
    "0": "An NVL72 rack draws about 120 kW and needs liquid cooling and data center power. A lab with no data center space cannot host it.",
    "1": "The lab is air-gapped and must keep work on site, which rules out a cloud service.",
    "3": "RTX PRO Servers are rack-mounted data center systems that need data center power, cooling and space, not a desk."
   },
   "lesson": "lessons/L07-3.html#family",
   "source": {
    "label": "NVIDIA DGX Station",
    "url": "https://www.nvidia.com/en-us/products/workstations/dgx-station/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-006",
   "domain": "INF",
   "objective": "INF-1",
   "difficulty": "hard",
   "type": "multi",
   "tests": "Blackwell adds a 2nd-gen Transformer Engine with FP4, a RAS engine and a decompression engine; CPUs and network switches remain separate chips",
   "concept": "blackwell-architecture-features",
   "stem": "Which of these are features NVIDIA built into the Blackwell GPU architecture? Select all that apply.",
   "options": [
    "A dedicated RAS engine for reliability, availability and serviceability",
    "A built-in InfiniBand switch, so GPUs join the scale-out fabric without NICs",
    "A second-generation Transformer Engine that adds 4-bit floating-point precision",
    "A decompression engine that speeds up data analytics and database queries",
    "An Arm CPU on the same die that replaces the server's host processor"
   ],
   "answer": [
    0,
    2,
    3
   ],
   "explanation": "NVIDIA lists Blackwell's key technologies: two reticle-limited dies joined at 10 TB/s (208 billion transistors), a second-generation Transformer Engine with FP4, fifth-generation NVLink, confidential computing, a RAS engine for predictive reliability, and a decompression engine for analytics. The CPU and the network switch are separate products.",
   "whyWrong": {
    "1": "Scale-out still runs through ConnectX SuperNICs (or BlueField) and Quantum or Spectrum switches. NVLink Switch chips handle scale-up only.",
    "4": "Blackwell GPUs pair with Grace CPUs in superchips such as GB200, but the Grace CPU is a separate chip linked by NVLink-C2C."
   },
   "lesson": "lessons/L07-2.html#newer",
   "source": {
    "label": "NVIDIA Blackwell Architecture",
    "url": "https://www.nvidia.com/en-us/data-center/technologies/blackwell-architecture/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-007",
   "domain": "INF",
   "objective": "INF-1",
   "difficulty": "hard",
   "type": "compare",
   "tests": "DGX B200 is an air-cooled 8-GPU x86 system; DGX GB200 NVL72 is a liquid-cooled rack with Grace CPUs and one 72-GPU NVLink domain",
   "concept": "dgx-b200-vs-gb200-nvl72",
   "stem": "A training buyer is comparing NVIDIA DGX B200 with DGX GB200 NVL72. Which statement compares them correctly?",
   "options": [
    "Both use 8-GPU NVLink domains; an NVL72 rack simply holds nine of them linked by InfiniBand",
    "DGX B200: air-cooled, 8 GPUs, x86 CPUs; NVL72: liquid-cooled, one 72-GPU domain",
    "DGX B200 runs on Grace CPUs, while GB200 NVL72 runs on Intel Xeon processors",
    "GB200 NVL72 is air-cooled, while DGX B200 needs direct liquid cooling"
   ],
   "answer": [
    1
   ],
   "explanation": "DGX B200: eight B200 GPUs on fifth-generation NVLink, two Intel Xeon CPUs, air-cooled, about 14.3 kW. DGX GB200 NVL72: 18 compute trays, each with 2 Grace CPUs and 4 Blackwell GPUs, joined by 9 NVLink switch trays into one 72-GPU domain, about 120 kW with hybrid liquid/air cooling.",
   "whyWrong": {
    "0": "The NVL72 rack forms a single 72-GPU NVLink domain through NVLink switch trays, not nine separate 8-GPU domains.",
    "2": "This is reversed: DGX B200 uses two Intel Xeon Platinum CPUs, and GB200 pairs Blackwell GPUs with Grace CPUs.",
    "3": "Also reversed: DGX B200 is air-cooled (about 14.3 kW), while the GB200 NVL72 rack (about 120 kW) uses liquid cooling for GPUs and CPUs."
   },
   "lesson": "lessons/L07-3.html#famTabs",
   "source": {
    "label": "NVIDIA DGX B200",
    "url": "https://www.nvidia.com/en-us/data-center/dgx-b200/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-008",
   "domain": "INF",
   "objective": "INF-1",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "Mixed FP64 simulation plus AI training calls for data center GPUs with strong FP64 (e.g., H200 FP64 Tensor Core)",
   "concept": "fp64-capable-gpu-choice",
   "stem": "A national lab will run double-precision (FP64) climate simulations and also train AI surrogate models on the same new cluster. Which hardware choice fits this mix?",
   "options": [
    "Any GPU, because FP64 work always runs on the CPUs while GPUs handle only AI",
    "GPUs chosen purely for NVFP4 throughput, since simulations can run in 4-bit with no loss",
    "Extra BlueField DPUs, since DPUs offload floating-point simulation from the GPUs",
    "Data center GPUs such as H200 or B200 that combine strong FP64 throughput with AI precisions"
   ],
   "answer": [
    3
   ],
   "explanation": "Scientific simulation relies on FP64. Hopper data center GPUs provide FP64 and FP64 Tensor Core throughput (H200: 34 TFLOPS FP64, 67 TFLOPS FP64 Tensor Core), and NVIDIA says Blackwell delivers about 30% more FP64/FP32 FMA performance than Hopper. These GPUs also run AI precisions (BF16, FP8 and more), so one cluster can serve both.",
   "whyWrong": {
    "0": "GPUs accelerate FP64 scientific codes. H200, for example, offers 67 TFLOPS of FP64 Tensor Core performance.",
    "1": "FP64 simulations need double precision for numerical accuracy. 4-bit formats are for AI math, not physics solvers.",
    "2": "DPUs offload networking, storage and security work. They do not run scientific floating-point simulations."
   },
   "lesson": "lessons/L07-2.html#matrix",
   "source": {
    "label": "NVIDIA H200 GPU specifications",
    "url": "https://www.nvidia.com/en-us/data-center/h200/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-009",
   "domain": "INF",
   "objective": "INF-2",
   "secondary": [
    "INF-9"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Keep tensor parallelism inside the NVLink domain; use pipeline (or data) parallelism across nodes",
   "concept": "tp-inside-nvlink-pp-across",
   "stem": "A model needs 16-way model parallelism just to fit in memory. The cluster has 8-GPU NVLink servers joined by InfiniBand. Which layout follows NVIDIA's guidance for best throughput?",
   "options": [
    "Tensor parallelism of 8 inside each server, pipeline parallelism of 2 across servers",
    "Tensor parallelism of 16 across both servers, so each layer is split as finely as possible",
    "Pipeline parallelism of 16 with one small stage per GPU and no tensor parallelism",
    "Data parallelism of 16, giving every GPU its own full copy of the model"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA's Megatron guidance: tensor parallelism is communication-heavy, so confine it to the high-bandwidth NVLink domain (typically 8 GPUs). Scale beyond the node with pipeline parallelism or data parallelism. 'TP across nodes is almost always a performance loss.'",
   "whyWrong": {
    "1": "Tensor parallelism exchanges data inside every layer. Stretching it across InfiniBand is, in NVIDIA's words, almost always a performance loss.",
    "2": "This can fit, but 16 stages create large pipeline bubbles. NVIDIA's guidance is to use the fast NVLink domain for tensor parallelism first.",
    "3": "Data parallelism keeps a whole model copy on each GPU, so it cannot fit a model that needs 16-way splitting."
   },
   "lesson": "lessons/L07-3.html#scale",
   "source": {
    "label": "NVIDIA Megatron Bridge: Parallelism Strategy Selection",
    "url": "https://docs.nvidia.com/nemo/megatron-bridge/latest/skills/nemo-mbridge-perf-parallelism-strategies/SKILL.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-010",
   "domain": "INF",
   "objective": "INF-2",
   "difficulty": "medium",
   "type": "trap",
   "tests": "Plain data parallelism replicates the whole model on each GPU; it splits the batch, not the model",
   "concept": "data-parallel-replicates-model",
   "stem": "A manager proposes: \"Our model needs 120 GB but each GPU has 80 GB, so we'll just use data parallelism across 16 GPUs to share the load.\" What is wrong with this plan?",
   "options": [
    "Data parallelism keeps a full model copy on every GPU, so it still won't fit",
    "Nothing; data parallelism splits the model's layers evenly across all 16 GPUs",
    "Data parallelism works only with exactly 8 GPUs, the size of one NVLink domain",
    "Data parallelism needs FP64 weights, so it doubles memory instead of sharing it"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA's Megatron Core guide lists data parallelism as splitting the batch dimension: each GPU holds the full model and processes different samples. For a model too big for one GPU, use tensor or pipeline parallelism, or a sharded form of data parallelism such as a distributed optimizer or FSDP.",
   "whyWrong": {
    "1": "Splitting layers across GPUs is pipeline (or tensor) parallelism. Data parallelism splits the training batch.",
    "2": "There is no such limit. Data parallelism commonly spans thousands of GPUs across many nodes.",
    "3": "Data parallelism has no FP64 requirement. Training typically uses BF16, FP8 or mixed precision."
   },
   "lesson": "lessons/L07-3.html#scale",
   "source": {
    "label": "NVIDIA Megatron Core: Parallelism Strategies Guide",
    "url": "https://docs.nvidia.com/megatron-core/developer-guide/latest/user-guide/parallelism-guide.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-011",
   "domain": "INF",
   "objective": "INF-2",
   "difficulty": "hard",
   "type": "compare",
   "tests": "Expert parallelism places different MoE experts on different GPUs; tensor parallelism splits each layer's matrices",
   "concept": "expert-vs-tensor-parallelism",
   "stem": "How does expert parallelism, used for Mixture-of-Experts (MoE) models, differ from tensor parallelism?",
   "options": [
    "Expert parallelism copies every expert to every GPU; tensor parallelism splits the training data",
    "Expert parallelism splits each input sequence across GPUs; tensor parallelism splits the batch",
    "Expert parallelism runs the experts one after another on one GPU; tensor parallelism needs no communication",
    "Expert parallelism spreads the experts across GPUs; tensor parallelism splits each layer's matrices"
   ],
   "answer": [
    3
   ],
   "explanation": "Megatron Core's strategy table: data parallelism splits the batch, tensor parallelism individual layers, pipeline parallelism model depth, context parallelism sequence length, and expert parallelism MoE experts. Expert parallelism sends tokens to whichever GPU holds the chosen expert, so NVIDIA advises keeping EP and TP traffic inside the NVLink domain.",
   "whyWrong": {
    "0": "Copying every expert everywhere is the opposite of expert parallelism, and splitting the data is data parallelism.",
    "1": "Splitting the sequence is context parallelism, and splitting the batch is data parallelism.",
    "2": "Expert parallelism spreads experts over several GPUs, and tensor parallelism is among the most communication-heavy strategies."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Megatron Core: Mixture of Experts",
    "url": "https://docs.nvidia.com/megatron-core/developer-guide/latest/user-guide/features/moe.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-012",
   "domain": "INF",
   "objective": "INF-2",
   "secondary": [
    "OPS-4"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "tests": "Many small isolated workloads scale down onto MIG instances rather than a full GPU per user",
   "concept": "mig-right-size-small-users",
   "stem": "Twenty data scientists each need a small, isolated slice of GPU for notebooks and light inference. Giving each person a whole GPU would leave most of them idle. How should the platform team size the infrastructure?",
   "options": [
    "Buy one 8-GPU server per data scientist so that nobody shares hardware",
    "Join all GPUs into one NVLink domain so every user can reach the whole pool",
    "Partition a few GPUs with MIG into hardware-isolated instances",
    "Connect each notebook to InfiniBand so the small jobs scale out across nodes"
   ],
   "answer": [
    2
   ],
   "explanation": "Scaling also means scaling down. MIG partitions a supported GPU (for example H100) into up to seven instances, each with its own memory, cache and compute, giving isolated, right-sized slices for small users instead of whole idle GPUs.",
   "whyWrong": {
    "0": "This massively overprovisions: 160 GPUs for light, mostly idle work.",
    "1": "An NVLink domain adds bandwidth between GPUs. It does not give each user an isolated, right-sized slice.",
    "3": "Light notebook work does not need multi-node scale-out. The problem is GPUs that are too large, not too few."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA H100 GPU (Multi-Instance GPU support)",
    "url": "https://www.nvidia.com/en-us/data-center/h100/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-013",
   "domain": "INF",
   "objective": "INF-2",
   "difficulty": "hard",
   "type": "scenario",
   "tests": "A DGX GB200 SuperPOD scalable unit is 8 NVL72 racks (576 GPUs) needing about 1.2 MW",
   "concept": "gb200-superpod-su",
   "stem": "An organization is planning a DGX SuperPOD built from DGX GB200 systems. For power and network planning it needs the repeatable building block. What makes up one scalable unit (SU)?",
   "options": [
    "Thirty-two air-cooled 8-GPU DGX B200 servers",
    "Eight NVL72 racks (576 GPUs), about 1.2 MW per SU",
    "One NVL72 rack, since every rack counts as its own SU",
    "Four GB200 compute trays, the smallest NVLink group"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's DGX SuperPOD reference architecture for GB200 builds each SU from eight DGX GB200 systems (eight NVL72 racks, 576 GPUs) with a thermal design power of about 1.2 MW per SU. Each SU's compute fabric is a non-blocking fat tree, and the design scales to 16 SUs.",
   "whyWrong": {
    "0": "That describes an SU in a DGX B200-based SuperPOD, not a GB200-based one.",
    "2": "In the GB200 reference architecture an SU groups eight NVL72 racks on a shared, rail-aligned compute fabric.",
    "3": "A compute tray holds 4 GPUs; the SU is a multi-rack building block, not a group of trays."
   },
   "lesson": "lessons/L11-1.html#superpod",
   "source": {
    "label": "NVIDIA DGX SuperPOD RA with DGX GB200: Network Fabrics",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture-scalable-infrastructure-gb200/latest/network-fabrics.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-014",
   "domain": "INF",
   "objective": "INF-2",
   "difficulty": "hard",
   "type": "multi",
   "tests": "Data parallelism splits the batch, pipeline parallelism splits model depth into stages, context parallelism splits the sequence",
   "concept": "parallelism-dimensions",
   "stem": "A training lead is mapping each parallelism strategy to what it divides among GPUs. Which statements are correct? Select all that apply.",
   "options": [
    "Context parallelism divides long input sequences among GPUs, which eases long-context training",
    "Expert parallelism divides each token's sequence positions among GPUs",
    "Tensor parallelism divides the dataset files into shards stored on each node",
    "Pipeline parallelism places consecutive groups of layers on different GPUs as stages",
    "Data parallelism gives each GPU different samples from the batch while every GPU holds the model"
   ],
   "answer": [
    0,
    3,
    4
   ],
   "explanation": "Megatron Core lists: data parallelism (batch), tensor parallelism (individual layers), pipeline parallelism (model depth), context parallelism (sequence length, for 8K+ tokens), expert parallelism (MoE experts). Real large-scale runs combine several of these.",
   "whyWrong": {
    "1": "Expert parallelism distributes Mixture-of-Experts experts. Splitting sequence positions is context parallelism.",
    "2": "Tensor parallelism splits the weight matrices inside each layer. How files are stored is a data-loading choice, not a parallelism strategy."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Megatron Core: Parallelism Strategies Guide",
    "url": "https://docs.nvidia.com/megatron-core/developer-guide/latest/user-guide/parallelism-guide.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-015",
   "domain": "INF",
   "objective": "INF-2",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "Scaling efficiency = actual speedup / ideal speedup (40 h to 24 h when doubling GPUs is about 83%)",
   "concept": "scaling-efficiency-calc",
   "stem": "A training job takes 40 hours on 64 GPUs. Moved to 128 GPUs, the same job takes 24 hours. What is the scaling efficiency, and what does it tell you?",
   "options": [
    "About 83%: perfect scaling would give 20 hours, so some time is lost to communication or other overhead",
    "About 60%, since 24 hours is 60% of 40 hours",
    "100%, since the job finished sooner on more GPUs",
    "About 167%, since 40 divided by 24 is 1.67"
   ],
   "answer": [
    0
   ],
   "explanation": "Doubling GPUs ideally halves time (2x). Actual speedup = 40/24 ≈ 1.67x, so efficiency ≈ 1.67/2 ≈ 83%. NVIDIA reports results this way, for example 89% scaling efficiency from hundreds to thousands of H100 GPUs in MLPerf Training, and DGX Cloud Benchmarking compares time-to-train and cost across GPU counts.",
   "whyWrong": {
    "1": "That compares the two run times, not the speedup to the ideal. Speedup is 40/24 = 1.67x against an ideal 2x.",
    "2": "Finishing sooner shows a speedup, not perfect scaling. Perfect scaling would have halved the time to 20 hours.",
    "3": "1.67 is the speedup. Efficiency divides that speedup by the ideal 2x, giving about 83%."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Technical Blog: Breaking MLPerf Training Records with NVIDIA H100 GPUs",
    "url": "https://developer.nvidia.com/blog/breaking-mlperf-training-records-with-nvidia-h100-gpus/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-016",
   "domain": "INF",
   "objective": "INF-2",
   "secondary": [
    "INF-5"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Shared storage bandwidth must grow with GPU count (about 12.5 Gb/s per GPU in the HGX Enterprise RA)",
   "concept": "storage-bandwidth-scales-with-gpus",
   "stem": "An HGX cluster is growing from 16 to 64 GPUs. Its shared storage was sized for the original cluster, and checkpoints already take several minutes. What is the best plan for storage as the cluster grows?",
   "options": [
    "Keep the current storage, since only the GPUs and compute fabric need to grow",
    "Send checkpoints over spare compute-fabric bandwidth instead of buying storage",
    "Scale storage bandwidth with the GPUs, at about 12.5 Gb/s per GPU",
    "Size storage by capacity alone, since bandwidth only matters for inference"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's HGX AI Factory Enterprise Reference Architecture allocates about 12.5 Gb/s of storage bandwidth per GPU, scaling linearly (16 GPUs ≈ 200 Gb/s), and points to NVIDIA-Certified Storage for validated systems at each size.",
   "whyWrong": {
    "0": "More GPUs read more training data and write larger, more frequent checkpoints. Undersized storage leaves the new GPUs waiting.",
    "1": "The compute fabric is not storage. Pushing bulky storage I/O onto it also competes with latency-sensitive collectives.",
    "3": "Training needs high-bandwidth sequential reads and fast checkpoint writes, so bandwidth matters as much as capacity."
   },
   "lesson": "lessons/L09-1.html#dgx-sizing",
   "source": {
    "label": "NVIDIA HGX AI Factory Enterprise RA: NVIDIA-Certified Storage",
    "url": "https://docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory-h100-h200-b200/latest/nvidia-certified-storage.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-017",
   "domain": "INF",
   "objective": "INF-3",
   "difficulty": "medium",
   "type": "trap",
   "tests": "Virtually all power drawn by IT equipment becomes heat, so cooling must remove about the full electrical load",
   "concept": "power-becomes-heat",
   "stem": "During planning someone argues: \"An AI rack drawing 40 kW turns most of that power into computation, so we only need to cool a small part of the 40 kW.\" How should you respond?",
   "options": [
    "That's right; GPUs turn most power into useful work, so cooling sized at about 10% is enough",
    "Cooling must be sized at double the IT power to cover the cooling system's own heat",
    "Only the GPUs make heat; CPUs, NICs and power supplies can be ignored",
    "Almost all of it becomes heat, so plan to remove about the full 40 kW"
   ],
   "answer": [
    3
   ],
   "explanation": "For IT equipment, power in is essentially heat out. NVIDIA's DGX B200 specifications list about 14.3 kW maximum power and 48,794 BTU/hr heat output, which are the same amount of energy in different units. Cooling is sized to the full IT load.",
   "whyWrong": {
    "0": "Computation does not store energy. Almost all power drawn by chips, memory, NICs and power supplies leaves as heat.",
    "1": "The cooling plant's own energy shows up in facility overhead (PUE). The IT heat load to remove is about equal to IT power, not double.",
    "2": "Every powered component produces heat. The DGX heat output figure covers the whole system."
   },
   "lesson": "lessons/L10-1.html#heat",
   "source": {
    "label": "NVIDIA DGX B200 User Guide (environmental specifications)",
    "url": "https://docs.nvidia.com/dgx/dgxb200-user-guide/dgxb200-user-guide.pdf"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-018",
   "domain": "INF",
   "objective": "INF-3",
   "difficulty": "hard",
   "type": "trap",
   "tests": "Heat in BTU/hr converts at about 3,412 BTU/hr per kW (48,794 BTU/hr is about 14.3 kW)",
   "concept": "btu-per-hour-conversion",
   "stem": "A facilities engineer reads \"Heat output: 48,794 BTU/hr\" on a DGX B200 spec sheet and tells the cooling team to find a 48.8 kW cooling unit for each system. What is the mistake?",
   "options": [
    "There is none; BTU/hr is simply watts under another name",
    "It confuses units: 48,794 BTU/hr is about 14.3 kW",
    "BTU/hr measures airflow, so it should be compared with the system's CFM rating",
    "The value is per GPU, so the system needs eight times 48.8 kW"
   ],
   "answer": [
    1
   ],
   "explanation": "1 kW ≈ 3,412 BTU/hr, so 14.3 kW × 3,412 ≈ 48,800 BTU/hr. The DGX B200 spec gives about 14.3 kW maximum power and 48,794 BTU/hr heat output: the same heat load in two units. Reading BTU/hr as kW would oversize cooling more than threefold.",
   "whyWrong": {
    "0": "They are different units. One kilowatt equals about 3,412 BTU/hr.",
    "2": "BTU/hr is a rate of heat flow. Airflow is measured in CFM (cubic feet per minute).",
    "3": "The heat output figure is for the whole DGX B200 system, not for each GPU."
   },
   "lesson": "lessons/L10-1.html#dgx",
   "source": {
    "label": "NVIDIA DGX B200 User Guide (environmental specifications)",
    "url": "https://docs.nvidia.com/dgx/dgxb200-user-guide/dgxb200-user-guide.pdf"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-019",
   "domain": "INF",
   "objective": "INF-3",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Max-Q workload power profiles cut GPU power (up to ~15%) for small slowdowns, raising total throughput in power-capped sites",
   "concept": "max-q-power-profiles",
   "stem": "A power-capped AI data center cannot get more utility capacity this year but wants more total training throughput from its Blackwell GPUs. Which NVIDIA approach fits?",
   "options": [
    "Run every GPU at Max-P (maximum performance) so each job finishes sooner",
    "Remove GPU power caps so each GPU can draw whatever it needs",
    "Use Max-Q power profiles to fit more GPUs in the same power budget",
    "Move training to FP64 so each operation draws less power"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's Blackwell power profiles include Max-Q settings that saved up to 15% energy with at most about a 3% performance loss in NVIDIA's tests, allowing up to about 13% more throughput in power-constrained facilities. Mission Control's Workload Power Profile Solution applies Max-Q or Max-P per workload.",
   "whyWrong": {
    "0": "Max-P draws more power per GPU. Under a fixed site budget that means fewer GPUs can run at once.",
    "1": "Removing caps risks exceeding circuit and facility limits. It does not create extra capacity.",
    "3": "FP64 is slower for AI training and does not lower power. Lower-precision formats are what raise AI work per watt."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Technical Blog: Optimize Data Center Efficiency for AI and HPC Workloads with Power Profiles",
    "url": "https://developer.nvidia.com/blog/optimize-data-center-efficiency-for-ai-and-hpc-workloads-with-power-profiles/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-020",
   "domain": "INF",
   "objective": "INF-3",
   "secondary": [
    "INF-6"
   ],
   "difficulty": "medium",
   "type": "tradeoff",
   "tests": "When rack power or cooling is limited, spread air-cooled systems across more racks instead of exceeding the rack budget",
   "concept": "spread-load-lower-density",
   "stem": "An air-cooled hall can deliver and cool only about 15 kW per rack. The company is buying four DGX B200 systems (about 14.3 kW each) and cannot add liquid cooling soon. What is the most practical placement?",
   "options": [
    "All four systems in one rack, with extra fans added to the room",
    "Two systems per rack, since 28.6 kW is close enough to 15 kW for air cooling",
    "Two systems per rack with the blanking panels removed to improve airflow",
    "One DGX B200 per rack across four racks, keeping each rack inside its 15 kW limit"
   ],
   "answer": [
    3
   ],
   "explanation": "A DGX B200 draws about 14.3 kW maximum. NVIDIA's best-practice patterns are two systems per rack (28.6 kW) or four (57.2 kW) only at sites built for extreme density. When a rack's power and cooling budget is lower, spread the systems so each rack stays within limits.",
   "whyWrong": {
    "0": "Four systems need about 57 kW. NVIDIA reserves the four-per-rack pattern for sites designed for extreme density.",
    "1": "28.6 kW is almost double the rack's power and cooling limit, so it would trip circuits or overheat.",
    "2": "Removing blanking panels lets hot exhaust recirculate into the cold aisle, which worsens cooling."
   },
   "lesson": "lessons/L10-1.html#cooling-options",
   "source": {
    "label": "NVIDIA Data Center Best Practices with DGX B200",
    "url": "https://docs.nvidia.com/dgx-pdf/nvidia-dgx-superpod-data-center-best-practices-with-dgx-b200.pdf"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-021",
   "domain": "INF",
   "objective": "INF-3",
   "secondary": [
    "INF-6"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "GB300 NVL72 power smoothing (power caps, rack energy storage, power burner) flattens synchronized training power swings",
   "concept": "gb300-power-smoothing",
   "stem": "A utility warns that a new GB300 NVL72 training cluster causes sharp, synchronized swings in power demand each time thousands of GPUs start or finish a step together. Which NVIDIA platform capability addresses this?",
   "options": [
    "Rear-door heat exchangers that absorb the heat spikes before they reach the grid",
    "Power smoothing: power caps, ramp control and rack energy storage",
    "Adaptive routing in the network so traffic spreads evenly across links",
    "MIG partitioning so each job uses fewer GPUs at once"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA added power smoothing to GB300 NVL72: programmable power caps, electrolytic-capacitor energy storage in the power shelves, and a hardware power burner with software ramp control. NVIDIA measured up to 30% lower peak grid demand when training Megatron LLMs, and later platforms expand rack-level energy storage.",
   "whyWrong": {
    "0": "Heat exchangers remove heat. They do not change the electrical demand the cluster places on the utility.",
    "2": "Adaptive routing balances network traffic. It does nothing about the facility's electrical load.",
    "3": "MIG splits single GPUs for small jobs. It does not smooth the synchronized power swings of a large training job."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Technical Blog: How New GB300 NVL72 Features Provide Steady Power for AI",
    "url": "https://developer.nvidia.com/blog/how-new-gb300-nvl72-features-provide-steady-power-for-ai/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-022",
   "domain": "INF",
   "objective": "INF-3",
   "secondary": [
    "INF-6"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "tests": "Feed DGX racks from two discrete sources (PDU on UPS A, PDU on UPS B); no interleaving and no in-rack static transfer switch",
   "concept": "dual-source-rack-power",
   "stem": "A DGX B200 rack is being wired, and losing one upstream UPS or power path must not shut the systems down. Following NVIDIA's data center guidance, how should the rack PDUs be fed?",
   "options": [
    "From two separate sources, with PDU 1 on UPS A and PDU 2 on UPS B",
    "From both sources through an in-rack static transfer switch",
    "By interleaving both sources inside each PDU so every outlet has two feeds",
    "From one large UPS, since a single high-capacity feed is simpler"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA's DGX B200 data center best practices use two discrete sources (PDU 1 on UPS A, PDU 2 on UPS B), each circuit sized per the guide, and advise against interleaving sources or using static transfer switches.",
   "whyWrong": {
    "1": "NVIDIA's guidance says static transfer switches are not recommended and in-rack STS is not supported for these racks.",
    "2": "NVIDIA states that interleaving power from both sources into one system is not recommended.",
    "3": "A single source is a single point of failure: losing it takes down the whole rack."
   },
   "lesson": "lessons/L10-1.html#power",
   "source": {
    "label": "NVIDIA Data Center Best Practices with DGX B200",
    "url": "https://docs.nvidia.com/dgx-pdf/nvidia-dgx-superpod-data-center-best-practices-with-dgx-b200.pdf"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-023",
   "domain": "INF",
   "objective": "INF-3",
   "difficulty": "hard",
   "type": "compare",
   "tests": "800 VDC distribution cuts conversion stages and copper to feed racks toward 1 MW; voltage is stepped down inside the rack",
   "concept": "800vdc-power-architecture",
   "stem": "How does NVIDIA's 800 VDC power architecture for next-generation AI factories compare with conventional AC distribution to the rack?",
   "options": [
    "800 V DC distribution, with fewer conversion stages and less copper",
    "It lowers rack voltage to 48 V AC so cabling is safer for dense racks",
    "It removes all conversion inside the rack because the GPUs run directly on 800 V",
    "It is a liquid-cooling standard that drives coolant pumps at 800 V"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA is leading a move to 800 VDC to support racks approaching 1 MW (starting in 2027): 13.8 kV AC is converted to 800 VDC at the perimeter, removing AC/DC stages. NVIDIA cites 800 VDC busways carrying 85% more power through the same conductor size with 45% less copper than 415 VAC.",
   "whyWrong": {
    "1": "The direction is the opposite: distribution moves to a higher DC voltage, then steps down inside the rack.",
    "2": "Inside the rack, 800 V is converted to 54 V/12 V and then to core voltage before reaching the GPUs.",
    "3": "800 VDC is a power distribution architecture, not a cooling standard."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Technical Blog: NVIDIA 800 VDC Architecture Will Power the Next Generation of AI Factories",
    "url": "https://developer.nvidia.com/blog/nvidia-800-v-hvdc-architecture-will-power-the-next-generation-of-ai-factories/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-024",
   "domain": "INF",
   "objective": "INF-3",
   "difficulty": "hard",
   "type": "multi",
   "tests": "PUE measures facility overhead only; judging AI output efficiency needs tokens (or performance) per watt",
   "concept": "pue-vs-tokens-per-watt",
   "stem": "An operator reports a PUE of 1.15 and claims its AI factory is therefore highly efficient at producing AI output. Which statements about this claim are accurate? Select all that apply.",
   "options": [
    "A measure such as tokens per watt is needed to judge how much AI output the energy buys",
    "Moving work to more efficient accelerated systems can raise AI output per watt even if PUE stays the same",
    "A PUE of 1.15 means 85% of the IT equipment's power becomes useful computation",
    "A lower PUE always means more tokens per megawatt, so PUE alone settles the claim",
    "PUE compares total facility energy with IT energy, so it says nothing about how much AI work the IT equipment produces"
   ],
   "answer": [
    0,
    1,
    4
   ],
   "explanation": "PUE = total facility energy ÷ IT energy, a measure of facility overhead. NVIDIA frames AI factory efficiency as output per unit of power (tokens per watt or per megawatt), which depends on the IT equipment and software, not only the facility.",
   "whyWrong": {
    "2": "PUE 1.15 means the facility uses 15% extra energy on top of the IT load for cooling and power distribution. It says nothing about computation.",
    "3": "'Always' fails: two sites with equal PUE can produce very different output if their IT equipment differs in efficiency."
   },
   "lesson": "lessons/L10-1.html#accel",
   "source": {
    "label": "NVIDIA Blog: From Megawatts to Tokens",
    "url": "https://blogs.nvidia.com/blog/from-megawatts-to-tokens-how-nvidia-maximizes-ai-factory-production/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-025",
   "domain": "INF",
   "objective": "INF-4",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "Core-and-flex: steady baseline on owned (or reserved) GPUs plus elastic cloud GPUs for bursts",
   "concept": "core-and-flex-capacity",
   "stem": "A retailer's AI assistant has steady traffic most of the year, but demand triples for about three weeks during holiday sales. Its GPUs on premises are busy most of the time. Which capacity model fits best?",
   "options": [
    "Buy three times the on-prem capacity so the peak never leaves the data center",
    "Move everything to the cloud, since the peak proves on-prem cannot scale",
    "Owned GPUs for the steady base, cloud GPUs for the holiday peak",
    "Turn customers away during the peak so the on-prem cluster is never short"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA describes a core-and-flex capacity model: a baseline of on-prem or reserved GPUs for steady-state traffic, combined with elastic public-cloud GPUs for bursts. This balances capital efficiency with agility.",
   "whyWrong": {
    "0": "Two-thirds of that hardware would sit idle for most of the year, which wastes capital.",
    "1": "The steady base load keeps owned GPUs busy, which is where ownership tends to cost least. Only the short peak needs elasticity.",
    "3": "Dropping peak demand costs revenue when elastic cloud capacity could absorb it."
   },
   "lesson": "lessons/L12-4.html#hybrid",
   "source": {
    "label": "NVIDIA Technical Blog: How to Size GPUs for AI Inference and TCO Without Overspending",
    "url": "https://developer.nvidia.com/blog/how-to-size-gpus-for-ai-inference-and-tco-without-overspending/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-026",
   "domain": "INF",
   "objective": "INF-4",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "At low or uncertain utilization, pay-as-you-go cloud usually beats owning, because owned hardware costs the same busy or idle",
   "concept": "utilization-drives-cloud-vs-own",
   "stem": "A startup is deciding between buying an 8-GPU server and renting equivalent cloud GPUs. Its jobs are irregular: GPUs would be busy about 15% of the time over the next year, and its needs may change quickly. Which option is likely more cost-effective?",
   "options": [
    "Buying, since owned hardware is always cheaper than cloud over any period",
    "Renting in the cloud, since idle owned hardware still costs money",
    "Buying, since cloud GPUs cannot run training jobs",
    "Neither; cost depends only on the GPU model, not on how often it is used"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's guidance for IT leaders notes that the cloud's pay-as-you-go model removes upfront investment and avoids the financial risk of underutilized infrastructure. Owning pays off when GPUs stay busy, for example steady, established workloads at scale.",
   "whyWrong": {
    "0": "'Always' is the trap. At low utilization, most of the purchase pays for idle time.",
    "2": "Cloud GPUs run training and inference. NVIDIA's software stack runs on all major clouds.",
    "3": "Utilization is the main driver: the same GPU costs more per useful hour when it sits idle."
   },
   "lesson": "lessons/L12-4.html#choose",
   "source": {
    "label": "NVIDIA: Evolving Your Infrastructure for AI (Top Considerations for IT Leaders)",
    "url": "https://images.nvidia.com/aem-dam/Solutions/documents/bus-leader-industry-brief-evolving-for-ai-3150350.pdf"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-027",
   "domain": "INF",
   "objective": "INF-4",
   "difficulty": "hard",
   "type": "trap",
   "tests": "Data residency can be met on premises or in an in-country (sovereign) cloud; cloud is not automatically excluded",
   "concept": "sovereignty-in-country-cloud",
   "stem": "A government health agency must keep patient data, and the AI models trained on it, inside national borders. A team member says: \"That rules out cloud entirely; only a data center we own can comply.\" Is this right?",
   "options": [
    "Yes; every cloud service stores data abroad by design",
    "Yes; residency rules cover data but never trained models, so only data matters",
    "No; residency is satisfied as long as the data is encrypted, wherever it is stored",
    "No: an in-country sovereign cloud or local region can also comply"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA's sovereign AI guidance states that infrastructure, whether on premises or cloud-based, must be located within national borders. Telcos and NVIDIA Cloud Partners run sovereign AI factories, for example TELUS in Canada offering full data residency within Canadian borders.",
   "whyWrong": {
    "0": "Many providers operate in-country regions and sovereign AI clouds built to keep data and models inside national borders.",
    "1": "Sovereign AI efforts cover models as well as data. In any case, cloud is not ruled out.",
    "2": "Residency is about where data is located. Encryption protects data but does not change its location."
   },
   "lesson": "lessons/L12-4.html#everywhere",
   "source": {
    "label": "NVIDIA: A Technical Guide to Building Sovereign AI Models",
    "url": "https://www.nvidia.com/en-us/lp/industries/global-public-sector/sovereign-ai-technical-overview/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-028",
   "domain": "INF",
   "objective": "INF-4",
   "difficulty": "hard",
   "type": "trap",
   "tests": "DGX Cloud Lepton is a compute marketplace and platform spanning many GPU cloud providers, not a single NVIDIA data center",
   "concept": "dgx-cloud-lepton",
   "stem": "A developer hears that NVIDIA DGX Cloud Lepton is \"NVIDIA's own GPU data center that replaces the public clouds.\" Which description is accurate?",
   "options": [
    "A single NVIDIA-owned data center that rents GPUs by the hour",
    "An on-prem cluster manager that replaces Base Command Manager",
    "A compute marketplace spanning GPUs from many cloud providers",
    "A cloud marketplace listing for NVIDIA AI Enterprise licenses only"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA announced DGX Cloud Lepton at Computex 2025: an AI platform with a compute marketplace connecting developers to tens of thousands of GPUs from NVIDIA Cloud Partners and, later, AWS and Microsoft Azure, with one experience for development, training and inference.",
   "whyWrong": {
    "0": "Lepton brings together GPU capacity from a global network of providers (NVIDIA Cloud Partners, AWS, Azure and others) rather than one NVIDIA site.",
    "1": "Lepton is a cloud platform and marketplace. Base Command Manager provisions and manages on-prem clusters.",
    "3": "AI Enterprise is sold in CSP marketplaces, but Lepton is about finding and using GPU compute across providers."
   },
   "lesson": "lessons/L12-6.html#today",
   "source": {
    "label": "NVIDIA DGX Cloud Lepton",
    "url": "https://www.nvidia.com/en-us/data-center/dgx-cloud-lepton/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-029",
   "domain": "INF",
   "objective": "INF-4",
   "secondary": [
    "EAK-1"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "tests": "NVIDIA AI Enterprise can be bought through CSP marketplaces, including private offers that count toward committed spend",
   "concept": "aie-cloud-marketplace",
   "stem": "An enterprise has a committed-spend agreement with its cloud provider. It wants supported NVIDIA AI software on its cloud GPU instances, billed through that provider. What is the most direct path?",
   "options": [
    "Buy NVIDIA AI Enterprise through the cloud provider's marketplace",
    "Pull free NGC containers, which include NVIDIA enterprise support automatically",
    "Ship on-prem DGX systems to the provider to get NVIDIA software in the cloud",
    "Use the DGX-Ready Colocation program, which is how NVIDIA licenses cloud software"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA AI Enterprise is available on demand in the AWS, Google Cloud, Microsoft Azure and Oracle Cloud marketplaces. NVIDIA notes that marketplace private offers can count toward a customer's committed cloud spend.",
   "whyWrong": {
    "1": "Free NGC software does not include enterprise support. Support comes with an NVIDIA AI Enterprise license or subscription.",
    "2": "Cloud instances already have NVIDIA GPUs. The software license is bought, not shipped hardware.",
    "3": "DGX-Ready Colocation hosts customer-owned DGX systems in partner facilities. It is not a software licensing channel."
   },
   "lesson": "lessons/L12-5.html#marketplace",
   "source": {
    "label": "NVIDIA AI Enterprise Licensing Guide",
    "url": "https://docs.nvidia.com/ai-enterprise/planning-resource/licensing-guide/latest/licensing.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-030",
   "domain": "INF",
   "objective": "INF-4",
   "secondary": [
    "INF-7"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Renting GPUs for multi-node training requires checking for a cluster offering with RDMA (InfiniBand/RoCE) between nodes",
   "concept": "cloud-cluster-rdma-check",
   "stem": "A team will rent 256 cloud GPUs for a single multi-node training run lasting weeks. Several offers quote the same GPU model at similar prices. Which check matters most before signing?",
   "options": [
    "Only the GPU model, since networking between cloud instances is the same everywhere",
    "Which offer has the most local disk per instance",
    "That every GPU gets its own public IP address",
    "That the nodes are linked by an RDMA cluster network (InfiniBand or RoCE)"
   ],
   "answer": [
    3
   ],
   "explanation": "Multi-node training exchanges gradients every step, so it needs an RDMA fabric between nodes. NVIDIA cites cloud superclusters built with ConnectX-7 NICs for RoCEv2 or Quantum-2 InfiniBand for exactly this reason. GPU model alone does not guarantee cluster performance.",
   "whyWrong": {
    "0": "Cloud offers differ widely: general-purpose instance networking can bottleneck the gradient exchange of synchronous training.",
    "1": "Local disk can help caching, but cross-node bandwidth and latency decide multi-node training speed.",
    "2": "Public addressing is unrelated to collective performance and adds exposure. GPUs talk over the private cluster fabric."
   },
   "lesson": "lessons/L12-2.html#onprem-cloud",
   "source": {
    "label": "NVIDIA Blog: NVIDIA and Oracle to Accelerate AI and Data Processing",
    "url": "https://blogs.nvidia.com/blog/oracle-ai-data-processing/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-031",
   "domain": "INF",
   "objective": "INF-4",
   "difficulty": "medium",
   "type": "compare",
   "tests": "Shared responsibility in an AI cloud: operator secures facility, hosts, virtualization, orchestration and tenant isolation; tenants and users secure their access, apps and data",
   "concept": "ai-cloud-shared-responsibility",
   "stem": "In an NVIDIA Cloud Partner's GPU cloud, how is responsibility for security usually divided?",
   "options": [
    "The operator handles everything, including tenants' application code and user passwords",
    "Operator: infrastructure and tenant isolation; tenants: their own apps, users and data",
    "The tenant secures the physical data center, because it rents the hardware",
    "No one owns tenant isolation; each tenant must bring its own network hardware"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's reference guide for AI cloud operators describes a shared responsibility model: the operator controls everything from the host OS and virtualization layer through orchestration and physical security, and must enforce tenant isolation. Tenant administrators control who uses their services, and end users secure their applications, authentication and data.",
   "whyWrong": {
    "0": "End users remain responsible for their applications, authentication and the data those applications use.",
    "2": "Physical security of the facility belongs to the operator, not the tenant.",
    "3": "The operator is ultimately responsible for strict tenant isolation and preventing cross-tenant data leakage."
   },
   "lesson": "lessons/L12-5.html#models",
   "source": {
    "label": "NVIDIA Cloud Partner Software Reference Guide: Shared Responsibility Model",
    "url": "https://docs.nvidia.com/ncx/ncp-software-reference-guide/latest/shared-responsibility.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-032",
   "domain": "INF",
   "objective": "INF-4",
   "difficulty": "hard",
   "type": "multi",
   "tests": "On-prem challenges: power and cooling upgrades, specialist staff, and lead time before first use",
   "concept": "onprem-gpu-challenges",
   "stem": "A company with only standard enterprise racks wants to host its first large GPU cluster on premises. Which challenges should it plan for? Select all that apply.",
   "options": [
    "Hiring or training staff to run GPU clusters, high-speed networking and storage",
    "Waiting through hardware delivery and facility work before the first job can run",
    "Upgrading power delivery and cooling, since AI racks need far more than typical enterprise racks",
    "Being unable to keep sensitive data behind its own firewall",
    "Paying per-hour rental fees while the cluster sits idle"
   ],
   "answer": [
    0,
    1,
    2
   ],
   "explanation": "NVIDIA notes the cloud offers quick access with no upfront investment, while on-prem keeps data behind the firewall and lowers long-term cost for established workloads. On-prem also means meeting dense power and cooling needs (a DGX B200 alone draws about 14.3 kW), finding skilled staff, and waiting for delivery and installation.",
   "whyWrong": {
    "3": "Keeping data in-house is a strength of on-premises deployment, not a challenge.",
    "4": "Per-hour rental is a cloud pricing model. Owned hardware is a capital purchase."
   },
   "lesson": "lessons/L12-2.html#challenges",
   "source": {
    "label": "NVIDIA: Evolving Your Infrastructure for AI (Top Considerations for IT Leaders)",
    "url": "https://images.nvidia.com/aem-dam/Solutions/documents/bus-leader-industry-brief-evolving-for-ai-3150350.pdf"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-033",
   "domain": "INF",
   "objective": "INF-5",
   "difficulty": "hard",
   "type": "trap",
   "tests": "GB200 NVL72 = 18 compute trays (2 Grace + 4 Blackwell each) + 9 NVLink switch trays on a copper NVLink backplane",
   "concept": "nvl72-rack-composition",
   "stem": "A buyer describes GB200 NVL72 as \"one giant server with 72 GPUs on a single motherboard.\" What does the rack actually contain?",
   "options": [
    "Nine 8-GPU HGX servers linked by InfiniBand, each its own NVLink domain",
    "72 GPUs on one motherboard that share a single CPU",
    "36 compute trays of 2 GPUs each, joined through PCIe switches",
    "18 compute trays (2 Grace + 4 Blackwell each) and 9 NVLink switch trays"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA's DGX GB rack user guide: each NVL72 rack has 18 1RU compute trays (2 Grace CPUs + 4 Blackwell GPUs each), 9 1RU NVLink switch trays, 2 top-of-rack management switches and power shelves, connected through a passive copper NVLink cable backplane. Rack power is about 120 kW.",
   "whyWrong": {
    "0": "NVL72 is a single 72-GPU NVLink domain built with NVLink switch trays, not nine separate servers joined by InfiniBand.",
    "1": "The GPUs sit on 18 separate 1RU compute trays with 36 Grace CPUs in total.",
    "2": "There are 18 trays with 4 GPUs each, and they connect over NVLink through the switch trays, not PCIe."
   },
   "lesson": "lessons/L07-3.html#famTabs",
   "source": {
    "label": "NVIDIA DGX GB Rack Scale Systems User Guide: Hardware",
    "url": "https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-034",
   "domain": "INF",
   "objective": "INF-5",
   "secondary": [
    "INF-2"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "tests": "Enterprise RA C-G-N-B naming: 2-8-5-200 = 2 CPUs, 8 GPUs, 5 NICs (1 north-south, 4 east-west), 200 Gb/s east-west per GPU",
   "concept": "enterprise-ra-cgnb-naming",
   "stem": "A partner quotes RTX PRO AI Factory nodes in a \"2-8-5-200\" configuration from NVIDIA's Enterprise Reference Architectures. Before comparing quotes, a teammate asks what the numbers mean. Which reading is correct?",
   "options": [
    "2 racks, 8 nodes, 5 switches and 200 GPUs in the whole cluster",
    "2 CPUs, 8 GPUs, 5 NICs, and 200 Gb/s east-west bandwidth per GPU",
    "2 GPUs, 8 CPU cores, 5 kW of power and 200 GB of GPU memory per node",
    "A 2-tier network with 8 leaf switches, 5 spines and 200 Gb/s uplinks"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's Enterprise RA naming follows CPU-GPU-network adapter-bandwidth. In 2-8-5-200 the node has 2 CPU sockets, 8 GPUs, 5 network adapters (1 for north-south, 4 for east-west) and an average of 200 Gb/s east-west bandwidth per GPU. Other patterns include 2-8-9-800 for HGX with Blackwell Ultra.",
   "whyWrong": {
    "0": "The code describes a single node's building blocks, not the size of the cluster.",
    "2": "The order is CPU-GPU-NIC-bandwidth; it does not describe cores, power or memory.",
    "3": "The code is a node configuration (C-G-N-B), not a switch topology."
   },
   "lesson": "lessons/L11-1.html#beyond",
   "source": {
    "label": "NVIDIA Enterprise Reference Architecture",
    "url": "https://www.nvidia.com/en-us/technologies/enterprise-reference-architecture/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-035",
   "domain": "INF",
   "objective": "INF-5",
   "secondary": [
    "INF-8"
   ],
   "difficulty": "hard",
   "type": "compare",
   "tests": "GDS: DMA between storage and GPU memory; GPUDirect RDMA: the NIC reads/writes GPU memory for node-to-node transfers",
   "concept": "gds-vs-gpudirect-rdma",
   "stem": "A storage engineer keeps mixing up two GPUDirect technologies. Which explanation separates GPUDirect Storage (GDS) from GPUDirect RDMA correctly?",
   "options": [
    "GDS: storage to/from GPU memory; GPUDirect RDMA: NIC to/from GPU memory",
    "GDS is for GPU-to-GPU copies inside one server; GPUDirect RDMA is for storage arrays",
    "Both pass data through a bounce buffer in CPU memory; GDS just uses a larger buffer",
    "GDS requires InfiniBand, while GPUDirect RDMA works only with local PCIe disks"
   ],
   "answer": [
    0
   ],
   "explanation": "The GPUDirect family includes peer-to-peer, RDMA and Storage. GPUDirect RDMA gives a NIC a direct DMA path to GPU memory. GPUDirect Storage gives a DMA engine near local or remote storage a direct path into GPU memory. Both skip the bounce buffer in CPU memory, which lowers latency and frees the CPU.",
   "whyWrong": {
    "1": "Copies between GPUs in one server use NVLink or GPUDirect peer-to-peer. GDS is about storage, and GPUDirect RDMA is about network adapters.",
    "2": "Avoiding the CPU bounce buffer is the whole point of both technologies.",
    "3": "GDS works with local NVMe and remote storage such as NVMe-oF or NFS. GPUDirect RDMA is the network-adapter path."
   },
   "lesson": "lessons/L09-1.html#gds",
   "source": {
    "label": "NVIDIA GPUDirect",
    "url": "https://developer.nvidia.com/gpudirect"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-036",
   "domain": "INF",
   "objective": "INF-5",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "NVIDIA AI Data Platform is a reference design for GPU-accelerated enterprise storage with AI query agents",
   "concept": "ai-data-platform",
   "stem": "An enterprise wants its storage platform itself to prepare unstructured documents for AI agents by extracting, embedding and indexing them close to the data, so agents get fast, accurate answers. Which NVIDIA offering describes this?",
   "options": [
    "NVIDIA GPUDirect Storage, which indexes documents for retrieval",
    "NVIDIA Base Command Manager, which turns file shares into vector databases",
    "The NVIDIA AI Data Platform reference design",
    "NVIDIA MetroX, which moves documents between data centers"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA describes the AI Data Platform as a customizable reference design that integrates NVIDIA accelerated computing, networking and AI software into enterprise storage. NVIDIA-Certified Storage providers use it to build storage with AI query agents that make enterprise data ready for agentic AI.",
   "whyWrong": {
    "0": "GDS is a direct data path between storage and GPU memory. It does not extract, embed or index content.",
    "1": "Base Command Manager provisions and manages clusters. It is not a storage or data-preparation product.",
    "3": "MetroX extends InfiniBand between distant sites. It has nothing to do with preparing data for agents."
   },
   "lesson": "lessons/L09-1.html#partners",
   "source": {
    "label": "NVIDIA AI Data Platform",
    "url": "https://www.nvidia.com/en-us/data-center/ai-data-platform/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-037",
   "domain": "INF",
   "objective": "INF-5",
   "difficulty": "hard",
   "type": "multi",
   "tests": "NVIDIA-Certified Storage has Foundation (up to 256 PCIe GPUs, x86) and Enterprise (up to ~4,000 GPUs incl. NVL72) levels and tests sustained AI access patterns",
   "concept": "certified-storage-levels",
   "stem": "A storage architect is reading about the NVIDIA-Certified Storage program. Which statements about it are accurate? Select all that apply.",
   "options": [
    "Certified arrays plug straight into GPUs, so no storage network is needed",
    "Only storage arrays built by NVIDIA itself can be certified",
    "Foundation-level certification covers deployments of up to 256 PCIe GPUs in x86 systems",
    "Testing targets sustained AI access patterns such as training reads, checkpoints and inference model loading",
    "Enterprise-level certification covers deployments of up to about 4,000 GPUs, including NVL72 AI factories"
   ],
   "answer": [
    2,
    3,
    4
   ],
   "explanation": "NVIDIA-Certified Storage validates partner storage for AI factories. Foundation level validates up to 256 PCIe GPUs in x86 systems (RTX PRO and HGX AI factories); Enterprise level validates up to 4,000 GPUs (RTX PRO, HGX and NVL72). NVIDIA designs the tests around sustained AI patterns: high-bandwidth streaming and checkpointing for training, low-latency model and KV-cache access for inference.",
   "whyWrong": {
    "0": "Certified storage still connects through the cluster's storage or north-south network.",
    "1": "The program certifies partner platforms from vendors such as DDN, Dell, HPE, IBM, NetApp, Pure Storage, VAST Data and WEKA."
   },
   "lesson": "lessons/L09-1.html#partners",
   "source": {
    "label": "NVIDIA-Certified Storage Documentation",
    "url": "https://docs.nvidia.com/certification-programs/certified-storage/latest/nvidia-certified-storage.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-038",
   "domain": "INF",
   "objective": "INF-5",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "ConnectX-8 SuperNICs integrate a PCIe Gen6 switch with 800 Gb/s networking, replacing discrete PCIe switches in GPU servers",
   "concept": "connectx8-integrated-pcie-switch",
   "stem": "A partner is designing a PCIe-based 8-GPU server for multi-node fine-tuning. Each GPU's network traffic should take a short path to its NIC, and the design should avoid separate PCIe switch chips. Which design matches NVIDIA's platform direction?",
   "options": [
    "Send all GPU network traffic through host CPU memory to one shared NIC",
    "Use one BlueField DPU to carry east-west traffic for all eight GPUs",
    "Connect the GPUs to the network through the server's BMC management port",
    "ConnectX-8 SuperNICs, which build a PCIe Gen6 switch into the NIC"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA's ConnectX-8 SuperNIC integrates a PCIe Gen6 switch (48 lanes) with 800 Gb/s networking, replacing dedicated PCIe switches and consolidating GPU-to-GPU and GPU-to-NIC traffic in one device. Enterprise RA patterns such as 2-8-5-400 use ConnectX-8 as the PCIe switch.",
   "whyWrong": {
    "0": "That reintroduces CPU bounce buffers and a single shared bottleneck, the opposite of a short GPU-to-NIC path.",
    "1": "The DPU handles north-south and infrastructure services. East-west GPU traffic needs per-GPU SuperNIC bandwidth.",
    "2": "The BMC port is a low-speed out-of-band management link, not a data path for GPU traffic."
   },
   "lesson": "lessons/L08-3.html#supernics",
   "source": {
    "label": "NVIDIA Technical Blog: ConnectX-8 SuperNICs Advance AI Platform Architecture with PCIe Gen6 Connectivity",
    "url": "https://developer.nvidia.com/blog/nvidia-connectx-8-supernics-advance-ai-platform-architecture-with-pcie-gen6-connectivity/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-039",
   "domain": "INF",
   "objective": "INF-5",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "Grace-based nodes are Arm (aarch64): x86-only binaries need Arm builds; NGC multi-arch images pull the matching variant",
   "concept": "grace-arm-software-compat",
   "stem": "A team moves workloads from DGX B200 (x86 hosts) to DGX GB200 compute trays. NGC framework containers start fine, but a custom in-house monitoring tool refuses to run on the new nodes. What is the most likely cause?",
   "options": [
    "GB200 GPUs do not run CUDA, so every tool has to be rewritten",
    "GB200 blocks third-party software that is not from NVIDIA",
    "It was compiled for x86-64 only, but Grace CPUs are Arm (aarch64)",
    "The NVLink domain only lets containers start on one compute tray at a time"
   ],
   "answer": [
    2
   ],
   "explanation": "GB200 compute trays use Grace CPUs, which are Arm (aarch64). NGC supports multi-architecture images, so pulling a framework container on an Arm host fetches the Arm variant automatically. Custom binaries compiled only for x86-64 must be rebuilt for aarch64.",
   "whyWrong": {
    "0": "Blackwell GPUs in GB200 run CUDA. The NGC containers starting fine shows the GPU stack works.",
    "1": "There is no such restriction. The issue is the CPU instruction set the tool was compiled for.",
    "3": "NVLink connects GPUs; it does not limit where containers can start."
   },
   "lesson": "lessons/L07-2.html#grace",
   "source": {
    "label": "NVIDIA NGC Catalog User Guide (multi-architecture images)",
    "url": "https://docs.nvidia.com/ngc/gpu-cloud/ngc-catalog-user-guide"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-040",
   "domain": "INF",
   "objective": "INF-5",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Long-context agentic inference can extend KV cache beyond HBM into CPU memory and a shared storage tier (Dynamo KV tiering, BlueField-4 context memory storage)",
   "concept": "kv-cache-storage-tier",
   "stem": "A team serves long-context AI agents. Their KV caches outgrow GPU memory, so GPUs keep recomputing prompts that users revisit. Which infrastructure approach best addresses this?",
   "options": [
    "Delete KV caches after every response so GPU memory never fills",
    "Tier KV cache from HBM into CPU memory and shared storage",
    "Move the KV cache to the out-of-band management network for safekeeping",
    "Raise GPU clocks so recomputing prompts is cheaper than storing caches"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA Dynamo treats KV cache as a fleet-wide resource: its KV Cache Runner tiers blocks across GPU, CPU memory and storage, moving them with NIXL. NVIDIA's BlueField-4-powered Inference Context Memory Storage platform adds an AI-native storage tier for this context memory in gigascale agentic inference.",
   "whyWrong": {
    "0": "Throwing caches away forces the recomputation the team is trying to avoid.",
    "2": "The management network is low-bandwidth and not a data tier for inference state.",
    "3": "Faster clocks shave a little time but still waste compute redoing work that could be reused."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Technical Blog: Five Ways NVIDIA Co-Design Maximizes the Value of Every Byte in the AI Factory",
    "url": "https://developer.nvidia.com/blog/five-ways-nvidia-co-design-maximizes-the-value-of-every-byte-in-the-ai-factory/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-041",
   "domain": "INF",
   "objective": "INF-6",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "DGX B200 cabinets: EIA-310 19-inch, at least 600 x 1100 mm and 48U (700 x 1200 mm, 52U recommended)",
   "concept": "dgx-cabinet-dimensions",
   "stem": "A site's spare racks are standard 19-inch, 600 mm wide, 1000 mm deep and 42U tall. The team hopes to use them for new DGX B200 systems. What does NVIDIA's data center guidance say?",
   "options": [
    "They fall short: NVIDIA asks for at least 1100 mm depth and 48U height",
    "They're fine, since a 10U system fits in any 42U rack",
    "They're fine as long as the racks are bolted to the floor",
    "They fall short because DGX systems need 23-inch telecom racks, not 19-inch racks"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA's DGX B200 data center guide: racks must meet EIA-310 with 19-inch mounting, be at least 600 mm × 1100 mm (24\" × 44\") and at least 48U tall; 700 mm × 1200 mm × 52U is recommended. A 1000 mm deep, 42U rack misses both limits.",
   "whyWrong": {
    "1": "Fitting the chassis height is not enough. NVIDIA sets minimum cabinet depth and height to leave room for cabling, airflow and power.",
    "2": "Anchoring helps safety but does not fix a cabinet that is too shallow and too short.",
    "3": "NVIDIA specifies EIA-310 racks with 19-inch mounting. The problem is depth and height, not mounting width."
   },
   "lesson": "lessons/L10-1.html#fdB",
   "source": {
    "label": "NVIDIA Data Center Best Practices with DGX B200",
    "url": "https://docs.nvidia.com/dgx-pdf/nvidia-dgx-superpod-data-center-best-practices-with-dgx-b200.pdf"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-042",
   "domain": "INF",
   "objective": "INF-6",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "DGX rooms need supply air filtered to at least MERV 13 and rack areas at ISO 14644-1 Class 8 cleanliness",
   "concept": "air-filtration-cleanliness",
   "stem": "A planned DGX room sits next to a warehouse loading dock where dust blows in often. Which requirement from NVIDIA's DGX data center guidance addresses this?",
   "options": [
    "Filter to MERV 13 or better and keep ISO 14644-1 Class 8 cleanliness",
    "Raise humidity to about 90% so the dust settles out of the air",
    "Run the systems with their covers off so dust can be blown out more easily",
    "Nothing is needed, since data center GPUs are sealed against dust"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA's DGX B200 best-practice guide specifies filtration of at least MERV 13 (or equivalent) and a rack-area cleanliness of ISO 14644-1 Class 8, with humidity kept within its recommended and allowable limits.",
   "whyWrong": {
    "1": "NVIDIA's allowable range is 20–80% relative humidity, non-condensing. 90% risks condensation on equipment.",
    "2": "Removing covers disrupts the designed airflow and exposes components. It does not keep particles out.",
    "3": "NVIDIA sets explicit filtration and cleanliness targets because airborne particles harm air-cooled equipment."
   },
   "lesson": "lessons/L10-1.html#air-flow",
   "source": {
    "label": "NVIDIA Data Center Best Practices with DGX B200",
    "url": "https://docs.nvidia.com/dgx-pdf/nvidia-dgx-superpod-data-center-best-practices-with-dgx-b200.pdf"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-043",
   "domain": "INF",
   "objective": "INF-6",
   "secondary": [
    "INF-3"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "DGX GB200 NVL72 uses eight power shelves (33 kW input each) for about 120 kW of load because they are configured N+N",
   "concept": "nvl72-power-shelf-n-plus-n",
   "stem": "An electrical engineer notices a DGX GB200 NVL72 rack has eight power shelves rated at 33 kW input each, although the rack draws only about 120 kW. Why is so much capacity provided?",
   "options": [
    "The rack really draws 264 kW at full load; the 120 kW figure is only at idle",
    "They are set up N+N, so half can fail while the rack keeps running",
    "Extra shelves allow overclocking the GPUs beyond their rated power",
    "Each shelf powers only one compute tray, so eight shelves are needed for eight trays"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's DGX GB rack user guide: rack power is about 120 kW; eight power shelves, each with six 5.5 kW PSUs and 33 kW input, provide N+N redundancy. Facilities must deliver feeds that support this redundant design.",
   "whyWrong": {
    "0": "NVIDIA states rack power consumption of about 120 kW. The extra shelf capacity is for redundancy, not hidden load.",
    "2": "Power shelves supply the rack's rated load with redundancy. They are not an overclocking feature.",
    "3": "The rack has 18 compute trays plus switch trays, all fed through a common bus bar, not one shelf per tray."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA DGX GB Rack Scale Systems User Guide: Hardware",
    "url": "https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-044",
   "domain": "INF",
   "objective": "INF-6",
   "secondary": [
    "INF-7"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "400G InfiniBand passive DAC reaches about 3 m; longer runs need AOC/fiber; no patch panels in IB runs; keep runs under 90% of max",
   "concept": "ib-cable-reach-planning",
   "stem": "While planning InfiniBand cabling for a DGX B200 row, the team finds some leaf switches are about 12 m from the nodes. Which plan follows NVIDIA's data center guidance?",
   "options": [
    "Use passive copper DAC for every run, since copper has no practical length limit at 400G",
    "Add patch panels between nodes and leaf switches to keep runs flexible",
    "Order cables at exactly the rated maximum length so every run is used fully",
    "Use active optical cables or fiber, since 400G passive copper reaches only about 3 m"
   ],
   "answer": [
    3
   ],
   "explanation": "The DGX B200 best-practice guide gives InfiniBand reach: passive DAC up to 5 m at 100G and 3 m at 400G; AOC up to 30 m. Keep runs under 90% of each medium's maximum, separate copper and fiber bundles, and plan overhead trays for fill and load. Patch panels are not allowed in InfiniBand runs.",
   "whyWrong": {
    "0": "NVIDIA lists passive DAC reach of about 3 m at 400G (5 m at 100G). A 12 m run is far beyond that.",
    "1": "NVIDIA's guidance says patch panels and top-of-rack switches are not allowed in InfiniBand runs.",
    "2": "NVIDIA advises keeping each run under 90% of the medium's maximum length to leave margin."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Data Center Best Practices with DGX B200",
    "url": "https://docs.nvidia.com/dgx-pdf/nvidia-dgx-superpod-data-center-best-practices-with-dgx-b200.pdf"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-045",
   "domain": "INF",
   "objective": "INF-6",
   "difficulty": "hard",
   "type": "trap",
   "tests": "Air-cooled DGX inlet limits derate with altitude (DGX B200: 25 °C max at 5,000–10,000 ft)",
   "concept": "altitude-temperature-derating",
   "stem": "A data center at about 1,800 m (roughly 6,000 ft) plans DGX B200 air intake at 30 °C, because the spec sheet lists a maximum operating temperature of 35 °C. What is the problem?",
   "options": [
    "There is none; 30 °C is below the 35 °C maximum",
    "Altitude only matters for liquid-cooled systems, not air-cooled ones",
    "Inlet limits drop with altitude, to 25 °C above 5,000 ft",
    "Higher sites allow warmer intake air because outside air is cooler there"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's DGX B200 data center guide gives a maximum altitude of 3,048 m (10,000 ft) and derates inlet temperature: 5–35 °C up to 1,000 ft, 5–30 °C from 1,000–5,000 ft, and 5–25 °C from 5,000–10,000 ft. At about 6,000 ft, 30 °C is over the limit.",
   "whyWrong": {
    "0": "The 35 °C figure applies near sea level. Thinner air at altitude carries less heat, so the limit drops.",
    "1": "Altitude matters most for air cooling, because lower air density reduces how much heat each cubic metre of air removes.",
    "3": "Outdoor climate doesn't change the equipment's limit. Lower air density means the inlet limit gets stricter, not looser."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Data Center Best Practices with DGX B200",
    "url": "https://docs.nvidia.com/dgx-pdf/nvidia-dgx-superpod-data-center-best-practices-with-dgx-b200.pdf"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-046",
   "domain": "INF",
   "objective": "INF-6",
   "difficulty": "medium",
   "type": "trap",
   "tests": "NVIDIA guidance: keep unrelated equipment out of DGX racks and the spaces between them",
   "concept": "no-unrelated-equipment-in-dgx-racks",
   "stem": "Each DGX B200 rack has empty rack units above the systems. To save floor space, the IT team wants to mount an existing storage array and some office switches there. What does NVIDIA's guidance say?",
   "options": [
    "Any free rack unit can be used, since DGX systems don't care what sits above them",
    "Keep unrelated equipment out of DGX racks and the spaces between them",
    "It's fine as long as the added gear is also air-cooled",
    "It's fine if the extra equipment is placed below the DGX systems instead of above"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's DGX B200 best-practice guide says to keep no unrelated equipment in DGX racks or in the spaces between them. Rack power, airflow (about 2,145 CFM per system) and cable paths are planned for the DGX systems alone.",
   "whyWrong": {
    "0": "NVIDIA explicitly says to keep unrelated equipment out, because power, airflow and cabling are planned around the DGX systems.",
    "2": "Being air-cooled doesn't make it fit: extra heat, power draw and cabling break the rack's planned budgets.",
    "3": "Position within the rack doesn't change the guidance; unrelated equipment should not share DGX racks."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Data Center Best Practices with DGX B200",
    "url": "https://docs.nvidia.com/dgx-pdf/nvidia-dgx-superpod-data-center-best-practices-with-dgx-b200.pdf"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-047",
   "domain": "INF",
   "objective": "INF-6",
   "difficulty": "hard",
   "type": "compare",
   "tests": "NVIDIA DSX POD pre-integrates and validates rack-scale AI infrastructure in factory-built containers while the site is prepared in parallel",
   "concept": "dsx-pod-prefab-factory",
   "stem": "How does NVIDIA DSX POD differ from a traditional AI data hall where racks are assembled and tested on site?",
   "options": [
    "Racks arrive pre-integrated and tested in factory-built containers",
    "DSX POD is a cloud service, so no physical site preparation is needed",
    "DSX POD only replaces the network switches; compute racks are still assembled on site",
    "DSX POD is an air-cooled design meant for low-density enterprise racks"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA describes DSX POD as a standardized, factory-built reference design that pre-integrates rack-scale AI infrastructure into containers for validation before shipment. It sets coordinated requirements across compute, networking, storage, power (800 VDC input), liquid cooling, cabling and mechanical design, while site teams prepare in parallel.",
   "whyWrong": {
    "1": "DSX POD is physical infrastructure delivered to a site. The site still prepares foundations, power and connectivity.",
    "2": "It covers compute, networking, storage, power, liquid cooling, cabling and mechanical design.",
    "3": "It is aligned with the Vera Rubin platform and specifies liquid cooling and 800 VDC power for dense AI racks."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Technical Blog: Achieve Productive AI Capacity Faster with NVIDIA DSX POD",
    "url": "https://developer.nvidia.com/blog/achieve-productive-ai-capacity-faster-and-more-predictably-with-nvidia-dsx-pod/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-048",
   "domain": "INF",
   "objective": "INF-6",
   "difficulty": "medium",
   "type": "multi",
   "tests": "DGX site selection: away from vibration/shock, away from heat sources, properly grounded outlet (plus clean, dry, well ventilated)",
   "concept": "dgx-site-selection",
   "stem": "Which of these are site-selection requirements in NVIDIA's DGX user guide? Select all that apply.",
   "options": [
    "Provided with a properly grounded power outlet",
    "Beside windows, so natural light and outside air can help with cooling",
    "Away from heat sources such as direct sunlight and radiators",
    "Away from sources of vibration or physical shock",
    "Anywhere in the building, since the rack rails absorb shocks and vibration"
   ],
   "answer": [
    0,
    2,
    3
   ],
   "explanation": "NVIDIA's DGX B200 user guide asks for a site that is clean, dry and free of airborne particles; well ventilated and away from heat sources including direct sunlight and radiators; away from vibration or physical shock; with a properly grounded outlet, and surge protection in regions prone to electrical storms.",
   "whyWrong": {
    "1": "The guide asks for sites away from direct sunlight, and room air should be conditioned and filtered.",
    "4": "The guide asks for a site away from vibration and shock. Rails are designed to carry the system's weight, not to isolate it."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA DGX B200 User Guide: Safety and Site Selection",
    "url": "https://docs.nvidia.com/dgx/dgxb200-user-guide/safety.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-049",
   "domain": "INF",
   "objective": "INF-7",
   "secondary": [
    "EAK-2"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "Multi-node disaggregated serving needs low-latency RDMA between nodes to move KV cache from prefill to decode GPUs (via NIXL)",
   "concept": "kv-transfer-rdma-network",
   "stem": "A team splits LLM serving into separate prefill and decode GPU pools on different nodes, using disaggregated serving with NVIDIA Dynamo. What network requirement does this add compared with serving each model on one node?",
   "options": [
    "None; the KV cache never leaves the GPU that made it, so only the user-facing network matters",
    "A bigger internet uplink, since KV caches are sent back to the users",
    "Fast RDMA between nodes to move each request's KV cache from prefill to decode GPUs",
    "A separate out-of-band network so the BMCs can copy the KV caches"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA Dynamo's documentation explains that disaggregated serving moves KV cache from prefill to decode workers through NIXL over UCX or libfabric, and that multi-node deployments need RDMA, ideally with GPUDirect RDMA so the transfer skips host memory. On a single node, NIXL uses NVLink and no network is needed.",
   "whyWrong": {
    "0": "In disaggregated serving the KV cache is handed from the prefill worker to the decode worker, often on another node.",
    "1": "KV caches stay inside the cluster. Users receive generated tokens, not caches.",
    "3": "BMC networks are low-speed management links. KV transfer runs over the high-speed data fabric."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Dynamo: RDMA Setup",
    "url": "https://docs.nvidia.com/dynamo/kubernetes/installation/rdma-setup/overview"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-050",
   "domain": "INF",
   "objective": "INF-7",
   "secondary": [
    "INF-4"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "tests": "Multi-tenant AI clouds need tenant isolation plus performance (noise) isolation on the network, beyond raw bandwidth",
   "concept": "ai-cloud-network-isolation-needs",
   "stem": "A provider will rent slices of one GPU cluster to many customers at the same time. Beyond high bandwidth, which network requirement becomes essential?",
   "options": [
    "A single shared broadcast domain so every tenant can find every other tenant's nodes",
    "Lower link speeds for small tenants so the large tenants always win",
    "Turning off congestion control so each tenant can use every link fully",
    "Isolation between tenants, for both security and predictable performance"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA designs Spectrum-X for consistent, predictable performance in multi-tenant environments, and Quantum-X800 InfiniBand uses telemetry-based congestion control for noise isolation in multi-tenant AI workloads. Tenant separation (for example InfiniBand partition keys or Ethernet overlays) is also required.",
   "whyWrong": {
    "0": "That is the opposite of what tenants need: their traffic and nodes must be separated.",
    "1": "Throttling by size doesn't give predictable performance. Isolation mechanisms do.",
    "2": "Without congestion control, a noisy tenant's bursts spill into everyone else's jobs."
   },
   "lesson": "lessons/L08-1.html#factory-cloud",
   "source": {
    "label": "NVIDIA Spectrum-X Ethernet Platform Datasheet",
    "url": "https://resources.nvidia.com/en-us-accelerated-networking-resource-library/networking-ethernet-1"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-051",
   "domain": "INF",
   "objective": "INF-7",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "NVIDIA SuperPOD designs keep the GPU compute fabric rail-optimized and non-blocking; oversubscribing it is the wrong place to save",
   "concept": "keep-compute-fabric-non-blocking",
   "stem": "To cut switch costs, an architect proposes oversubscribing part of a new DGX cluster's network. Which part do NVIDIA's DGX SuperPOD designs keep non-blocking?",
   "options": [
    "The out-of-band management network, because BMC traffic needs full bisection bandwidth",
    "None of it; AI traffic is bursty, so a 4:1 oversubscribed compute fabric is standard",
    "The GPU compute fabric, a rail-optimized non-blocking fat tree",
    "Only the internet uplink, since user prompts are the largest traffic in training"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's DGX SuperPOD reference architectures specify a rail-optimized, non-blocking, full fat-tree compute fabric (for example eight NDR400 links per DGX B200). Collectives are synchronized, so any oversubscription on this fabric throttles every GPU in the job.",
   "whyWrong": {
    "0": "Management traffic is light. The fabric that needs full bisection bandwidth is the one carrying GPU collectives.",
    "1": "Synchronous collectives make every GPU send at once. Oversubscribing the compute fabric slows the whole job.",
    "3": "During training the dominant traffic is GPU-to-GPU gradient exchange, not user requests."
   },
   "lesson": "lessons/L11-1.html#topology",
   "source": {
    "label": "NVIDIA DGX SuperPOD RA with DGX B200: Key Components",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture-scalable-infrastructure-b200/latest/dgx-superpod-components.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-052",
   "domain": "INF",
   "objective": "INF-7",
   "difficulty": "hard",
   "type": "trap",
   "tests": "In a rail-optimized fabric only same-rail traffic within the scalable unit is one hop; traffic between different rails crosses the spine",
   "concept": "rail-optimized-cross-rail-traffic",
   "stem": "A trainee says: \"Our GB200 SuperPOD compute fabric is rail-optimized, so every GPU reaches every other GPU in one switch hop.\" What is the accurate picture?",
   "options": [
    "That's correct; rail optimization puts every GPU on one giant switch",
    "Rail-optimized means all traffic avoids the network and uses NVLink instead",
    "Rail-optimized means each rail carries a different tenant's traffic for isolation",
    "Same-rail traffic is one hop; traffic between rails crosses the spine"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA's GB200 SuperPOD reference architecture: each compute rack is rail-aligned, and traffic on a given rail of a compute tray is always one hop from other trays in the same SU. Traffic between different compute racks or between different rails traverses the spine layer.",
   "whyWrong": {
    "0": "No single switch connects every GPU. Rail alignment shortens same-rail paths only.",
    "1": "NVLink covers GPUs inside the NVL72 domain. Rails describe how scale-out NICs are wired to leaf switches.",
    "2": "Rails group same-position NICs onto the same leaf switches for performance, not to separate tenants."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA DGX SuperPOD RA with DGX GB200: Network Fabrics",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture-scalable-infrastructure-gb200/latest/network-fabrics.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-053",
   "domain": "INF",
   "objective": "INF-7",
   "secondary": [
    "INF-2"
   ],
   "difficulty": "hard",
   "type": "compare",
   "tests": "Data-parallel training mainly creates all-reduce traffic; MoE expert parallelism adds all-to-all token exchange",
   "concept": "collective-traffic-patterns",
   "stem": "Which statement correctly compares the main network traffic patterns of data-parallel training and Mixture-of-Experts (MoE) expert-parallel training?",
   "options": [
    "Data-parallel training uses all-to-all, while MoE only broadcasts from one root GPU",
    "Data parallelism mainly all-reduces gradients; MoE adds all-to-all token exchanges",
    "Both mainly generate point-to-point reads from shared storage",
    "Data-parallel training sends gradients to one parameter server; MoE needs no GPU-to-GPU traffic"
   ],
   "answer": [
    1
   ],
   "explanation": "NCCL provides AllReduce, AllGather, ReduceScatter, AlltoAll and other collectives. Data-parallel training all-reduces gradients every step. MoE expert parallelism dispatches and combines tokens among the GPUs holding the experts with all-to-all, which is why NVIDIA advises keeping EP traffic inside the NVLink domain when possible.",
   "whyWrong": {
    "0": "Gradient sync in data parallelism is an all-reduce, and MoE token routing is all-to-all, not a single-root broadcast.",
    "2": "Storage reads happen in both, but the defining fabric traffic is GPU-to-GPU collectives.",
    "3": "Modern data parallelism uses NCCL all-reduce among all GPUs, and MoE needs heavy GPU-to-GPU exchange."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA NCCL User Guide: Collective Operations",
    "url": "https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/usage/collectives.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-054",
   "domain": "INF",
   "objective": "INF-7",
   "difficulty": "medium",
   "type": "compare",
   "tests": "Compute fabric needs hundreds of Gb/s per GPU; out-of-band BMC management runs on about 1 Gb/s links",
   "concept": "network-bandwidth-tiers",
   "stem": "How do the bandwidth needs of a GPU cluster's compute fabric and its out-of-band management network compare?",
   "options": [
    "Compute fabric: hundreds of Gb/s per GPU; out-of-band management: about 1 Gb/s links",
    "Both need 400 Gb/s per port so either can carry training traffic if the other fails",
    "The management network needs more bandwidth than the compute fabric because it carries all logs",
    "The compute fabric needs only about 1 Gb/s per GPU because gradients are small"
   ],
   "answer": [
    0
   ],
   "explanation": "DGX B200 gives each GPU its own ConnectX-7 port at up to 400 Gb/s for the compute fabric, and newer systems reach 800 Gb/s per GPU. NVIDIA's HGX reference architecture uses 1 Gb RJ45 ports for management. Sizing each network for its own job keeps cost sensible.",
   "whyWrong": {
    "1": "Management networks are deliberately low-speed and separate. They are not a failover path for collectives.",
    "2": "Logs and BMC traffic are small compared with gradient exchange, which can saturate 400–800 Gb/s links.",
    "3": "Gradients for large models are gigabytes per step, which is why each GPU gets its own 400 Gb/s or faster NIC."
   },
   "lesson": "lessons/L08-1.html#networks",
   "source": {
    "label": "NVIDIA HGX AI Factory Enterprise RA: Components",
    "url": "https://docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory/latest/components.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-055",
   "domain": "INF",
   "objective": "INF-7",
   "difficulty": "hard",
   "type": "multi",
   "tests": "Synchronous training fabric needs per-GPU bandwidth matching the NIC, low tail latency under load, and congestion control/adaptive routing or lossless design",
   "concept": "training-fabric-properties",
   "stem": "Which network properties does a large synchronous training fabric need? Select all that apply.",
   "options": [
    "Congestion control and adaptive routing, or a lossless design, so bursts don't stall collectives",
    "Bandwidth per GPU that matches each GPU's scale-out NIC speed",
    "Low, predictable tail latency even when every GPU sends at once",
    "Routing GPU traffic through the hosts' TCP stacks for easier troubleshooting",
    "Heavy oversubscription at the leaf layer to save switch cost"
   ],
   "answer": [
    0,
    1,
    2
   ],
   "explanation": "NVIDIA's AI fabrics pair a NIC per GPU (400–800 Gb/s) with non-blocking topologies, adaptive routing, telemetry-based congestion control and performance isolation (Quantum-X800, Spectrum-X) so collectives don't wait on the slowest flow.",
   "whyWrong": {
    "3": "RDMA and GPUDirect RDMA bypass the CPU and kernel. Pushing traffic through TCP adds latency and CPU load.",
    "4": "NVIDIA's reference compute fabrics are non-blocking. Oversubscription throttles synchronized collectives."
   },
   "lesson": "lessons/L08-1.html#requirements",
   "source": {
    "label": "NVIDIA Quantum-X800 InfiniBand Platform",
    "url": "https://www.nvidia.com/en-us/networking/products/infiniband/quantum-x800/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-056",
   "domain": "INF",
   "objective": "INF-7",
   "difficulty": "medium",
   "type": "multi",
   "tests": "North-south traffic: user/application requests, storage and data ingest, management; east-west: GPU traffic between nodes",
   "concept": "north-south-traffic-types",
   "stem": "In an NVIDIA Enterprise Reference Architecture cluster, which traffic belongs on the north-south network rather than the east-west compute fabric? Select all that apply.",
   "options": [
    "Gradient all-reduce between GPUs in different nodes",
    "Cluster management and login traffic",
    "Tensor-parallel exchanges between GPUs in one NVLink domain",
    "Access to shared storage and ingest of new datasets",
    "Users' and applications' requests to inference services"
   ],
   "answer": [
    1,
    3,
    4
   ],
   "explanation": "NVIDIA's reference architectures define east-west networking as GPU compute traffic between nodes. North-south networking handles storage, uplink (users and applications) and management traffic; in the RTX PRO AI Factory design it runs through BlueField-3.",
   "whyWrong": {
    "0": "That is the main east-west traffic the compute fabric is built for.",
    "2": "That traffic stays on NVLink inside the server or rack, on neither Ethernet network."
   },
   "lesson": "lessons/L08-1.html#fabric",
   "source": {
    "label": "NVIDIA Reference Architectures: Deep Dive",
    "url": "https://docs.nvidia.com/enterprise-reference-architectures/white-paper/latest/reference-architectures-deep-dive.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-057",
   "domain": "INF",
   "objective": "INF-8",
   "secondary": [
    "INF-7"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "VXLAN overlays with an EVPN (BGP) control plane give tenants isolated L2 segments over a routed L3 leaf-spine",
   "concept": "vxlan-evpn-overlay",
   "stem": "An AI cloud built on NVIDIA Spectrum Ethernet must give each tenant isolated layer-2 segments spanning many racks, while the physical fabric stays a routed layer-3 leaf-spine. Which technology provides this?",
   "options": [
    "VXLAN overlays with an EVPN control plane carried over BGP",
    "InfiniBand partition keys configured on the Ethernet switches",
    "Spanning Tree Protocol stretched across all the racks",
    "Port mirroring of each tenant's traffic to a separate switch"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA's Cumulus Linux documentation: VXLAN extends layer-2 segments over an IP underlay, and EVPN is the standards-based control plane for VXLAN, using MP-BGP, with built-in multi-tenancy and routing between segments. In a typical two-tier Clos, leaf switches act as VTEPs.",
   "whyWrong": {
    "1": "Partition keys are an InfiniBand mechanism. On Ethernet, tenant segments come from VLANs or VXLAN.",
    "2": "One huge spanning-tree layer-2 domain blocks redundant links and scales poorly. Overlays avoid that.",
    "3": "Mirroring copies traffic for monitoring. It does not create isolated tenant networks."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Cumulus Linux: Ethernet Virtual Private Network (EVPN)",
    "url": "https://docs.nvidia.com/networking-ethernet-software/cumulus-linux-517/Network-Virtualization/Ethernet-Virtual-Private-Network-EVPN/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-058",
   "domain": "INF",
   "objective": "INF-8",
   "difficulty": "hard",
   "type": "scenario",
   "tests": "InfiniBand fabric security against rogue subnet managers and devices: M_Key protection, allowed SM GUID lists, GUID-based access control (e.g., UFM security profiles)",
   "concept": "ib-rogue-subnet-manager-protection",
   "stem": "A security review worries that a compromised host on an InfiniBand fabric could start its own subnet manager or send management packets to take control of the fabric. Which protections address this?",
   "options": [
    "Enabling Ethernet Priority Flow Control on every switch port in the fabric",
    "Switching the fabric to jumbo frames",
    "Turning off the subnet manager after the fabric starts",
    "M_Key protection and an allowed list of subnet-manager GUIDs"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA describes InfiniBand's built-in security: the centrally managed subnet manager, hardware-enforced keys (M_Key, P_Key and others), hard-coded GUIDs to prevent spoofing, and allowed SM GUID lists that block rogue subnet managers. UFM security profiles set up P_Key isolation, management-key protection and GUID-based access control in one step.",
   "whyWrong": {
    "0": "PFC is an Ethernet pause mechanism for congestion. It does nothing for fabric management security.",
    "1": "Frame size affects efficiency, not who is allowed to manage the fabric.",
    "2": "The subnet manager must keep running to handle topology changes. The fix is restricting which managers and management packets are trusted."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Technical Blog: InfiniBand Multilayered Security Protects Data Centers and AI Workloads",
    "url": "https://developer.nvidia.com/blog/infiniband-multilayered-security-protects-data-centers-and-ai-workloads/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-059",
   "domain": "INF",
   "objective": "INF-8",
   "secondary": [
    "EAK-1"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "If NCCL falls back from IB verbs (IB/RoCE) to TCP sockets, restore the RDMA transport rather than tuning sockets",
   "concept": "nccl-socket-fallback",
   "stem": "A multi-node training job runs at a fraction of its usual speed. NCCL's logs show it is using its \"Socket\" network module instead of \"IB\". What is the BEST next step?",
   "options": [
    "Add more GPUs to make up for the slower network",
    "Restore the RDMA path so NCCL can use its IB verbs transport again",
    "Raise the number of socket helper threads, since tuned sockets match RDMA",
    "Switch training to FP64 so fewer messages cross the network"
   ],
   "answer": [
    1
   ],
   "explanation": "NCCL's documentation says that when the IB/RoCE transport is disabled or unavailable, NCCL falls back to another transport such as IP sockets. Its internal network names are 'IB' (InfiniBand verbs, also used for RoCE) and 'Socket' (TCP/IP). Seeing 'Socket' on an RDMA cluster means the RDMA path needs fixing.",
   "whyWrong": {
    "0": "More GPUs add more communication over the same slow transport. Scaling efficiency gets worse, not better.",
    "2": "Socket tuning can help a little, but TCP sockets cannot match RDMA's kernel bypass. The real fix is the RDMA transport.",
    "3": "FP64 doubles the bytes per value compared with FP32 and slows training. It does not fix the transport."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA NCCL User Guide: Environment Variables",
    "url": "https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-060",
   "domain": "INF",
   "objective": "INF-8",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "NVIDIA RoCE recipes: lossy (easiest), lossy with QoS (large scale, mixed TCP/RoCE), lossless (uncompromised performance, heavy back-pressure storage); L3 DSCP trust",
   "concept": "roce-fabric-recipes",
   "stem": "A large Ethernet fabric carries a mix of TCP/UDP and RoCE traffic. The team wants good RoCE behavior without running a fully lossless network. Which NVIDIA-recommended RoCE configuration fits?",
   "options": [
    "A lossy fabric with no QoS, since mixed traffic needs no special handling",
    "Turn off RoCE and move all storage and GPU traffic to TCP",
    "A lossy fabric with QoS, trusting L3 DSCP markings to give RoCE its own traffic class",
    "VLAN-based (L2) priority flow control, which NVIDIA prefers over L3 DSCP trust"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's RoCE deployment recipes: a lossy fabric for ease of deployment; a lossy fabric with QoS for large-scale mixed TCP/UDP and RoCE traffic; a lossless fabric for uncompromised performance at scale and storage with heavy back-pressure. NVIDIA recommends L3 (DSCP) trust, which runs on any network and is routable.",
   "whyWrong": {
    "0": "NVIDIA recommends plain lossy for ease of deployment with minimal configuration, not for large-scale mixed traffic.",
    "1": "That gives up RDMA's kernel bypass and low CPU use, which the cluster needs.",
    "3": "NVIDIA's recipes point to L3 (DSCP) trust, which works with or without VLANs and is routable."
   },
   "lesson": "lessons/L08-2.html#roce",
   "source": {
    "label": "NVIDIA Enterprise Support: Recommended Network Configuration Examples for RoCE Deployment",
    "url": "https://enterprise-support.nvidia.com/s/article/recommended-network-configuration-examples-for-roce-deployment"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-061",
   "domain": "INF",
   "objective": "INF-8",
   "difficulty": "hard",
   "type": "trap",
   "tests": "RoCEv2 wraps RDMA in UDP/IP (port 4791) and is routable across L3; RoCEv1 is L2-only within one broadcast domain",
   "concept": "rocev2-routable-udp-ip",
   "stem": "A network engineer says: \"RoCE can't cross routers, so every GPU node must sit in one giant layer-2 VLAN.\" Why is this outdated for modern AI fabrics?",
   "options": [
    "RoCE has always carried TCP headers, so routers simply forward it",
    "RoCE packets become InfiniBand packets at the first router hop",
    "RoCEv2 puts RDMA inside UDP/IP packets, so routers can forward it",
    "Routing RoCE requires a BlueField DPU acting as a router in every node"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's documentation: RoCEv1 uses a dedicated EtherType (0x8915) and is limited to one Ethernet broadcast domain. RoCEv2 encapsulates RDMA in UDP/IP (UDP port 4791), so it can cross layer-3 routers and use standard IP routing, which is what large routed AI fabrics rely on.",
   "whyWrong": {
    "0": "RoCE is not TCP. RoCEv2 uses UDP/IP encapsulation, and RoCEv1 uses its own EtherType at layer 2.",
    "1": "RoCE stays on Ethernet. Converting to InfiniBand would need a gateway, and that is not how RoCE routing works.",
    "3": "Standard IP routers forward RoCEv2 packets. No per-node DPU router is needed."
   },
   "lesson": "lessons/L08-2.html#roce",
   "source": {
    "label": "NVIDIA DOCA Documentation: RDMA over Converged Ethernet",
    "url": "https://networking-docs.nvidia.com/doca/archive/3-4-0/rdma-over-converged-ethernet"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-062",
   "domain": "INF",
   "objective": "INF-8",
   "difficulty": "medium",
   "type": "trap",
   "tests": "InfiniBand isolates tenants with partition keys (P_Keys, managed via the SM/UFM), its counterpart to Ethernet VLANs",
   "concept": "ib-pkey-tenant-isolation",
   "stem": "A cloud team used to Ethernet plans to isolate tenants on its new InfiniBand fabric by \"creating a VLAN for each tenant.\" What should they use instead?",
   "options": [
    "InfiniBand partition keys (P_Keys)",
    "802.1Q VLAN tags configured on each InfiniBand switch port",
    "A separate subnet manager for each tenant on the same fabric",
    "Separate MTU sizes per tenant so their packets can't mix"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA describes partition keys (P_Keys) as InfiniBand's counterpart to VLANs: packets carry a 16-bit P_Key, and only members of a partition can communicate. UFM assigns partitions to each tenant's ports, and NVIDIA notes that partitioning enforced in silicon gives stronger isolation than Ethernet VLANs.",
   "whyWrong": {
    "1": "VLAN tags are an Ethernet feature. InfiniBand's own isolation mechanism is the partition key.",
    "2": "One fabric has a single master subnet manager. Tenant separation is done with partitions, not rival managers.",
    "3": "MTU changes frame size. It does not stop one tenant's hosts from reaching another's."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Technical Blog: InfiniBand Multilayered Security Protects Data Centers and AI Workloads",
    "url": "https://developer.nvidia.com/blog/infiniband-multilayered-security-protects-data-centers-and-ai-workloads/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-063",
   "domain": "INF",
   "objective": "INF-8",
   "difficulty": "medium",
   "type": "compare",
   "tests": "RDMA moves data NIC-to-memory between hosts bypassing the kernel and CPU copies; TCP/IP passes data through the OS network stack",
   "concept": "rdma-vs-tcp-path",
   "stem": "How does RDMA differ from traditional TCP/IP networking?",
   "options": [
    "RDMA compresses each packet so it is smaller, while TCP sends data uncompressed",
    "RDMA works only inside one server, while TCP is used between servers",
    "RDMA is a cabling standard, while TCP/IP is a protocol",
    "RDMA bypasses the OS kernel and CPU copies; TCP/IP runs through the OS stack"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA's Dynamo RDMA guide: RDMA lets a network adapter move data straight between the memory of two machines, and with GPUDirect RDMA between their GPUs, without copying through the CPU, kernel or TCP/IP stack, giving near-wire-speed transfers at microsecond latency.",
   "whyWrong": {
    "0": "RDMA's advantage is direct memory access and kernel bypass, not compression.",
    "1": "RDMA is used between servers, over InfiniBand or RoCE. Inside a server GPUs use NVLink or PCIe.",
    "2": "RDMA is a data-transfer method running over InfiniBand or Ethernet; it is not a type of cable."
   },
   "lesson": "lessons/L08-2.html#rdma",
   "source": {
    "label": "NVIDIA Dynamo: RDMA Setup",
    "url": "https://docs.nvidia.com/dynamo/kubernetes/installation/rdma-setup/overview"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-064",
   "domain": "INF",
   "objective": "INF-8",
   "difficulty": "hard",
   "type": "multi",
   "tests": "InfiniBand-native mechanisms: subnet manager, partition keys, credit-based link-level flow control (PFC and VXLAN/EVPN are Ethernet)",
   "concept": "ib-native-mechanisms",
   "stem": "Which of these mechanisms are native to InfiniBand rather than Ethernet? Select all that apply.",
   "options": [
    "A subnet manager that discovers the fabric, assigns addresses and computes routes",
    "Credit-based link-level flow control that keeps the fabric lossless",
    "Partition keys that limit which nodes can talk to each other",
    "VXLAN overlays with an EVPN control plane",
    "Priority Flow Control (PFC) pause frames"
   ],
   "answer": [
    0,
    1,
    2
   ],
   "explanation": "InfiniBand is managed centrally by a subnet manager, isolates nodes with P_Keys, and is lossless by design thanks to credit-based link-level flow control. Ethernet AI fabrics use different tools: PFC and ECN for RoCE, and VLANs or VXLAN/EVPN for segmentation.",
   "whyWrong": {
    "3": "VXLAN and EVPN are Ethernet/IP overlay technologies, used for example in Cumulus-based fabrics.",
    "4": "PFC is an Ethernet (Data Center Bridging) mechanism used to make RoCE traffic lossless."
   },
   "lesson": "lessons/L08-2.html#infiniband",
   "source": {
    "label": "NVIDIA Technical Blog: InfiniBand Multilayered Security Protects Data Centers and AI Workloads",
    "url": "https://developer.nvidia.com/blog/infiniband-multilayered-security-protects-data-centers-and-ai-workloads/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-065",
   "domain": "INF",
   "objective": "INF-9",
   "difficulty": "hard",
   "type": "scenario",
   "tests": "End-to-end 800 Gb/s (XDR) InfiniBand for ConnectX-8 nodes needs Quantum-X800 switches; Quantum-2 is the 400 Gb/s NDR generation",
   "concept": "quantum-x800-platform",
   "stem": "An InfiniBand cluster built on Quantum-2 (NDR, 400 Gb/s) switches is adding GB300 NVL72 racks whose ConnectX-8 SuperNICs run at 800 Gb/s. The new racks must get their full 800 Gb/s on InfiniBand. Which switch platform should the new fabric use?",
   "options": [
    "NVIDIA Spectrum-XGS Ethernet for scale-across",
    "NVIDIA Quantum-X800 InfiniBand",
    "NVIDIA MetroX-3 XC",
    "NVIDIA Skyway gateway"
   ],
   "answer": [
    1
   ],
   "explanation": "ConnectX-8 SuperNICs run XDR InfiniBand at 800 Gb/s, but Quantum-2 switches top out at NDR 400 Gb/s. NVIDIA's Quantum-X800 platform (Quantum-X800 switches, ConnectX-8/ConnectX-9 SuperNICs, LinkX interconnects) is the end-to-end 800 Gb/s InfiniBand generation, with SHARP v4, adaptive routing and telemetry-based congestion control. NVIDIA recommends it for new large-scale AI deployments.",
   "whyWrong": {
    "0": "Spectrum-XGS joins distant data centers over Ethernet (scale-across). It is not the InfiniBand fabric inside one cluster.",
    "2": "MetroX-3 XC extends InfiniBand up to about 40 km between sites. It does not form the main training fabric.",
    "3": "Skyway bridges InfiniBand to Ethernet networks such as Ethernet storage. It is not the GPU training fabric."
   },
   "lesson": "lessons/L08-3.html#quantum",
   "source": {
    "label": "NVIDIA Quantum-X800 InfiniBand Platform",
    "url": "https://www.nvidia.com/en-us/networking/products/infiniband/quantum-x800/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-066",
   "domain": "INF",
   "objective": "INF-9",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "NVIDIA Skyway is an InfiniBand-to-Ethernet gateway appliance connecting IB clusters to Ethernet storage and networks",
   "concept": "skyway-ib-ethernet-gateway",
   "stem": "An InfiniBand GPU cluster must read from a large existing Ethernet-based storage system and reach the company's Ethernet network. Which NVIDIA product is designed for this connection?",
   "options": [
    "NVIDIA MetroX-3 XC long-haul appliance",
    "NVIDIA Skyway gateway",
    "NVIDIA NVLink Switch",
    "NVIDIA Spectrum-X SuperNIC in each storage array"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's Skyway appliance is an IP gateway between InfiniBand and Ethernet, so InfiniBand compute clusters can reach Ethernet storage and networks and vice versa. Appliances can be added to scale capacity; current models offer eight 400 Gb/s ports on each side.",
   "whyWrong": {
    "0": "MetroX extends InfiniBand to remote InfiniBand sites. It does not translate between InfiniBand and Ethernet.",
    "2": "NVLink Switch connects GPUs in a scale-up domain. It has no role in reaching Ethernet storage.",
    "3": "Spectrum-X SuperNICs are host adapters for Ethernet AI fabrics. They do not bridge an InfiniBand fabric to Ethernet."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Quantum InfiniBand Switches and Appliances",
    "url": "https://www.nvidia.com/en-us/networking/infiniband-switching/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-067",
   "domain": "INF",
   "objective": "INF-9",
   "secondary": [
    "INF-7"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "For 800 Gb/s per GPU on Spectrum-X, choose ConnectX-8 SuperNICs (800G) rather than BlueField-3 SuperNICs or ConnectX-7 (400G)",
   "concept": "supernic-for-800g-per-gpu",
   "stem": "A Spectrum-X Ethernet AI fabric is being built for HGX B300 servers, and each GPU should get 800 Gb/s of scale-out bandwidth. Which adapter is the best fit for the GPU-facing ports?",
   "options": [
    "NVIDIA ConnectX-8 SuperNIC",
    "NVIDIA BlueField-3 SuperNIC",
    "NVIDIA ConnectX-7 adapter",
    "NVIDIA BlueField-3 DPU"
   ],
   "answer": [
    0
   ],
   "explanation": "ConnectX-8 SuperNIC supports InfiniBand and Ethernet at up to 800 Gb/s with a built-in PCIe Gen6 switch. NVIDIA's HGX AI Factory pattern for Blackwell Ultra is 2-8-9-800 (800 Gb/s east-west per GPU). BlueField-3 and ConnectX-7 run at up to 400 Gb/s.",
   "whyWrong": {
    "1": "BlueField-3 SuperNICs reach up to 400 Gb/s, half the per-GPU bandwidth this design calls for.",
    "2": "ConnectX-7 tops out at 400 Gb/s. It suits earlier 400G designs, not 800G per GPU.",
    "3": "The DPU handles north-south infrastructure work at up to 400 Gb/s. GPU east-west traffic needs per-GPU SuperNICs."
   },
   "lesson": "lessons/L08-3.html#supernics",
   "source": {
    "label": "NVIDIA ConnectX-8 SuperNIC Datasheet",
    "url": "https://resources.nvidia.com/en-us-accelerated-networking-resource-library/connectx-datasheet-c"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-068",
   "domain": "INF",
   "objective": "INF-9",
   "secondary": [
    "EAK-8"
   ],
   "difficulty": "hard",
   "type": "trap",
   "tests": "NVLink 5's 1.8 TB/s (bidirectional, bytes) dwarfs an 800 Gb/s (bits) NIC; Gb/s vs TB/s unit trap",
   "concept": "nvlink5-vs-nic-units",
   "stem": "A slide says each Blackwell GPU has 1.8 TB/s of NVLink bandwidth and an 800 Gb/s SuperNIC. A reader concludes: \"So the NIC gives almost half of NVLink's bandwidth.\" What is wrong?",
   "options": [
    "Nothing; 800 is close to half of 1,800, so the NIC delivers about 44% of NVLink",
    "The NIC is faster, because Gb/s figures are always quoted per direction and TB/s figures are not",
    "They are equal, because NVLink and the NIC share the same physical links",
    "Units: 800 Gb/s is only 100 GB/s, so NVLink is about nine times faster per direction"
   ],
   "answer": [
    3
   ],
   "explanation": "Fifth-generation NVLink gives each Blackwell GPU 1.8 TB/s of bidirectional bandwidth, about 14x PCIe Gen5. An 800 Gb/s NIC moves 100 GB/s. The ratio (about 9x per direction) is why NVIDIA keeps the most communication-heavy parallelism inside the NVLink domain.",
   "whyWrong": {
    "0": "This compares gigabits with terabytes. Bits must be divided by 8 before comparing with bytes.",
    "1": "Even comparing per direction, 100 GB/s from the NIC is far below the 900 GB/s NVLink gives each way.",
    "2": "NVLink is a separate scale-up interconnect. The SuperNIC carries scale-out traffic over the network."
   },
   "lesson": "lessons/L07-3.html#ring",
   "source": {
    "label": "NVIDIA Technical Blog: GB200 NVL72 Delivers Trillion-Parameter LLM Training and Real-Time Inference",
    "url": "https://developer.nvidia.com/blog/nvidia-gb200-nvl72-delivers-trillion-parameter-llm-training-and-real-time-inference/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-069",
   "domain": "INF",
   "objective": "INF-9",
   "difficulty": "hard",
   "type": "trap",
   "tests": "MetroX-3 XC extends InfiniBand up to about 40 km between sites; Spectrum-XGS is the Ethernet scale-across option",
   "concept": "metrox-long-haul-infiniband",
   "stem": "Two InfiniBand data centers about 30 km apart want native RDMA between them for disaster recovery and to pool compute. A colleague proposes Spectrum-XGS. Which NVIDIA option fits these InfiniBand sites?",
   "options": [
    "NVIDIA Spectrum-XGS, since it joins distant data centers",
    "NVIDIA NVLink Fusion, to stretch the NVLink domain between the buildings",
    "NVIDIA MetroX-3 XC long-haul InfiniBand",
    "NVIDIA Skyway, to turn the InfiniBand traffic into Ethernet for the long link"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's MetroX-3 XC long-haul system extends Quantum InfiniBand up to 40 km with native RDMA and In-Network Computing, and encrypted links over DWDM, for disaster recovery and combining remote compute. Spectrum-XGS is the Ethernet answer for joining distant AI data centers.",
   "whyWrong": {
    "0": "Spectrum-XGS does scale-across for Ethernet (Spectrum-X) fabrics. These sites run InfiniBand, which MetroX extends natively.",
    "1": "NVLink Fusion lets custom CPUs or accelerators join NVLink scale-up. It does not span data centers.",
    "3": "Skyway bridges InfiniBand and Ethernet locally. It is not a long-haul RDMA extension between two InfiniBand sites."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Quantum InfiniBand Switches and Appliances (MetroX-3 XC)",
    "url": "https://www.nvidia.com/en-sg/networking/infiniband-long-haul-systems/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-070",
   "domain": "INF",
   "objective": "INF-9",
   "difficulty": "medium",
   "type": "compare",
   "tests": "Vera Rubin NVL72 keeps a 72-GPU NVLink domain but NVLink 6 doubles per-GPU bandwidth to 3.6 TB/s (vs 1.8 TB/s NVLink 5)",
   "concept": "nvlink6-vera-rubin",
   "stem": "A buyer comparing rack-scale systems asks how the scale-up network of Vera Rubin NVL72 relates to that of GB200 NVL72. Which answer is right?",
   "options": [
    "Vera Rubin NVL72 replaces NVLink inside the rack with InfiniBand",
    "Both are 72-GPU domains; NVLink 6 doubles per-GPU bandwidth to 3.6 TB/s",
    "GB200 NVL72 has 144 GPUs per domain, while Vera Rubin NVL72 drops to 72",
    "Both connect GPUs over PCIe Gen6 and use NVLink only to reach the CPUs"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's Vera Rubin platform pairs Rubin GPUs with an NVLink 6 switch delivering 3.6 TB/s of GPU-to-GPU bandwidth. A Vera Rubin NVL72 rack has 18 compute trays (2 Vera CPUs + 4 Rubin GPUs each) and 9 NVLink 6 switch trays. GB200 NVL72 uses fifth-generation NVLink at 1.8 TB/s per GPU.",
   "whyWrong": {
    "0": "Vera Rubin NVL72 still uses NVLink switch trays (NVLink 6) inside the rack. InfiniBand or Ethernet stays for scale-out.",
    "2": "Both are 72-GPU NVLink domains, as the NVL72 name says.",
    "3": "GPU-to-GPU traffic in both racks runs over NVLink through NVLink switch trays, not PCIe."
   },
   "lesson": "lessons/L08-3.html#since",
   "source": {
    "label": "NVIDIA Technical Blog: Inside the NVIDIA Vera Rubin Platform",
    "url": "https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-071",
   "domain": "INF",
   "objective": "INF-9",
   "difficulty": "hard",
   "type": "multi",
   "tests": "Spectrum-X Ethernet AI fabrics use Spectrum-X switches with SuperNICs (ConnectX-8 supports IB and Ethernet; BlueField-3 SuperNIC); Quantum-X800 and NVLink Switch are not Ethernet",
   "concept": "spectrum-x-fabric-building-blocks",
   "stem": "A team is building an Ethernet (Spectrum-X) AI fabric. Which NVIDIA products can be part of it? Select all that apply.",
   "options": [
    "ConnectX-8 SuperNICs, which support both InfiniBand and Ethernet",
    "NVLink Switch trays from an NVL72 rack",
    "Quantum-X800 InfiniBand switches",
    "Spectrum-X Ethernet switches",
    "BlueField-3 SuperNICs"
   ],
   "answer": [
    0,
    3,
    4
   ],
   "explanation": "Spectrum-X pairs Spectrum-X Ethernet switches with NVIDIA SuperNICs (BlueField-3 or ConnectX-8, with ConnectX-9 on newer platforms) to deliver 1.6x the AI networking performance of off-the-shelf Ethernet. ConnectX-8 supports both InfiniBand and Ethernet, while Quantum switches are InfiniBand-only.",
   "whyWrong": {
    "1": "NVLink Switch handles scale-up inside the NVLink domain. It is not an Ethernet scale-out switch.",
    "2": "Quantum-X800 switches are InfiniBand. They form InfiniBand fabrics, not Spectrum-X Ethernet."
   },
   "lesson": "lessons/L08-3.html#spectrum-x",
   "source": {
    "label": "NVIDIA Spectrum-X Ethernet Platform Datasheet",
    "url": "https://resources.nvidia.com/en-us-accelerated-networking-resource-library/networking-ethernet-1"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-072",
   "domain": "INF",
   "objective": "INF-9",
   "difficulty": "medium",
   "type": "multi",
   "tests": "Vera Rubin platform networking chips: ConnectX-9 SuperNIC (scale-out), Spectrum-6 Ethernet switch with co-packaged optics, NVLink 6 switch (scale-up)",
   "concept": "vera-rubin-networking-chips",
   "stem": "NVIDIA's Vera Rubin platform brought new networking silicon along with its CPU and GPU. Which of these are part of that platform? Select all that apply.",
   "options": [
    "Spectrum-6 Ethernet switches that use co-packaged optics",
    "NVLink 6 switches for the rack's scale-up domain",
    "Quantum-2 NDR switches as the only scale-out choice",
    "ConnectX-6 adapters as the GPUs' scale-out NICs",
    "ConnectX-9 SuperNICs for scale-out connectivity"
   ],
   "answer": [
    0,
    1,
    4
   ],
   "explanation": "NVIDIA describes Vera Rubin as six new chips working as one system: the Vera CPU, the Rubin GPU, the NVLink 6 switch (3.6 TB/s GPU-to-GPU), ConnectX-9 SuperNICs for scale-out, BlueField-4 DPUs for infrastructure offload, and Spectrum-6 Ethernet switches with co-packaged optics.",
   "whyWrong": {
    "2": "Quantum-2 NDR is an earlier 400 Gb/s generation. Rubin-based SuperPODs use Quantum-X800 InfiniBand or Spectrum-X Ethernet.",
    "3": "ConnectX-6 is an older generation (up to 200 Gb/s). Vera Rubin uses ConnectX-9 SuperNICs for scale-out."
   },
   "lesson": "lessons/L08-3.html#since",
   "source": {
    "label": "NVIDIA Technical Blog: Inside the NVIDIA Vera Rubin Platform",
    "url": "https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-073",
   "domain": "INF",
   "objective": "INF-10",
   "secondary": [
    "INF-8"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "BlueField DPUs enforce micro-segmentation/distributed firewall in a trust domain separate from the host, at line rate",
   "concept": "dpu-distributed-firewall",
   "stem": "A bank wants a firewall and micro-segmentation on every server for east-west traffic. Policy must keep working even if an attacker gains root on a host, and must not use host CPU cores. Which design fits?",
   "options": [
    "Run them on BlueField DPUs, isolated from the host OS",
    "Install a software firewall agent on each host operating system",
    "Rely on one perimeter firewall at the data center edge",
    "Turn on GPU confidential computing, which also filters network traffic"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA describes BlueField as a zero-trust platform: the DPU applies encryption, access controls and micro-segmentation on every host, running security agents in a trust domain separate from the host so enforcement continues even if the host is compromised, while offloading the work from host CPUs. NVIDIA has also shown distributed firewalls on BlueField-3 with the DOCA IPsec library.",
   "whyWrong": {
    "1": "A root attacker on the host can disable a host agent, and the agent uses host CPU cores.",
    "2": "An edge firewall sees north-south traffic but not server-to-server east-west traffic inside the data center.",
    "3": "Confidential computing protects data in use on the GPU. It is not a network firewall."
   },
   "lesson": "lessons/L07-4.html#use-cases",
   "source": {
    "label": "NVIDIA Technical Blog: BlueField DPU as a Platform for Zero Trust Security with DOCA 1.2",
    "url": "https://developer.nvidia.com/blog/nvidia-introduces-bluefield-dpu-as-a-platform-for-zero-trust-security-with-doca-1-2/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-074",
   "domain": "INF",
   "objective": "INF-10",
   "secondary": [
    "INF-5"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "tests": "DOCA SNAP on BlueField presents networked storage to the host as a local NVMe (or virtio-blk) drive using standard drivers",
   "concept": "bluefield-snap-nvme-emulation",
   "stem": "A cloud provider wants bare-metal tenants to see network-backed volumes as ordinary local NVMe drives, with no special storage software on the tenant's operating system. Which BlueField capability does this?",
   "options": [
    "GPUDirect Storage, which installs a virtual disk in the tenant's OS",
    "NVIDIA UFM, which exports InfiniBand switches as block devices",
    "NIC mode on the BlueField card, which adds NVMe drives to the host",
    "DOCA SNAP NVMe emulation"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA DOCA SNAP services on BlueField present networked storage as local block (NVMe or virtio-blk) or file-system devices, emulating a drive on the PCIe bus. The host OS or hypervisor uses its standard driver, unaware the data comes over a fabric from remote storage.",
   "whyWrong": {
    "0": "GDS gives GPUs a direct path to storage. It does not present emulated drives to a host OS.",
    "1": "UFM manages InfiniBand fabrics. It does not present storage to hosts.",
    "2": "In NIC mode the Arm cores are off and the card acts as a plain ConnectX adapter, so no emulation runs."
   },
   "lesson": "lessons/L07-4.html#ucOut",
   "source": {
    "label": "NVIDIA DOCA SNAP Services",
    "url": "https://networking-docs.nvidia.com/doca/archive/3-5-0/doca-snap-services"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-075",
   "domain": "INF",
   "objective": "INF-10",
   "difficulty": "hard",
   "type": "scenario",
   "tests": "BlueField Astra (Vera Rubin NVL72): BlueField-4 DPUs control and monitor ConnectX-9 SuperNICs without the host, keeping the SuperNIC control plane away from tenants",
   "concept": "bluefield-astra",
   "stem": "An AI cloud on Vera Rubin NVL72 lets tenants use the east-west ConnectX-9 SuperNICs for AI traffic, but configuration and monitoring of those SuperNICs must stay out of tenants' reach, without depending on the host CPU. Which NVIDIA architecture addresses this?",
   "options": [
    "Running the SuperNICs in NIC mode so tenants manage them from the host",
    "Moving tenant AI traffic onto the BMC management network",
    "BlueField Astra, with BlueField-4 DPUs managing the SuperNICs",
    "Using InfiniBand partition keys inside the NVLink domain"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA BlueField Astra, introduced with BlueField-4 for Vera Rubin NVL72, links BlueField-4 DPUs directly to ConnectX-9 SuperNICs so the DPU can program, configure and monitor them without the host CPU. Tenants use the SuperNICs for AI data but have no access to their management functions, which stay isolated on the DPU.",
   "whyWrong": {
    "0": "That hands SuperNIC control to the host, the very thing the provider wants to avoid.",
    "1": "The BMC network is low-speed and not meant for AI data. Tenants still need the SuperNICs for bandwidth.",
    "3": "Partition keys isolate InfiniBand traffic. They do not put SuperNIC control under a separate DPU."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Technical Blog: Redefining Secure AI Infrastructure with NVIDIA BlueField Astra",
    "url": "https://developer.nvidia.com/blog/redefining-secure-ai-infrastructure-with-nvidia-bluefield-astra-for-nvidia-vera-rubin-nvl72/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-076",
   "domain": "INF",
   "objective": "INF-10",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "BlueField NIC mode (SuperNIC default): Arm cores off, acts as ConnectX; saves power and suits pure GPU-traffic roles",
   "concept": "bluefield-nic-mode",
   "stem": "A single-tenant research cluster uses BlueField-3 cards purely as GPU-facing network adapters. It needs no infrastructure services on the cards' Arm cores and wants the best efficiency. Which operating mode fits best?",
   "options": [
    "NIC mode, where the Arm cores stay off and the card works like a ConnectX adapter",
    "DPU mode with Zero Trust restrictions, which gives the highest raw network performance",
    "DPU mode, because the Arm cores speed up RDMA collectives",
    "Remove the cards and use the servers' onboard 1 GbE ports"
   ],
   "answer": [
    0
   ],
   "explanation": "BlueField supports NIC mode, DPU mode and DPU mode with Zero Trust. NIC mode is the default for BlueField SuperNIC SKUs: the Arm cores are inactive and the device acts as a ConnectX adapter. NVIDIA notes NIC mode on BlueField-3 saves power, improves device performance and reduces the host memory footprint.",
   "whyWrong": {
    "1": "Zero Trust mode adds host-isolation controls for multi-tenant security. It is not a performance mode, and this cluster needs no isolation.",
    "2": "RDMA runs in the adapter hardware. Turning on the Arm cores adds services this cluster doesn't need.",
    "3": "1 GbE is far too slow for GPU east-west traffic."
   },
   "lesson": "lessons/L08-3.html#bluefield3",
   "source": {
    "label": "NVIDIA BlueField Modes of Operation",
    "url": "https://docs.nvidia.com/doca/sdk/bluefield-modes-of-operation/index.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-077",
   "domain": "INF",
   "objective": "INF-10",
   "difficulty": "hard",
   "type": "trap",
   "tests": "BlueField-4 pairs a 64-core Grace CPU with ConnectX-9 at up to 800 Gb/s (about 6x BlueField-3 compute) for Vera Rubin AI factories",
   "concept": "bluefield-4",
   "stem": "Someone says: \"BlueField-4 is just BlueField-3 with a faster port.\" Which description is accurate?",
   "options": [
    "It keeps BlueField-3's Arm cores and 400 Gb/s port and only adds liquid cooling",
    "It is a GPU that replaces Rubin GPUs for inference",
    "It is an InfiniBand switch for the scale-out fabric",
    "It pairs a 64-core Grace CPU with 800 Gb/s ConnectX-9 networking"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA introduced BlueField-4 as part of the Vera Rubin platform: a 64-core Grace CPU, LPDDR5X memory, ConnectX-9 networking at up to 800 Gb/s, PCIe Gen6 and inline acceleration, with about 6x the compute of BlueField-3. It offloads, accelerates and isolates networking, storage, security and control-plane services.",
   "whyWrong": {
    "0": "BlueField-4 moves to a 64-core Grace CPU and doubles network bandwidth to 800 Gb/s.",
    "1": "BlueField-4 is a DPU for infrastructure work. AI compute stays on the GPUs.",
    "2": "BlueField-4 is a server-side DPU. Scale-out switching is done by Quantum or Spectrum switches."
   },
   "lesson": "lessons/L08-3.html#since",
   "source": {
    "label": "NVIDIA Technical Blog: Scaling Agentic AI Factories Through Extreme Co-Design with NVIDIA BlueField",
    "url": "https://developer.nvidia.com/blog/scaling-agentic-ai-factories-through-extreme-co-design-with-nvidia-bluefield/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-078",
   "domain": "INF",
   "objective": "INF-10",
   "difficulty": "medium",
   "type": "trap",
   "tests": "BlueField Zero Trust (restricted) mode prevents the host administrator from accessing or reconfiguring the DPU",
   "concept": "bluefield-zero-trust-mode",
   "stem": "A tenant on a bare-metal cloud has root on its server and says: \"With root, I can always reconfigure the BlueField DPU in my machine.\" When is this NOT true?",
   "options": [
    "Never; root on the host can always reach and reconfigure the DPU",
    "Only when the DPU runs in NIC mode",
    "When the DPU runs in Zero Trust (restricted) mode",
    "Only when the host has no GPU installed"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA documents three BlueField modes: NIC mode (host-trusted, Arm cores off), DPU mode (host-trusted, Arm cores run the data path), and DPU mode with Zero Trust, a restricted mode that prevents the host system administrator from accessing BlueField from the host side, which is what a provider needs for bare-metal tenants.",
   "whyWrong": {
    "0": "'Always' is the trap. Zero Trust mode exists precisely to stop host-side access.",
    "1": "In NIC mode the Arm cores are off and the card acts as a host-trusted adapter. That does not restrict the host.",
    "3": "The presence of a GPU has nothing to do with DPU access controls."
   },
   "lesson": "lessons/L07-4.html#infra-chip",
   "source": {
    "label": "NVIDIA DOCA Documentation: BlueField Modes of Operation",
    "url": "https://networking-docs.nvidia.com/doca/archive/3-2-3/bluefield-modes-of-operation"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-079",
   "domain": "INF",
   "objective": "INF-10",
   "difficulty": "medium",
   "type": "compare",
   "tests": "BlueField-3 Arm cores run a full OS and control services; the DPA is a multi-threaded RISC-V processor cluster for high-rate data-path work",
   "concept": "bluefield-arm-vs-dpa",
   "stem": "How do BlueField-3's Arm cores differ from its Data Path Accelerator (DPA)?",
   "options": [
    "The Arm cores handle packets, and the DPA runs the operating system",
    "Arm cores run the OS and services; the DPA handles data-path work",
    "Both are GPU Tensor Core blocks used to run AI inference on the DPU",
    "The DPA exists only in NIC mode, and the Arm cores only in Zero Trust mode"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's BlueField-3 datasheet lists up to 16 Arm Cortex-A78 cores (running Linux and DOCA services) plus a Programmable Datapath Accelerator with 16 cores and 256 threads. DOCA documentation describes the DPA as a cluster of multi-core, multi-thread RISC-V processors for data-path operations, used for example by SNAP.",
   "whyWrong": {
    "0": "This is reversed: the operating system runs on the Arm cores, and the DPA accelerates the data path.",
    "2": "Neither is a Tensor Core. BlueField offloads infrastructure tasks, not AI model execution.",
    "3": "Operating modes control whether the Arm subsystem is active. They do not swap which processors exist."
   },
   "lesson": "lessons/L07-4.html#baSeg",
   "source": {
    "label": "NVIDIA BlueField-3 DPU Datasheet",
    "url": "https://www.nvidia.com/content/dam/en-zz/Solutions/Data-Center/documents/datasheet-nvidia-bluefield-3-dpu.pdf"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DI-080",
   "domain": "INF",
   "objective": "INF-10",
   "difficulty": "hard",
   "type": "multi",
   "tests": "BlueField-3 hardware engines include inline IPsec/TLS/MACsec crypto, public key acceleration and PTP timing with a hardware clock",
   "concept": "bluefield3-hardware-engines",
   "stem": "Which hardware acceleration engines are built into BlueField-3? Select all that apply.",
   "options": [
    "An NVLink switch that connects GPUs in different servers",
    "Precision Time Protocol (PTP) support with an integrated hardware clock",
    "Inline IPsec, TLS and MACsec encryption for data in motion",
    "Public key acceleration for operations such as RSA and Diffie-Hellman",
    "Tensor Cores for running LLM inference on the DPU"
   ],
   "answer": [
    1,
    2,
    3
   ],
   "explanation": "NVIDIA's BlueField-3 documentation lists IPsec, TLS and MACsec data-in-motion encryption, AES-XTS data-at-rest encryption, public key acceleration, and an integrated hardware clock for PTP with sub-20 µs accuracy. These offload crypto and timing work from host CPUs.",
   "whyWrong": {
    "0": "NVLink switching lives in NVLink switch chips and trays, not in BlueField.",
    "4": "BlueField has no Tensor Cores. AI models run on GPUs."
   },
   "lesson": "lessons/L07-4.html#baSeg",
   "source": {
    "label": "NVIDIA BlueField-3 Networking Platform User Guide",
    "url": "https://docs.nvidia.com/nvidia-bluefield-3-networking-platform-user-guide-working.pdf"
   },
   "verified": "2026-12-15"
  }
 ]
};
