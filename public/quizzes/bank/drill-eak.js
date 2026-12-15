/* NCA-AIIO Master Study Hub: question bank drill-eak. Original questions; facts checked on NVIDIA sites 2026-12-15. */
window.QUIZ_BANK = {
 "id": "drill-eak",
 "title": "Drill: Essential AI Knowledge",
 "prefix": "DE",
 "description": "64 questions, 8 on each Essential AI Knowledge objective, including cross-objective scenarios.",
 "built": "2026-12-15",
 "questions": [
  {
   "id": "DE-001",
   "domain": "EAK",
   "objective": "EAK-1",
   "secondary": [
    "INF-8"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "GPUDirect RDMA lets the network adapter access GPU memory directly, removing host-memory staging for inter-node GPU traffic",
   "concept": "gpudirect-rdma",
   "stem": "Profiling a training cluster shows every gradient exchange between servers being staged through host system memory, which adds CPU overhead and latency. The nodes have NVIDIA ConnectX adapters on an RDMA-capable fabric. Which NVIDIA technology removes that extra hop?",
   "options": [
    "GPUDirect RDMA, letting the network adapter read and write GPU memory directly",
    "GPUDirect Storage, which moves data between NVMe storage and GPU memory",
    "NVLink, which links the GPUs inside each server at very high bandwidth over the baseboard",
    "Unified Memory, which gives the CPU and GPU a single shared address space"
   ],
   "answer": [
    0
   ],
   "explanation": "GPUDirect RDMA creates a direct peer-to-peer path between GPU memory and NVIDIA network adapters, so inter-node GPU traffic no longer has to be copied through system memory by the CPU. That lowers latency and CPU load for collectives such as all-reduce.",
   "whyWrong": {
    "1": "GPUDirect Storage covers the storage-to-GPU path. The problem here is GPU-to-GPU traffic between servers.",
    "2": "NVLink connects GPUs within a server or rack. It does not change how the network adapter reaches GPU memory across servers.",
    "3": "Unified Memory simplifies programming, but the data still bounces through host memory on its way to the network."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA GPUDirect",
    "url": "https://developer.nvidia.com/gpudirect"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-002",
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "hard",
   "type": "scenario",
   "tests": "The CUDA forward compatibility package lets newer CUDA builds run on an older driver on data center GPUs",
   "concept": "cuda-forward-compat",
   "stem": "A bank's change control will not allow a driver upgrade on its data center GPU cluster for another year. Developers need to run a new container built with a newer major CUDA release than that driver supports. What is the supported way to run it without upgrading the kernel-mode driver?",
   "options": [
    "Nothing is needed: a newer CUDA build always runs on any older driver",
    "Install the CUDA forward compatibility package on the data center GPUs",
    "Rebuild the container with an older CUDA release, the only supported option",
    "Swap the GPUs for GeForce cards, which accept any CUDA version"
   ],
   "answer": [
    1
   ],
   "explanation": "CUDA introduced a forward compatibility upgrade path in CUDA 10.0 for enterprises that do not want to requalify a new driver. Installing the cuda-compat package lets applications built with a newer toolkit run on an older base driver across major releases, on NVIDIA data center GPUs.",
   "whyWrong": {
    "0": "That direction is not automatic. Newer drivers run older CUDA builds; newer CUDA on an older driver needs minor-version or forward compatibility, within documented limits.",
    "2": "Rebuilding works but is not the only option. Forward compatibility exists so data centers can keep a qualified driver while adopting newer CUDA.",
    "3": "Changing hardware does not solve driver compatibility, and forward compatibility is documented for data center GPUs."
   },
   "lesson": "lessons/L05-1.html#stack",
   "source": {
    "label": "CUDA Compatibility: Forward Compatibility",
    "url": "https://docs.nvidia.com/deploy/cuda-compatibility/forward-compatibility.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-003",
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Regulated multi-year deployments choose an NVIDIA AI Enterprise Long-Term Support Branch (about 36 months of API stability) over a 9-month Production Branch",
   "concept": "aie-ltsb",
   "stem": "A medical-device maker must certify its AI inference software and needs the same framework APIs, with security fixes, for roughly three years. Which NVIDIA AI Enterprise release branch fits BEST?",
   "options": [
    "A Production Branch (PB), supported for 9 months with monthly fixes",
    "The Feature Branch, which receives the newest features in frequent releases",
    "Free NGC containers pinned to one version and patched in-house",
    "A Long-Term Support Branch (LTSB), with about 36 months of API stability"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA AI Enterprise ships software in three branch types. LTSBs target regulated or long-certification environments with about 36 months of API stability, and a new LTSB arrives about every 30 months. Production Branches are released every 6 months and supported for 9. Feature Branches carry the newest features.",
   "whyWrong": {
    "0": "PBs give API stability and monthly security fixes, but each is supported for only 9 months, too short for a multi-year certification.",
    "1": "Feature branches change often. They suit teams that want the latest features, not a frozen, certified API.",
    "2": "A pinned free container carries no NVIDIA support or patching commitment; the regulated case is exactly what LTSB is for."
   },
   "lesson": "lessons/L05-1.html#aieF",
   "source": {
    "label": "NVIDIA AI Enterprise Lifecycle Policy: Application Layer Software",
    "url": "https://docs.nvidia.com/ai-enterprise/lifecycle/latest/application-software.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-004",
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "medium",
   "type": "tradeoff",
   "tests": "NGC framework containers give tested, monthly-updated, identical GPU software environments on every node",
   "concept": "ngc-container-reproducible",
   "stem": "A team keeps losing days to mismatched CUDA, cuDNN and NCCL versions when it builds PyTorch environments by hand on each server. It wants a GPU-tuned, tested environment that every node can run identically. What is the MOST appropriate starting point?",
   "options": [
    "A pip install of the latest PyTorch wheel on each node's operating system",
    "A CPU-only PyTorch build, adding GPU support later once things are stable",
    "NVIDIA's optimized PyTorch container from the NGC catalog, released monthly",
    "Compiling PyTorch from source on every server for maximum control"
   ],
   "answer": [
    2
   ],
   "explanation": "The NGC catalog offers NVIDIA-optimized framework containers that are tested for correctness, performance, security and scalability, and the PyTorch container is released monthly with matching NVIDIA libraries. Running one image on every node removes version mismatches.",
   "whyWrong": {
    "0": "This is the manual approach that causes the drift; nothing guarantees each node ends up identical or tuned.",
    "1": "A CPU-only build ignores the GPUs and the CUDA libraries the team actually needs.",
    "3": "Building from source on each node adds work and more chances for drift, not a tested shared environment."
   },
   "lesson": "lessons/L05-1.html#ngc",
   "source": {
    "label": "NVIDIA Optimized Framework Containers FAQ",
    "url": "https://developer.nvidia.com/deep-learning-frameworks-faq"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-005",
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "medium",
   "type": "trap",
   "tests": "Newer NVIDIA drivers run apps built with older CUDA Toolkits (backward compatibility); forward compatibility is the reverse case",
   "concept": "cuda-backward-compat",
   "stem": "A server's NVIDIA driver was just upgraded to the newest branch. An engineer warns that an application built two years ago with an earlier CUDA Toolkit will now break, so the driver must be rolled back. What is the correct response?",
   "options": [
    "Roll back, because each CUDA Toolkit runs only on the exact driver it shipped with",
    "Recompile the application with the newest toolkit before it can run again",
    "No rollback: newer drivers run applications built with older CUDA Toolkits",
    "Install the forward compatibility package so the old build can run"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's CUDA compatibility rules make backward compatibility implicit: a newer driver works with applications compiled with an older toolkit, which is the simplest upgrade path. Minor-version and forward compatibility handle the reverse, running newer CUDA on an older driver.",
   "whyWrong": {
    "0": "CUDA is not locked to one driver. The driver API is backward compatible, so a newer driver keeps running older CUDA builds.",
    "1": "Recompiling may add features, but it is not required for the old build to run on a newer driver.",
    "3": "Forward compatibility covers the opposite case, newer CUDA on an older driver. Here the driver is the newer part."
   },
   "lesson": "lessons/L05-1.html#stack",
   "source": {
    "label": "CUDA Compatibility: Why CUDA Compatibility",
    "url": "https://docs.nvidia.com/deploy/cuda-compatibility/why-cuda-compatibility.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-006",
   "domain": "EAK",
   "objective": "EAK-1",
   "secondary": [
    "INF-4"
   ],
   "difficulty": "hard",
   "type": "trap",
   "tests": "NVIDIA AI Enterprise is a software platform that runs across cloud, data center and edge, not only on DGX",
   "concept": "aie-deploy-anywhere",
   "stem": "In a vendor review, a manager rules out NVIDIA AI Enterprise because it 'only runs on NVIDIA DGX systems in our own data center', yet the plan is to run partly on a public cloud and partly on partner servers. What is the accurate position?",
   "options": [
    "The manager is right: AI Enterprise is licensed only for on-premises DGX systems",
    "It runs only in the cloud, as a managed service operated by NVIDIA",
    "It runs anywhere, but only on CPUs when outside DGX systems",
    "It is software supported across cloud, data center and edge, not tied to DGX"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA describes AI Enterprise as a complete software platform for developing, deploying and managing AI across cloud, data center and edge. Its Application Layer delivers frameworks, NIM microservices and SDKs; its Infrastructure Layer delivers GPU drivers, Kubernetes operators and cluster tools, so it fits hybrid plans.",
   "whyWrong": {
    "0": "AI Enterprise is a software platform with application and infrastructure layers, designed for cloud, data center and edge environments.",
    "1": "That describes a managed offering such as DGX Cloud. AI Enterprise is software customers deploy on infrastructure they choose.",
    "2": "No such limit exists; the platform supplies GPU drivers, operators and accelerated frameworks for NVIDIA GPU systems wherever they run."
   },
   "lesson": "lessons/L05-1.html#aie",
   "source": {
    "label": "NVIDIA AI Enterprise documentation",
    "url": "https://docs.nvidia.com/ai-enterprise/index.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-007",
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "medium",
   "type": "compare",
   "tests": "TensorRT is the general inference compiler/runtime; TensorRT-LLM builds on it with LLM-specific optimizations",
   "concept": "tensorrt-vs-tensorrt-llm",
   "stem": "How does TensorRT-LLM relate to TensorRT?",
   "options": [
    "TensorRT-LLM replaced TensorRT, which NVIDIA no longer offers",
    "It builds on TensorRT, adding LLM features such as in-flight batching",
    "TensorRT is for training models, while TensorRT-LLM is for serving them",
    "They are unrelated products that only share part of a brand name"
   ],
   "answer": [
    1
   ],
   "explanation": "TensorRT is NVIDIA's general-purpose AI compiler and inference runtime. TensorRT-LLM is an open-source library built on top of it that adds optimizations specific to large language models, such as in-flight batching and custom attention.",
   "whyWrong": {
    "0": "Both are current parts of the TensorRT ecosystem; TensorRT remains the general-purpose inference compiler and runtime.",
    "2": "Both are inference tools. Neither one trains models.",
    "3": "They are directly related: TensorRT-LLM uses the TensorRT compiler underneath."
   },
   "lesson": "lessons/L05-1.html#cudax",
   "source": {
    "label": "NVIDIA TensorRT: Get Started",
    "url": "https://developer.nvidia.com/tensorrt-getting-started"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-008",
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "hard",
   "type": "multi",
   "tests": "A NIM container bundles an optimized inference engine, industry-standard APIs and runtime dependencies, not host drivers or customer data",
   "concept": "nim-anatomy",
   "stem": "A platform team is evaluating NVIDIA NIM for self-hosted inference. Which items come prepackaged inside a NIM container? Select all that apply.",
   "options": [
    "The GPU driver and a Kubernetes cluster for the host",
    "The runtime dependencies the model needs",
    "Industry-standard APIs that applications can call",
    "An inference engine optimized for the model, for example TensorRT-LLM or vLLM",
    "Your organization's training data for fine-tuning"
   ],
   "answer": [
    1,
    2,
    3
   ],
   "explanation": "NIM microservices package optimized inference engines, industry-standard APIs and runtime dependencies, together with the model, in enterprise-grade containers. A model can then be deployed with a single command on NVIDIA-accelerated infrastructure in cloud, data center, workstation or edge.",
   "whyWrong": {
    "0": "The host still needs its own GPU driver and platform, for example managed by the GPU Operator; a NIM runs on top of that.",
    "4": "NIM is for inference and does not ship your data. Customization data comes from you, for example through NeMo."
   },
   "lesson": "lessons/L03-1.html#platform",
   "source": {
    "label": "NVIDIA NIM Microservices",
    "url": "https://www.nvidia.com/en-us/ai-data-science/products/nim-microservices/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-009",
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "hard",
   "type": "scenario",
   "tests": "In-flight batching replaces finished requests mid-batch so LLM serving slots do not sit idle",
   "concept": "in-flight-batching",
   "stem": "A chatbot service groups LLM requests into fixed batches. Short answers finish quickly, but their slots sit idle until the longest answer in the batch completes, so GPU utilization is poor. Which serving technique addresses this directly?",
   "options": [
    "In-flight batching: finished requests leave and new ones join mid-batch",
    "A larger static batch size, so that many more requests share each GPU batch",
    "Switching the model from FP16 to FP32 for more precise outputs",
    "Adding data parallelism across more training GPUs"
   ],
   "answer": [
    0
   ],
   "explanation": "With static batching, every request waits for the longest one. In-flight (continuous) batching, as in TensorRT-LLM, evicts finished sequences and starts new requests while others are still generating, which keeps the GPU busy and raises throughput.",
   "whyWrong": {
    "1": "Bigger static batches make the waiting worse, because every slot still waits for the slowest request.",
    "2": "Higher precision slows inference and uses more memory; it does nothing about idle slots.",
    "3": "Data parallelism is a training technique; this problem is about scheduling requests at serving time."
   },
   "lesson": "lessons/L02-1.html#train-infer",
   "source": {
    "label": "NVIDIA Technical Blog: TensorRT-LLM Supercharges LLM Inference on H100 GPUs",
    "url": "https://developer.nvidia.com/blog/nvidia-tensorrt-llm-supercharges-large-language-model-inference-on-nvidia-h100-gpus/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-010",
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "hard",
   "type": "scenario",
   "tests": "Speculative decoding cuts per-user latency: a draft proposes several tokens and the target model verifies them in parallel",
   "concept": "speculative-decoding",
   "stem": "A coding assistant runs a large LLM at low to moderate load, and users complain that tokens stream slowly. The team wants faster generation without changing what the model outputs. Which technique fits?",
   "options": [
    "Pruning half of the model's layers so each token costs less",
    "Training the model longer so it answers in fewer words",
    "Larger static batches, so that more users are served by each forward pass",
    "Speculative decoding: a draft proposes tokens the big model verifies"
   ],
   "answer": [
    3
   ],
   "explanation": "Decoding normally yields one token per forward pass of the large model. Speculative decoding lets a small draft model or draft head propose several tokens, which the target model verifies in parallel; accepted tokens come out several at a time, cutting latency while keeping the target model's output quality.",
   "whyWrong": {
    "0": "Pruning changes the model and can change its answers; the goal was faster generation with the same outputs.",
    "1": "Retraining changes the outputs and takes weeks; it is not a serving-time speed-up.",
    "2": "Bigger batches raise total throughput but usually make each user's stream slower, not faster."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Technical Blog: An Introduction to Speculative Decoding",
    "url": "https://developer.nvidia.com/blog/an-introduction-to-speculative-decoding-for-reducing-latency-in-ai-inference/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-011",
   "domain": "EAK",
   "objective": "EAK-2",
   "secondary": [
    "INF-2"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "tests": "When weights fit on one GPU but weights+gradients+optimizer states do not, fully sharded data parallelism (FSDP) shards those states across GPUs",
   "concept": "fsdp-sharding",
   "stem": "A team fine-tunes all weights of a 13B-parameter model on an 8-GPU server. The weights alone fit in one GPU's memory, but adding the gradients and Adam optimizer states does not, so plain data parallelism runs out of memory on every GPU. Which approach addresses this most directly?",
   "options": [
    "Plain data parallelism with a full copy of every training state on each GPU",
    "Serving the model with in-flight batching to free up GPU memory",
    "Fully sharded data parallelism (FSDP), splitting weights, gradients and optimizer states",
    "Training in FP64 so the optimizer states stay numerically stable"
   ],
   "answer": [
    2
   ],
   "explanation": "Training needs far more memory than serving: besides the weights it holds gradients, optimizer states and activations. Traditional data parallelism keeps a full copy of parameters, gradients and optimizer states on every GPU; fully sharded data parallelism (FSDP) shards all of these across the data-parallel GPUs, so each GPU stores only a slice.",
   "whyWrong": {
    "0": "That is exactly the setup that runs out of memory: each GPU would still hold all gradients and optimizer states.",
    "1": "In-flight batching is an inference scheduling technique; it does not reduce training memory.",
    "3": "FP64 doubles memory use compared with FP32, which makes the shortage worse."
   },
   "lesson": "lessons/L02-1.html#dl-training",
   "source": {
    "label": "NeMo Framework User Guide: Fully Sharded Data Parallel (FSDP)",
    "url": "https://docs.nvidia.com/nemo-framework/user-guide/24.07/llms/gpt/fsdp.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-012",
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "medium",
   "type": "tradeoff",
   "tests": "Mixed precision (16-bit compute, FP32 master weights, loss scaling) speeds training and saves memory without losing accuracy",
   "concept": "mixed-precision-training",
   "stem": "A team trains in full FP32 on Tensor Core GPUs and wants faster training and room for larger batches, without losing final accuracy. What is the BEST change?",
   "options": [
    "Mixed precision: 16-bit math, FP32 master weights, loss scaling",
    "Switch everything to FP64 so rounding errors cannot affect accuracy",
    "Quantize the weights to INT4 before training starts",
    "Stay in FP32 and halve the batch size to save memory"
   ],
   "answer": [
    0
   ],
   "explanation": "Mixed-precision training runs compute-heavy operations in FP16 or BF16 on Tensor Cores, keeps an FP32 master copy of the weights for precise updates, and scales the loss so small gradients do not vanish. It cuts memory use and speeds training while matching FP32 accuracy.",
   "whyWrong": {
    "1": "FP64 is slower and needs twice the memory of FP32. It serves scientific simulation, not faster training.",
    "2": "Very low integer precision is an inference compression step; training from INT4 weights would hurt accuracy.",
    "3": "That frees memory but slows training further, the opposite of the goal."
   },
   "lesson": "lessons/L02-1.html#precision",
   "source": {
    "label": "NVIDIA Docs: Train With Mixed Precision",
    "url": "https://docs.nvidia.com/deeplearning/performance/mixed-precision-training/index.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-013",
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Inference serving trades AI factory throughput (tokens/s per unit energy) against interactivity (tokens/s per user) on a Pareto frontier",
   "concept": "pareto-throughput-interactivity",
   "stem": "An AI provider serves one model on a fixed power budget. Pushing for maximum tokens per second per user makes replies feel instant, but total output falls. Which framing do NVIDIA's AI factory economics use for this decision?",
   "options": [
    "Always maximize per-user speed, because faster replies always earn more",
    "A Pareto frontier that trades total throughput against per-user interactivity",
    "Always maximize total throughput, because user experience does not affect revenue",
    "Use time to first token alone as the single deciding metric"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA plots throughput (tokens per second for a given amount of energy) against interactivity (tokens per second per user). The Pareto frontier shows the best achievable balance; operators pick a point that fits their service, and better hardware and software push the whole curve outward.",
   "whyWrong": {
    "0": "Faster per-user speed usually means fewer users served at once; the economics depend on the balance, not one extreme.",
    "2": "Replies that are too slow lose users; NVIDIA's framing explicitly balances both goals.",
    "3": "TTFT is only one latency measure; optimizing it alone can hurt throughput and cost."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Blog: How AI Factories Generate Revenue",
    "url": "https://blogs.nvidia.com/blog/revenue-potential-ai-factories/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-014",
   "domain": "EAK",
   "objective": "EAK-2",
   "secondary": [
    "EAK-8"
   ],
   "difficulty": "hard",
   "type": "trap",
   "tests": "AI training uses low or mixed precision (FP16/BF16/FP8); FP64 matters mainly for scientific HPC",
   "concept": "fp64-hpc-vs-ai-precision",
   "stem": "A procurement checklist for a deep learning training cluster ranks GPUs mainly by FP64 (double-precision) performance, 'because training needs the highest precision'. What is wrong with that reasoning?",
   "options": [
    "Nothing: neural network training needs FP64 to converge",
    "Ranking by FP64 is fine, since INT8 is the format used for training anyway",
    "Training uses lower precision (FP16, BF16, FP8); FP64 is mainly for HPC",
    "It is wrong only because FP64 performance is identical on every GPU"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA platforms offer FP64 and FP32 for high-precision scientific computing and simulation, and lower precisions such as FP16, BF16, FP8 and INT8 for AI training and inference. For a deep learning cluster, Tensor Core performance at those lower precisions is what matters.",
   "whyWrong": {
    "0": "Modern training uses mixed precision with 16-bit or 8-bit formats and FP32 only where needed; FP64 is not required.",
    "1": "INT8 is mainly an inference format. The real error is assuming training needs double precision.",
    "3": "FP64 throughput varies widely between GPUs; the issue is that it is the wrong metric for AI training."
   },
   "lesson": "lessons/L02-1.html#precision",
   "source": {
    "label": "NVIDIA HGX-2 data sheet (multi-precision computing)",
    "url": "https://images.nvidia.com/content/pdf/hgx2-datasheet.pdf"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-015",
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "hard",
   "type": "compare",
   "tests": "LLM prefill is compute-bound; decode is memory-bandwidth-bound",
   "concept": "prefill-compute-decode-memory",
   "stem": "How do the two phases of LLM inference differ in what limits their speed?",
   "options": [
    "Prefill is memory-bound, while decode is compute-bound",
    "Both phases are limited only by the network between servers",
    "Both phases are limited mainly by the host CPU's speed",
    "Prefill is mostly compute-bound; decode is mostly memory-bandwidth-bound"
   ],
   "answer": [
    3
   ],
   "explanation": "The prefill (context) phase ingests the full prompt at once and produces the first token, which is heavy matrix math, so it is compute-bound. The decode (generation) phase produces tokens one by one and is limited by memory bandwidth. That difference is why disaggregated serving can run the two phases on separately sized GPU pools.",
   "whyWrong": {
    "0": "This reverses them. Prefill processes the whole prompt in parallel; decode generates one token at a time, rereading weights and the KV cache.",
    "1": "Within a server the limits are GPU compute and memory bandwidth; the network matters only when work is split across nodes.",
    "2": "The heavy work runs on the GPU; the CPU is not the main limiter in either phase."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Glossary: What Is Disaggregated Serving?",
    "url": "https://www.nvidia.com/en-us/glossary/disaggregated-serving/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-016",
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "medium",
   "type": "multi",
   "tests": "Inference runs the forward pass on new data, splits into real-time and batch modes, and needs no optimizer state",
   "concept": "inference-workload-traits",
   "stem": "Which statements correctly describe inference compared with training? Select all that apply.",
   "options": [
    "Inference keeps optimizer states in memory, just as training does",
    "Inference applies a trained model to new data it has not seen",
    "Some inference is real-time and latency-sensitive; some is batch work that trades latency for throughput",
    "Inference runs the forward pass only; training adds backpropagation and weight updates",
    "Inference cannot run until the model is retrained on each new input"
   ],
   "answer": [
    1,
    2,
    3
   ],
   "explanation": "Training and inference both start with forward propagation, but only training goes on to compute errors and update weights. Inference applies the learned capability to new data, and deployments split into real-time, latency-sensitive services and high-batch jobs that trade latency for throughput.",
   "whyWrong": {
    "0": "Optimizer states exist to update weights during training. A deployed model's weights are fixed, so inference does not need them.",
    "4": "Inference uses the already trained model as is; retraining is a separate, occasional step."
   },
   "lesson": "lessons/L02-1.html#train-infer",
   "source": {
    "label": "NVIDIA AI Inference Platform technical overview",
    "url": "https://www.nvidia.com/content/dam/en-zz/Solutions/Data-Center/tesla-product-literature/t4-inference-print-update-inference-tech-overview-final.pdf"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-017",
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "Predicting a continuous labeled value (minutes) is supervised regression, not classification",
   "concept": "supervised-regression",
   "stem": "A logistics firm has three years of delivery records, each labeled with the actual delivery time in minutes. It wants a model that predicts the minutes for new orders. Which kind of machine learning task is this?",
   "options": [
    "Supervised learning, specifically classification",
    "Supervised learning, specifically regression",
    "Unsupervised clustering of the delivery records",
    "Reinforcement learning with a reward for each delivery"
   ],
   "answer": [
    1
   ],
   "explanation": "Labeled examples make this supervised learning. NVIDIA's glossary splits supervised learning into classification (which category an item belongs to) and regression (estimating a target value from feature variables, such as predicting sales). Minutes are a continuous number, so this is regression.",
   "whyWrong": {
    "0": "Classification predicts a category, such as late or on time. Predicting a number of minutes is regression.",
    "2": "Clustering groups unlabeled data; here every record carries the answer, and the goal is a numeric prediction.",
    "3": "No agent is acting in an environment for rewards; this is learning from labeled examples."
   },
   "lesson": "lessons/L02-1.html#realms",
   "source": {
    "label": "NVIDIA Glossary: Machine Learning",
    "url": "https://www.nvidia.com/en-eu/glossary/machine-learning/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-018",
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "hard",
   "type": "scenario",
   "tests": "Next-token prediction on unlabeled text is self-supervised learning",
   "concept": "self-supervised-pretraining",
   "stem": "A model is pretrained on billions of unlabeled web pages by repeatedly hiding the next word and learning to predict it. No person labels any of the data. How is this learning approach best described?",
   "options": [
    "Self-supervised learning, where the training signal comes from the data itself",
    "Supervised learning, because annotators labeled each next word",
    "Reinforcement learning, because the model is rewarded for each word",
    "Rule-based AI, because grammar rules were written into the model"
   ],
   "answer": [
    0
   ],
   "explanation": "Self-supervised learning learns without explicit labels by deriving its supervisory signal from the data, for example predicting a hidden part of the input from the rest. LLM pretraining is the classic case: the model learns to predict the next token across massive unlabeled datasets.",
   "whyWrong": {
    "1": "Nobody labeled the data; the target (the next word) is taken from the text itself.",
    "2": "There is no environment or reward signal; the model reduces prediction error on hidden text.",
    "3": "The model learns patterns statistically from data; no hand-written rules are involved."
   },
   "lesson": "lessons/L03-1.html#llm",
   "source": {
    "label": "NVIDIA NeMo docs: Self-Supervised Learning",
    "url": "https://docs.nvidia.com/nemo/speech/nightly/asr/ssl/intro.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-019",
   "domain": "EAK",
   "objective": "EAK-3",
   "secondary": [
    "EAK-7"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "A small labeled dataset calls for transfer learning (fine-tune a pretrained model) instead of training from scratch",
   "concept": "transfer-learning-small-data",
   "stem": "A factory has only 2,000 labeled photos of its specific product defects, far too few to train an accurate vision model from scratch. What is the most effective approach?",
   "options": [
    "Transfer learning: fine-tune a model pretrained on a large image set",
    "Train a brand-new network from random initial weights for many more epochs",
    "Switch to unsupervised clustering so that labels are not needed",
    "Wait until 100,000 labeled photos have been collected"
   ],
   "answer": [
    0
   ],
   "explanation": "Transfer learning reuses what a network learned on one task and applies it to another domain. Early layers that detect edges and shapes transfer well, so a pretrained model can be fine-tuned on a small dataset, saving data, time and compute. NVIDIA TAO is built around this approach for vision models.",
   "whyWrong": {
    "1": "With little data, a model trained from scratch tends to memorize the examples instead of generalizing; more epochs make that worse.",
    "2": "The factory needs a defect classifier and already has labels; clustering would ignore them and could not name defect types.",
    "3": "That could take months or years; transfer learning exists to avoid exactly this wait."
   },
   "lesson": "lessons/L03-1.html#customize",
   "source": {
    "label": "NVIDIA Blog: What Is Transfer Learning?",
    "url": "https://blogs.nvidia.com/blog/what-is-transfer-learning/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-020",
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Small structured/tabular datasets usually favor gradient-boosted trees (XGBoost) over deep learning",
   "concept": "tabular-small-data-classic-ml",
   "stem": "A credit team has 8,000 rows of structured customer data with 40 numeric and categorical columns and must predict default risk with explainable results. Which approach is usually the BEST first choice?",
   "options": [
    "A large transformer trained from scratch on the 8,000 rows",
    "A gradient-boosted decision tree model such as XGBoost",
    "A generative image model, after turning each row into a picture",
    "Unsupervised clustering, since the default labels are optional"
   ],
   "answer": [
    1
   ],
   "explanation": "For structured (tabular) data, gradient-boosted trees such as XGBoost are a strong, widely used default; NVIDIA notes XGBoost has won many structured-data competitions, and it can be GPU-accelerated. Deep learning shines on unstructured data such as images, audio and text.",
   "whyWrong": {
    "0": "Large deep models need far more data and compute; on small tabular data they rarely beat tree ensembles and are harder to explain.",
    "2": "Converting tables into images adds complexity with no benefit for structured data.",
    "3": "Default history is a label; the task is supervised prediction, not grouping."
   },
   "lesson": "lessons/L02-1.html#realms",
   "source": {
    "label": "NVIDIA Glossary: XGBoost",
    "url": "https://www.nvidia.com/en-us/glossary/xgboost/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-021",
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "medium",
   "type": "trap",
   "tests": "'Deep' in deep learning refers to the many layers of the neural network",
   "concept": "deep-means-layers",
   "stem": "In a workshop, a participant says the 'deep' in deep learning means the model understands the world more deeply than other kinds of AI. What does 'deep' actually refer to?",
   "options": [
    "The model's deeper understanding and reasoning ability",
    "The large number of rows in the training dataset",
    "Running on large, multi-rack data center hardware",
    "The many layers of the neural network"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA defines deep learning as a subset of machine learning that uses multi-layered artificial neural networks; the word 'deep' stands for the many layers used to recognize patterns in data.",
   "whyWrong": {
    "0": "This is the tempting misreading. The term describes the network's structure, not its understanding.",
    "1": "Dataset size matters, but it is not what the word names.",
    "2": "Hardware scale has nothing to do with the term."
   },
   "lesson": "lessons/L02-1.html#neurons",
   "source": {
    "label": "NVIDIA Glossary: Deep Learning",
    "url": "https://www.nvidia.com/en-us/glossary/deep-learning/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-022",
   "domain": "EAK",
   "objective": "EAK-3",
   "secondary": [
    "EAK-7"
   ],
   "difficulty": "hard",
   "type": "trap",
   "tests": "Very high training accuracy with low or rising validation loss signals overfitting",
   "concept": "overfitting-validation",
   "stem": "After fine-tuning, a model scores 99% on its training data but only 71% on a held-out validation set, and validation loss has started to rise. A colleague wants to ship it on the strength of the 99%. What is happening?",
   "options": [
    "Underfitting: the model is too simple to learn the training data",
    "The validation data is faulty, so 99% is the true accuracy",
    "Overfitting: the model memorized its training data and generalizes poorly",
    "Data drift in production, because the validation data is newer"
   ],
   "answer": [
    2
   ],
   "explanation": "Training loss heading toward zero while validation loss stays high or rises is the classic overfitting pattern: the model memorizes examples instead of learning general patterns. Holding out 10–20% of the data for validation reveals it; fixes include more varied data, augmentation, regularization such as weight decay, or stopping earlier.",
   "whyWrong": {
    "0": "Underfitting shows poor accuracy on the training data too; here training accuracy is very high.",
    "1": "A held-out set is the honest estimate of performance on new data; the gap is the warning sign.",
    "3": "Drift appears after deployment. This gap shows up before shipping, between training and validation."
   },
   "lesson": "lessons/L02-1.html#dl-training",
   "source": {
    "label": "NVIDIA NeMo Platform docs: Format Training Dataset",
    "url": "https://docs.nvidia.com/nemo/microservices/26.3.1/customizer/tutorials/format-training-dataset.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-023",
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "medium",
   "type": "compare",
   "tests": "Hyperparameters (learning rate, epochs, weight decay) are set before training; parameters (weights) are learned",
   "concept": "parameters-vs-hyperparameters",
   "stem": "Before a fine-tuning job, an engineer sets the learning rate, the number of epochs and the weight decay. How do these settings differ from the model's weights?",
   "options": [
    "They are parameters that the optimizer learns from the data",
    "They are hyperparameters set before training; weights are learned",
    "There is no difference: every number in a model is a hyperparameter",
    "They are serving settings that only matter after deployment"
   ],
   "answer": [
    1
   ],
   "explanation": "Hyperparameters such as learning rate, epochs and weight decay are configured before a training or fine-tuning job and control how it runs. Parameters, the weights and biases, are what training adjusts. NeMo's fine-tuning configuration exposes exactly these hyperparameters.",
   "whyWrong": {
    "0": "The optimizer learns the weights. Settings such as learning rate are chosen by people or by tuning tools.",
    "2": "Weights and training settings play different roles; mixing them up is a common exam trap.",
    "3": "Learning rate, epochs and weight decay control the training process, not inference."
   },
   "lesson": "lessons/L02-1.html#dl-training",
   "source": {
    "label": "NVIDIA NeMo Platform docs: Training Configuration",
    "url": "https://docs.nvidia.com/nemo/microservices/26.3.1/customizer/manage-customization-jobs/hyperparameters.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-024",
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "medium",
   "type": "multi",
   "tests": "Labeled spam filtering and sales regression are supervised; clustering, reward-driven learning and unlabeled anomaly detection are not",
   "concept": "supervised-examples",
   "stem": "Which of these are supervised learning tasks? Select all that apply.",
   "options": [
    "Grouping customers into segments when no segment labels exist",
    "Flagging spam using thousands of emails already marked as spam or not spam",
    "Predicting next month's sales from past months whose sales figures are known",
    "Spotting unusual logins in logs where no anomalies are labeled",
    "Teaching a robot arm by trial and error, with a reward for each successful grasp"
   ],
   "answer": [
    1,
    2
   ],
   "explanation": "Supervised learning learns from a labeled dataset, an answer key for each input. Spam filtering (classification) and sales prediction (regression) both rely on known labels. Clustering and unlabeled anomaly detection are unsupervised, and reward-driven trial and error is reinforcement learning.",
   "whyWrong": {
    "0": "With no labels, this is unsupervised clustering.",
    "3": "Without labeled anomalies, this is unsupervised anomaly detection.",
    "4": "Learning from rewards by trial and error is reinforcement learning."
   },
   "lesson": "lessons/L02-1.html#realms",
   "source": {
    "label": "NVIDIA Blog: Supervised, Unsupervised, Semi-Supervised and Reinforcement Learning",
    "url": "https://blogs.nvidia.com/blog/supervised-unsupervised-learning/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-025",
   "domain": "EAK",
   "objective": "EAK-4",
   "difficulty": "hard",
   "type": "scenario",
   "tests": "Predictable gains from more training data, parameters and compute are the pretraining scaling law",
   "concept": "pretraining-scaling-law",
   "stem": "A research lab trains a series of language models, each with more parameters, more data and more compute than the last, and sees accuracy improve in a predictable way. Which concept describes this?",
   "options": [
    "Test-time scaling: spending more compute on each query",
    "Moore's law: transistor counts doubling about every two years",
    "Overfitting: the larger models memorize their data",
    "Pretraining scaling: more data, parameters and compute"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA describes three AI scaling laws. The original, pretraining scaling, showed that increasing training data, parameter count and compute yields predictable improvements in intelligence and accuracy. Post-training and test-time scaling came later.",
   "whyWrong": {
    "0": "Test-time scaling adds compute at inference. This lab is changing the training runs themselves.",
    "1": "Moore's law concerns chips, not how model quality responds to data and compute.",
    "2": "Overfitting would hurt results on new data, but the lab sees steady improvement."
   },
   "lesson": "lessons/L04-1.html#trends",
   "source": {
    "label": "NVIDIA Blog: How Scaling Laws Drive Smarter, More Powerful AI",
    "url": "https://blogs.nvidia.com/blog/ai-scaling-laws/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-026",
   "domain": "EAK",
   "objective": "EAK-4",
   "secondary": [
    "EAK-2"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "Teacher-to-student knowledge distillation is a post-training technique that cuts serving cost",
   "concept": "post-training-distillation",
   "stem": "A company's 70B-parameter model is accurate but too expensive to serve. It trains an 8B model to imitate the 70B model's outputs, keeping much of the quality at a fraction of the serving cost. What is this technique, and which scaling law does it belong to?",
   "options": [
    "Knowledge distillation, a post-training technique",
    "Pretraining from scratch, under pretraining scaling",
    "Speculative decoding, under test-time scaling",
    "Data parallelism, a distributed training method"
   ],
   "answer": [
    0
   ],
   "explanation": "Knowledge distillation transfers knowledge from a large teacher model to a smaller student, producing a model that is cheaper and faster to serve. NVIDIA lists distillation, along with fine-tuning, pruning and quantization, under post-training scaling.",
   "whyWrong": {
    "1": "The smaller model learns from the larger teacher, not from a fresh pretraining run.",
    "2": "Speculative decoding speeds up serving of the same model; it does not create a separate smaller model.",
    "3": "Data parallelism spreads one training job across GPUs; it does not shrink the model."
   },
   "lesson": "lessons/L03-1.html#customize",
   "source": {
    "label": "NVIDIA Blog: How Scaling Laws Drive Smarter, More Powerful AI",
    "url": "https://blogs.nvidia.com/blog/ai-scaling-laws/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-027",
   "domain": "EAK",
   "objective": "EAK-4",
   "secondary": [
    "INF-3"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "In power-limited data centers, accelerated computing delivers more work per unit of energy than CPU-only servers",
   "concept": "perf-per-watt-power-limited",
   "stem": "A data center operator cannot get more grid power for years, yet AI and analytics demand keeps rising, and most workloads still run on CPU-only servers. What is the MOST effective way to deliver more work within the same power envelope?",
   "options": [
    "Buy more CPU-only servers and wait for faster CPUs each year",
    "Overclock the existing CPU servers for higher clock speeds",
    "Move parallel work to GPU-accelerated systems",
    "Lower the cooling set point so the servers run cooler"
   ],
   "answer": [
    2
   ],
   "explanation": "Accelerated computing uses GPU parallel processing to do more work in less time, so it consumes less energy than general-purpose CPU servers for the same job. For power-limited facilities, that efficiency is a key reason accelerated computing and AI adoption have grown together.",
   "whyWrong": {
    "0": "More servers need more power, which is the constraint, and CPU generational gains have slowed.",
    "1": "Overclocking raises power draw and heat for small gains.",
    "3": "Cooling changes do not increase the useful work done per watt of compute."
   },
   "lesson": "lessons/L04-1.html#moore",
   "source": {
    "label": "NVIDIA Blog: What Is Accelerated Computing?",
    "url": "https://blogs.nvidia.com/blog/what-is-accelerated-computing/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-028",
   "domain": "EAK",
   "objective": "EAK-4",
   "difficulty": "medium",
   "type": "tradeoff",
   "tests": "When real data is scarce, unsafe or sensitive, synthetic data generation (simulation or generative AI) is the best route",
   "concept": "synthetic-data",
   "stem": "A robotics startup needs millions of labeled images of rare warehouse accidents, which almost never happen and would be unsafe to stage. What is the BEST way to get training data?",
   "options": [
    "Wait several years to collect enough real accident footage",
    "Generate synthetic data with simulation or generative models",
    "Train only on normal operations and hope the model generalizes",
    "Stage real accidents in the warehouse and film them"
   ],
   "answer": [
    1
   ],
   "explanation": "Synthetic data generation creates text, images or video with computer simulation, generative AI or both. NVIDIA notes it is often used where real data is scarce, sensitive or hard to collect, which describes rare safety events, and the generated data can come with labels.",
   "whyWrong": {
    "0": "Rare events may never be captured in enough volume, so this delays the project indefinitely.",
    "2": "A model that never sees the rare cases is unlikely to recognize them.",
    "3": "This is unsafe and costly, the very problem synthetic data avoids."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Glossary: Synthetic Data Generation",
    "url": "https://www.nvidia.com/en-us/glossary/synthetic-data-generation/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-029",
   "domain": "EAK",
   "objective": "EAK-4",
   "difficulty": "hard",
   "type": "trap",
   "tests": "Moore's law has slowed: there are no automatic CPU speed-ups, so acceleration drives AI progress",
   "concept": "moores-law-no-free-gains",
   "stem": "An executive argues: 'We can skip GPUs. If we just wait, next-generation CPUs will make our AI workloads fast enough, as they always have.' What is the flaw?",
   "options": [
    "There is none: CPU single-thread performance still doubles every 18 months",
    "The flaw is cost: CPUs are faster but too expensive to buy",
    "Moore's law has slowed; CPUs no longer bring big automatic speed-ups",
    "CPUs are unable to run AI workloads at all"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA has long pointed out that with the end of Moore's law there are no automatic performance gains. Progress now comes from acceleration across the full stack, one of the main reasons GPUs drove the recent leap in AI.",
   "whyWrong": {
    "0": "This is the outdated assumption; CPU generation-on-generation gains have slowed sharply.",
    "1": "The core problem is performance and efficiency, not that CPUs are faster.",
    "3": "CPUs can run AI code; they are simply far slower than GPUs for parallel math."
   },
   "lesson": "lessons/L04-1.html#moore",
   "source": {
    "label": "NVIDIA Blog: Accelerated Computing Emerges as Booster Rocket to Age of Exascale",
    "url": "https://blogs.nvidia.com/blog/2018/06/26/accelerated-computing-exascale-isc/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-030",
   "domain": "EAK",
   "objective": "EAK-4",
   "difficulty": "medium",
   "type": "compare",
   "tests": "An AI factory is infrastructure optimized for the AI life cycle whose main product is intelligence measured in tokens",
   "concept": "ai-factory-vs-datacenter",
   "stem": "How does NVIDIA distinguish an 'AI factory' from a traditional data center?",
   "options": [
    "It is optimized to produce intelligence, measured in tokens",
    "An AI factory is any data center built in an industrial zone",
    "An AI factory is a robot assembly line run by AI software",
    "The two are identical; 'AI factory' is just a new label for a server room"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA defines an AI factory as computing infrastructure built to manage the whole AI life cycle, from data ingestion through training, fine-tuning and high-volume inference, whose main product is intelligence measured by token throughput. A traditional data center handles diverse, general-purpose workloads.",
   "whyWrong": {
    "1": "The term describes the purpose and optimization of the infrastructure, not its location.",
    "2": "Robotic plants may use AI, but 'AI factory' names the computing infrastructure that produces AI output.",
    "3": "NVIDIA contrasts them: traditional data centers run general-purpose work, AI factories are tuned for the AI life cycle."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Glossary: What Is an AI Factory?",
    "url": "https://www.nvidia.com/en-us/glossary/ai-factory/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-031",
   "domain": "EAK",
   "objective": "EAK-4",
   "difficulty": "medium",
   "type": "compare",
   "tests": "Software 1.0 is hand-written serial code on CPUs; Software 2.0 is neural networks learned from data on GPUs",
   "concept": "software-1-vs-2",
   "stem": "NVIDIA describes a shift from 'Software 1.0' to 'Software 2.0'. Which description matches?",
   "options": [
    "1.0 runs on premises; 2.0 runs only in the public cloud",
    "1.0 is open-source software; 2.0 is commercially licensed",
    "1.0 relied mainly on GPUs; 2.0 moved back to CPUs for better efficiency",
    "1.0: hand-written serial code on CPUs; 2.0: neural networks on GPUs"
   ],
   "answer": [
    3
   ],
   "explanation": "In NVIDIA's framing, for 60 years Software 1.0, serial code written by human programmers, ran on CPU-powered general-purpose computers. Machine learning, with neural networks running on GPUs, started the era of Software 2.0, in which behavior is learned from data. That shift moved computing demand toward GPUs.",
   "whyWrong": {
    "0": "The shift is about how software is created and what runs it, not where it is hosted.",
    "1": "Licensing has nothing to do with these terms.",
    "2": "This reverses the hardware shift."
   },
   "lesson": "lessons/L02-1.html#evolution",
   "source": {
    "label": "NVIDIA Blog: Physical AI Accelerated by Three NVIDIA Computers",
    "url": "https://blogs.nvidia.com/blog/three-computers-robotics/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-032",
   "domain": "EAK",
   "objective": "EAK-4",
   "difficulty": "hard",
   "type": "multi",
   "tests": "Downloadable pretrained models and ready-to-run optimized containers lowered the barrier for enterprise AI adoption",
   "concept": "adoption-barriers-lowered",
   "stem": "Which developments lowered the barrier for ordinary enterprises to adopt AI? Select all that apply.",
   "options": [
    "Pretrained models that teams can download and adapt instead of training from scratch",
    "AI models that no longer need any data to learn",
    "CPU clock speeds doubling every year again",
    "A rule that every company must train its own foundation model",
    "Ready-to-run, GPU-optimized framework containers from catalogs such as NGC"
   ],
   "answer": [
    0,
    4
   ],
   "explanation": "Building a model from scratch is costly, but pretrained models let others start from existing knowledge. NVIDIA's NGC catalog provides pretrained models, training scripts, optimized framework containers and inference engines, so teams begin from tested building blocks instead of assembling everything themselves.",
   "whyWrong": {
    "1": "Models still learn from data; what changed is that costly training can be done once and shared.",
    "2": "CPU gains have slowed; this is not what made AI accessible.",
    "3": "No such rule exists; reusing pretrained models is what lowered the barrier."
   },
   "lesson": "lessons/L03-1.html#foundation",
   "source": {
    "label": "NVIDIA Developer: Deep Learning Software (NGC catalog)",
    "url": "https://developer.nvidia.com/deep-learning-software"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-033",
   "domain": "EAK",
   "objective": "EAK-5",
   "secondary": [
    "EAK-7"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "Frequently changing private documents plus source citations call for RAG, not repeated fine-tuning",
   "concept": "rag-knowledge-assistant",
   "stem": "An insurer wants an assistant that answers staff questions from its policy manuals, which change every week, and shows which document each answer came from. Retraining a model weekly is too costly. Which approach fits?",
   "options": [
    "Retrieval-augmented generation (RAG) over the policy manuals",
    "Fine-tune the LLM every week on the updated manuals",
    "Use the base LLM alone and rely on what it learned in pretraining",
    "Build a computer-vision model that reads the manuals as images"
   ],
   "answer": [
    0
   ],
   "explanation": "RAG connects an external data source to an LLM: the query is encoded, similar content is retrieved and added to the model's context, and the answer is grounded in it. It brings in specialized, current knowledge without retraining, reduces hallucinations, and can cite or link its sources.",
   "whyWrong": {
    "1": "This is the costly retraining the insurer wants to avoid, and fine-tuning alone does not give source citations.",
    "2": "The model has never seen the insurer's private manuals and would hallucinate answers.",
    "3": "Vision alone does not answer questions; the need is retrieval plus generation."
   },
   "lesson": "lessons/L03-1.html#enterprise",
   "source": {
    "label": "NVIDIA Glossary: Retrieval-Augmented Generation",
    "url": "https://www.nvidia.com/en-us/glossary/retrieval-augmented-generation/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-034",
   "domain": "EAK",
   "objective": "EAK-5",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "Large-scale recommender pipelines (feature engineering, embedding-heavy training, serving) are accelerated end to end with NVIDIA Merlin",
   "concept": "recommender-merlin",
   "stem": "A video-streaming service retrains its 'what to watch next' model daily on terabytes of viewing logs with huge embedding tables. CPU-based feature engineering and training now take days. Which NVIDIA framework is built to accelerate this whole pipeline on GPUs?",
   "options": [
    "NVIDIA Metropolis, the vision AI and video analytics platform",
    "NVIDIA Riva, the speech AI platform",
    "NVIDIA Isaac Sim, the robotics simulator",
    "NVIDIA Merlin"
   ],
   "answer": [
    3
   ],
   "explanation": "Recommending what a user is likely to want next from past interactions is a recommender system. NVIDIA Merlin is an open-source framework for building high-performing recommender systems at scale, covering preprocessing and feature engineering, training (including large embedding tables), inference and deployment.",
   "whyWrong": {
    "0": "Metropolis analyzes video streams from cameras; it does not train recommenders from viewing logs.",
    "1": "Riva handles speech recognition and synthesis, not recommendations.",
    "2": "Isaac Sim simulates robots; it has nothing to do with ranking content for viewers."
   },
   "lesson": "lessons/L12-3.html#usecases",
   "source": {
    "label": "NVIDIA Merlin",
    "url": "https://developer.nvidia.com/merlin"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-035",
   "domain": "EAK",
   "objective": "EAK-5",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "AI coding assistants that suggest, explain and debug code are a key generative AI use case",
   "concept": "code-generation-assistant",
   "stem": "A software company wants to cut the time its developers spend on boilerplate code, searching documentation and tracing bugs. Which generative AI use case targets this?",
   "options": [
    "A recommender system that suggests which developers to hire",
    "An AI coding assistant that suggests, explains and debugs code",
    "A digital twin of the company's office building",
    "A fraud-detection model applied to developers' expense claims"
   ],
   "answer": [
    1
   ],
   "explanation": "Coding assistants, or copilots, are generative AI tools that can suggest, explain and debug code. NVIDIA notes they help experienced developers cut repetitive work and stay focused on complex tasks, and help newer coders learn faster.",
   "whyWrong": {
    "0": "That addresses hiring, not the time developers spend writing and fixing code.",
    "2": "Digital twins simulate physical spaces and processes, not software.",
    "3": "Fraud detection does not reduce time spent writing or debugging code."
   },
   "lesson": "lessons/L03-1.html#industries",
   "source": {
    "label": "NVIDIA RTX AI Garage: Coding Assistants",
    "url": "https://www.nvidia.com/en-us/geforce/news/gfecnt/20257/rtx-ai-garage-coding-assistants/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-036",
   "domain": "EAK",
   "objective": "EAK-5",
   "difficulty": "medium",
   "type": "tradeoff",
   "tests": "Equipment sensor data feeds predictive maintenance to anticipate failures before they happen",
   "concept": "predictive-maintenance",
   "stem": "A plant's machines carry vibration and temperature sensors. Management wants to stop unplanned downtime by fixing machines before they fail. Which AI use case is the BEST fit?",
   "options": [
    "A generative model that writes the maintenance manuals",
    "A recommender system for marketing spare parts",
    "Predictive maintenance using the sensor data",
    "Servicing every machine on a fixed schedule, without AI"
   ],
   "answer": [
    2
   ],
   "explanation": "Predictive maintenance uses sensor data to detect anomalies early and predict when a machine will fail, so teams can repair it before it breaks down. Running these models at the edge, near the sensors, keeps latency low.",
   "whyWrong": {
    "0": "Manuals do not predict when a specific machine will fail.",
    "1": "Marketing suggestions do not detect early signs of failure.",
    "3": "Fixed schedules ignore each machine's actual condition and can miss early failures or waste effort."
   },
   "lesson": "lessons/L01-1.html#factory",
   "source": {
    "label": "NVIDIA Technical Blog: Manufacturing the Future of AI with Edge Computing",
    "url": "https://developer.nvidia.com/blog/manufacturing-the-future-of-ai-with-edge-computing/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-037",
   "domain": "EAK",
   "objective": "EAK-5",
   "secondary": [
    "EAK-6"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Real-time anomaly detection across all security data maps to NVIDIA Morpheus (digital fingerprinting)",
   "concept": "morpheus-cyber",
   "stem": "A security team can inspect only a small sample of its network and login data with rule-based tools, and attacks that match no rule slip through. It wants to analyze all of the data in real time and flag unusual behavior by any user or machine. Which NVIDIA solution is the BEST fit?",
   "options": [
    "NVIDIA Merlin, the recommender systems framework",
    "NVIDIA Parabricks, for genomics sequencing analysis",
    "NVIDIA Omniverse, for 3D simulation and digital twins",
    "NVIDIA Morpheus, the GPU-accelerated cybersecurity AI framework"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA Morpheus is a GPU-accelerated cybersecurity AI framework that lets organizations analyze all of their data in real time. Its digital fingerprinting workflow uses unsupervised learning to model normal behavior for every user, service, account and machine and to flag anomalies that rules miss.",
   "whyWrong": {
    "0": "Merlin builds recommenders; it is not designed for security telemetry.",
    "1": "Parabricks accelerates genomics, which is unrelated to network security.",
    "2": "Omniverse builds digital twins and 3D workflows, not threat detection."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Technical Blog: Harnessing Data with AI to Boost Zero Trust Cyber Defense",
    "url": "https://developer.nvidia.com/blog/harnessing-data-with-ai-to-boost-zero-trust-cyber-defense/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-038",
   "domain": "EAK",
   "objective": "EAK-5",
   "difficulty": "hard",
   "type": "trap",
   "tests": "Text-only RAG ingestion misses information in tables and charts; multimodal extraction is needed",
   "concept": "document-ai-multimodal",
   "stem": "A bank builds a RAG assistant over thousands of PDF reports full of tables and charts. It indexes only the plain text, and answers about figures shown in the charts are often wrong. What is the most likely cause?",
   "options": [
    "The LLM is too small, so a larger LLM will fix the answers",
    "RAG cannot work on PDF documents at all",
    "Text-only indexing misses data held in tables and charts",
    "The GPUs are too slow, which causes the wrong answers"
   ],
   "answer": [
    2
   ],
   "explanation": "If a RAG system processes only surrounding text, it misses signals held in tables, charts and diagrams. NVIDIA's Enterprise RAG Blueprint uses NeMo Retriever to extract text, tables, charts and infographics for indexing, so answers can be grounded in that content.",
   "whyWrong": {
    "0": "A larger model cannot answer from content that was never retrieved; the chart data never reached its context.",
    "1": "RAG works on PDFs; the issue is what was extracted from them.",
    "3": "Speed affects latency, not whether the right facts are retrieved."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Technical Blog: 5 Essential Multimodal RAG Capabilities",
    "url": "https://developer.nvidia.com/blog/build-ai-ready-knowledge-systems-using-5-essential-multimodal-rag-capabilities/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-039",
   "domain": "EAK",
   "objective": "EAK-5",
   "difficulty": "hard",
   "type": "compare",
   "tests": "Physical AI perceives and acts in the physical world; agentic AI operates in digital environments",
   "concept": "physical-vs-agentic-ai",
   "stem": "How does NVIDIA distinguish physical AI from agentic AI?",
   "options": [
    "Physical AI acts in the real world; agentic AI acts in digital environments",
    "Physical AI runs on physical servers on site, while agentic AI runs only in the cloud",
    "They are the same thing marketed under two names",
    "Agentic AI controls robots, while physical AI writes reports"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA describes physical AI as end-to-end models that perceive, reason, interact with and navigate the physical world, as in robots and autonomous vehicles. Agentic AI, by contrast, operates in digital environments, planning and using tools to complete tasks.",
   "whyWrong": {
    "1": "The difference is where the AI acts, not where it is hosted.",
    "2": "NVIDIA explicitly contrasts the two.",
    "3": "This reverses them."
   },
   "lesson": "lessons/L01-1.html#three",
   "source": {
    "label": "NVIDIA Blog: Physical AI Accelerated by Three NVIDIA Computers",
    "url": "https://blogs.nvidia.com/blog/three-computers-robotics/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-040",
   "domain": "EAK",
   "objective": "EAK-5",
   "difficulty": "medium",
   "type": "multi",
   "tests": "Manufacturing AI use cases include visual quality inspection, robotic automation and factory digital twins",
   "concept": "manufacturing-ai-use-cases",
   "stem": "Which are established AI use cases in manufacturing? Select all that apply.",
   "options": [
    "Factory digital twins used to plan layouts and test changes virtually",
    "Robots that automate assembly and material handling",
    "Software-defined 5G radio signal processing",
    "Secondary analysis of genome sequencing data",
    "Quality inspection of products with computer vision"
   ],
   "answer": [
    0,
    1,
    4
   ],
   "explanation": "NVIDIA lists automation and robotics, quality inspection and testing, and predictive maintenance on the factory floor, along with industrial digital twins for planning layouts and testing changes before they are made. Genomics and 5G RAN belong to other industries.",
   "whyWrong": {
    "2": "That is a telecom (AI-RAN) workload.",
    "3": "That is a healthcare and life sciences workload."
   },
   "lesson": "lessons/L01-1.html#factory",
   "source": {
    "label": "NVIDIA: AI in Manufacturing",
    "url": "https://www.nvidia.com/en-us/industries/manufacturing/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-041",
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "AI weather and climate forecasting and visualization maps to NVIDIA Earth-2",
   "concept": "earth-2",
   "stem": "A national weather agency wants AI models that produce high-resolution forecasts far faster than traditional physics simulations, plus tools to visualize the results. Which NVIDIA platform is designed for this?",
   "options": [
    "NVIDIA Isaac Sim",
    "NVIDIA Earth-2",
    "NVIDIA Merlin",
    "NVIDIA Holoscan"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA Earth-2 is a climate digital twin platform for high-resolution weather simulation, visualization and prediction. It is an open family of models, libraries and frameworks that moves forecasting from resource-intensive physics models toward an end-to-end AI pipeline.",
   "whyWrong": {
    "0": "Isaac Sim simulates robots and their sensors, not the atmosphere.",
    "2": "Merlin is a framework for recommender systems.",
    "3": "Holoscan processes real-time sensor streams for devices such as medical instruments."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Earth-2",
    "url": "https://www.nvidia.com/en-us/high-performance-computing/earth-2/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-042",
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "Interactive digital humans (speech plus facial animation) map to NVIDIA ACE, with Riva speech and Audio2Face",
   "concept": "ace-digital-humans",
   "stem": "A telehealth company wants a lifelike on-screen avatar that listens to patients, answers in natural speech and moves its face in sync with its words. Which NVIDIA suite provides these digital human building blocks?",
   "options": [
    "NVIDIA Earth-2",
    "NVIDIA cuOpt",
    "NVIDIA ACE, using Riva speech AI and Audio2Face facial animation",
    "NVIDIA DOCA"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA ACE (Avatar Cloud Engine) is a suite of digital human technologies: Riva handles speech recognition and text-to-speech, Audio2Face generates facial animation from audio, and a language model drives the conversation. Companies in customer service, gaming and healthcare use it to build interactive avatars.",
   "whyWrong": {
    "0": "Earth-2 is a weather and climate platform.",
    "1": "cuOpt solves optimization problems such as vehicle routing.",
    "3": "DOCA is the software framework for BlueField DPUs."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Newsroom: Digital Human Technologies Bring AI Characters to Life",
    "url": "https://nvidianews.nvidia.com/news/nvidia-digital-human-technologies-bring-ai-characters-to-life-6900750"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-043",
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "hard",
   "type": "scenario",
   "tests": "Software-defined 5G/6G RAN sharing GPUs with AI workloads (AI-RAN) maps to NVIDIA AI Aerial",
   "concept": "ai-aerial-telco",
   "stem": "A mobile operator wants to run its 5G radio access network as software on GPU servers and use the same infrastructure for AI inference, on a path toward 6G. Which NVIDIA platform targets this?",
   "options": [
    "NVIDIA Spectrum-X, the Ethernet platform for AI data centers",
    "NVIDIA AI Aerial, for software-defined, AI-native radio access networks",
    "NVIDIA DRIVE, the autonomous vehicle platform",
    "NVIDIA Morpheus, the cybersecurity AI framework"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA AI Aerial is a suite of accelerated computing platforms, software libraries and tools to build, simulate and deploy AI-native wireless networks. It supports AI-RAN for 5G and future 6G, where RAN and AI workloads share accelerated infrastructure. Older material calls it NVIDIA Aerial or the Aerial SDK.",
   "whyWrong": {
    "0": "Spectrum-X is data center networking; it does not run the radio network's signal processing.",
    "2": "DRIVE is for vehicles, not cellular networks.",
    "3": "Morpheus analyzes security data; it does not implement RAN functions."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA AI Aerial",
    "url": "https://developer.nvidia.com/industries/telecommunications/ai-aerial"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-044",
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Portable, reproducible GPU development projects from laptop to cloud or data center map to NVIDIA AI Workbench",
   "concept": "ai-workbench",
   "stem": "Data scientists prototype on RTX laptops, then need to move the same projects to a cloud instance or a data center server with bigger GPUs without rebuilding the environment by hand each time. Which NVIDIA tool fits BEST?",
   "options": [
    "NVIDIA AI Workbench, for portable, Git-based container projects",
    "NVIDIA Base Command Manager, which provisions and manages cluster nodes",
    "NVIDIA DCGM, which monitors and diagnoses GPU health",
    "NVIDIA TensorRT, which optimizes trained models for inference"
   ],
   "answer": [
    0
   ],
   "explanation": "AI Workbench is a free platform for working in local and remote GPU environments. Each project is a Git repository whose configuration files define a containerized environment, so the same project can be prototyped locally and scaled up to a cloud instance or data center server with more powerful GPUs, reproducibly.",
   "whyWrong": {
    "1": "BCM helps administrators run clusters; it does not carry a data scientist's project environment from laptop to cloud.",
    "2": "DCGM monitors GPUs; it does not manage development environments.",
    "3": "TensorRT optimizes models; it does not handle project portability."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA AI Workbench User Guide: Introduction",
    "url": "https://docs.nvidia.com/ai-workbench/user-guide/latest/overview/introduction.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-045",
   "domain": "EAK",
   "objective": "EAK-6",
   "secondary": [
    "INF-5"
   ],
   "difficulty": "hard",
   "type": "trap",
   "tests": "HGX is the NVLink-connected multi-GPU baseboard platform for partner servers; DGX is NVIDIA's own complete system",
   "concept": "dgx-vs-hgx",
   "stem": "A buyer says: 'We want an HGX from NVIDIA: the complete NVIDIA server with NVIDIA's software and support, just like a DGX.' What is the confusion?",
   "options": [
    "There is no confusion: HGX and DGX are two names for the same NVIDIA-built server",
    "HGX is a cloud service, and DGX is its on-premises version",
    "HGX is for graphics workstations, while DGX is for data centers",
    "HGX is a GPU baseboard platform for server makers; DGX is NVIDIA's full system"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA HGX is built around an NVLink-connected baseboard of eight GPUs (for example Blackwell or Rubin) that server makers use to build their own AI servers. DGX systems are NVIDIA's complete, integrated systems delivered with NVIDIA's software stack and support. Both can carry the same GPUs.",
   "whyWrong": {
    "0": "They differ. HGX is a building block for partners' systems; DGX is NVIDIA's integrated product.",
    "1": "Neither is described that way; HGX is hardware sold through system makers.",
    "2": "HGX is a data center AI and HPC platform, not a workstation product."
   },
   "lesson": "lessons/L07-1.html#platforms",
   "source": {
    "label": "NVIDIA HGX Platform",
    "url": "https://www.nvidia.com/en-us/data-center/hgx/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-046",
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "hard",
   "type": "trap",
   "tests": "Constrained vehicle routing and scheduling is an optimization problem for NVIDIA cuOpt, not an LLM",
   "concept": "cuopt-not-llm",
   "stem": "A delivery firm must plan routes for 2,000 vans each morning, respecting time windows and vehicle capacities, and re-plan within seconds when traffic changes. A consultant proposes fine-tuning a large language model with NeMo. Which NVIDIA solution is actually designed for this?",
   "options": [
    "NVIDIA NeMo, to fine-tune an LLM that writes the routes",
    "NVIDIA Riva, to read the routes aloud to drivers",
    "NVIDIA Isaac Sim, to simulate the delivery vans",
    "NVIDIA cuOpt, the GPU-accelerated decision optimization engine"
   ],
   "answer": [
    3
   ],
   "explanation": "Vehicle routing with constraints is a mathematical optimization problem. NVIDIA cuOpt is an open-source, GPU-accelerated decision optimization engine that solves vehicle routing, linear programming and related problems with millions of variables and constraints, fast enough for dynamic re-routing.",
   "whyWrong": {
    "0": "LLMs generate text; constrained route planning needs a solver that produces feasible, efficient plans.",
    "1": "Riva is speech AI; it does not compute routes.",
    "2": "Simulation alone does not solve the routing optimization problem."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA cuOpt",
    "url": "https://www.nvidia.com/en-us/ai-data-science/products/cuopt/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-047",
   "domain": "EAK",
   "objective": "EAK-6",
   "secondary": [
    "EAK-5"
   ],
   "difficulty": "hard",
   "type": "compare",
   "tests": "IGX is the industrial/medical edge platform with functional safety and up to 10-year support; Jetson is the general embedded edge AI platform",
   "concept": "jetson-vs-igx",
   "stem": "A maker of surgical robots must choose between NVIDIA Jetson and NVIDIA IGX for its edge computer. What is the key difference?",
   "options": [
    "IGX adds functional safety, industrial hardware and long-term support",
    "Jetson is a data center product, while IGX is for laptops",
    "IGX cannot run AI models; it only processes sensor data",
    "They are identical, and IGX is simply the newer brand name for the Jetson line"
   ],
   "answer": [
    0
   ],
   "explanation": "Jetson is NVIDIA's embedded edge AI platform for robotics and edge devices. IGX is an industrial-grade edge AI platform for industrial, robotics and medical environments, combining enterprise hardware, software and support with advanced functional safety and up to 10 years of support, which suits regulated products such as surgical robots.",
   "whyWrong": {
    "1": "Both are edge platforms; neither is a data center or laptop product.",
    "2": "IGX delivers AI compute alongside high-bandwidth sensor processing.",
    "3": "Both product lines exist; IGX targets industrial and medical settings that need safety and a long lifecycle."
   },
   "lesson": "lessons/L01-1.html#everywhere",
   "source": {
    "label": "NVIDIA IGX",
    "url": "https://www.nvidia.com/en-us/edge-computing/products/igx/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-048",
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "medium",
   "type": "multi",
   "tests": "NVIDIA's healthcare portfolio includes MONAI (imaging), Holoscan (devices) and BioNeMo (drug discovery)",
   "concept": "healthcare-portfolio",
   "stem": "Which NVIDIA platforms belong to its healthcare and life sciences portfolio? Select all that apply.",
   "options": [
    "MONAI, the open medical imaging AI framework",
    "BioNeMo, for AI-driven drug discovery",
    "Holoscan, for real-time processing of medical device sensor data",
    "Merlin, for recommender systems",
    "AI Aerial, for software-defined 5G networks"
   ],
   "answer": [
    0,
    1,
    2
   ],
   "explanation": "NVIDIA's healthcare and life sciences platforms include BioNeMo for drug discovery, MONAI for medical imaging, Holoscan as a real-time runtime for sensor-driven systems such as medical devices, and Parabricks for genomics. Merlin and AI Aerial belong to retail and telecom.",
   "whyWrong": {
    "3": "Merlin serves retail and media recommendations, not healthcare in particular.",
    "4": "AI Aerial is a telecom platform."
   },
   "lesson": "lessons/L01-1.html#drugs",
   "source": {
    "label": "NVIDIA AI Platforms for Healthcare and Life Sciences",
    "url": "https://www.nvidia.com/en-us/industries/healthcare-life-sciences/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-049",
   "domain": "EAK",
   "objective": "EAK-7",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "Embedding and reranking microservices for RAG retrieval are NVIDIA NeMo Retriever",
   "concept": "nemo-retriever-embed-rerank",
   "stem": "A team's RAG chatbot often retrieves passages that are only loosely related to the question. It wants GPU-accelerated microservices to embed documents and then rerank retrieved passages by relevance. Which NVIDIA offering provides these?",
   "options": [
    "NVIDIA NeMo Curator",
    "NVIDIA NeMo Retriever microservices",
    "NVIDIA NeMo Guardrails",
    "NVIDIA TensorRT"
   ],
   "answer": [
    1
   ],
   "explanation": "NeMo Retriever is a collection of microservices, built with NIM, for multimodal data extraction, embedding and reranking. A broad set of candidates is retrieved with an embedding model, then a reranking model scores relevance more precisely, improving RAG accuracy. NVIDIA also publishes the underlying retrieval models as the Nemotron Retriever collection.",
   "whyWrong": {
    "0": "Curator cleans and deduplicates training datasets; it does not serve retrieval at query time.",
    "2": "Guardrails control what goes into and out of an LLM; they do not rank passages.",
    "3": "TensorRT optimizes models for inference; it is not a retrieval pipeline."
   },
   "lesson": "lessons/L03-1.html#workflow",
   "source": {
    "label": "NVIDIA NeMo Retriever documentation",
    "url": "https://docs.nvidia.com/nemo/retriever/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-050",
   "domain": "EAK",
   "objective": "EAK-7",
   "secondary": [
    "EAK-2"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "tests": "A continuous logs-to-fine-tune-to-evaluate-to-promote loop for cheaper models is the Data Flywheel Blueprint on NeMo microservices",
   "concept": "data-flywheel",
   "stem": "An AI agent in production runs on a large, costly model. The company wants a repeatable loop that turns production logs into datasets, fine-tunes smaller candidate models, evaluates them, and promotes any that match the large model's accuracy. Which NVIDIA reference workflow does this?",
   "options": [
    "NVIDIA NeMo Guardrails on its own",
    "NVIDIA DCGM health monitoring",
    "The NVIDIA Data Flywheel Blueprint, built on NeMo microservices",
    "A single pretraining run prepared with NeMo Curator"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's AI Blueprint for building data flywheels ingests production logs, creates datasets without manual labeling, fine-tunes candidates with LoRA through NeMo Customizer, evaluates them with NeMo Evaluator (including LLM-as-a-judge), and promotes the best smaller models, cutting inference cost and latency.",
   "whyWrong": {
    "0": "Guardrails add safety rails; they do not fine-tune, evaluate or promote models.",
    "1": "DCGM monitors GPU health, not model quality or distillation.",
    "3": "Curator prepares data, and one run is not a continuous improve-and-promote loop."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA Technical Blog: Data Flywheel Blueprint",
    "url": "https://developer.nvidia.com/blog/build-efficient-ai-agents-through-model-distillation-with-nvidias-data-flywheel-blueprint/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-051",
   "domain": "EAK",
   "objective": "EAK-7",
   "secondary": [
    "EAK-6"
   ],
   "difficulty": "medium",
   "type": "tradeoff",
   "tests": "Low-code fine-tuning and optimization of vision models maps to NVIDIA TAO; LLMs map to NeMo",
   "concept": "tao-vision-finetune",
   "stem": "A quality-control team without deep learning experts wants to fine-tune a pretrained vision model on its own images, prune and optimize it, and export it for edge devices, ideally without writing training code. Which NVIDIA tool is the BEST fit?",
   "options": [
    "NVIDIA NeMo, which focuses on language and generative AI models",
    "NVIDIA TAO, for fine-tuning and optimizing vision models",
    "NVIDIA Riva, which builds speech AI pipelines",
    "NVIDIA cuOpt, which solves optimization problems"
   ],
   "answer": [
    1
   ],
   "explanation": "TAO focuses on training, fine-tuning and optimizing computer vision models: users choose from 100+ pretrained vision models on NGC, fine-tune them on their own data without writing code, then prune, quantize and export them. For LLMs, NVIDIA directs users to NeMo. TAO was formerly the Transfer Learning Toolkit.",
   "whyWrong": {
    "0": "NVIDIA points LLM training and fine-tuning to NeMo; TAO is its vision-focused tool.",
    "2": "Riva is speech AI, not vision model fine-tuning.",
    "3": "cuOpt is a routing and scheduling solver, not a training tool."
   },
   "lesson": "lessons/L05-1.html#workflow",
   "source": {
    "label": "NVIDIA TAO Toolkit docs: Overview",
    "url": "https://docs.nvidia.com/tao/tao-toolkit/latest/text/overview.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-052",
   "domain": "EAK",
   "objective": "EAK-7",
   "secondary": [
    "INF-2"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Large-scale LLM pretraining across thousands of GPUs uses NeMo Framework with Megatron Core",
   "concept": "nemo-framework-megatron",
   "stem": "A research group will pretrain its own large language model from scratch across thousands of GPUs and needs tensor, pipeline and data parallelism plus FP8 training. Which NVIDIA software is the BEST foundation?",
   "options": [
    "NVIDIA NIM",
    "NVIDIA RAPIDS cuDF",
    "NVIDIA NeMo Framework with Megatron Core",
    "NVIDIA TensorRT-LLM"
   ],
   "answer": [
    2
   ],
   "explanation": "NeMo Framework provides end-to-end tools for the LLM life cycle, and Megatron Core supplies its distributed training building blocks: tensor, pipeline, data and context parallelism, FP8 training, and high-throughput scaling across thousands of GPUs.",
   "whyWrong": {
    "0": "NIM serves trained models for inference; it does not pretrain them.",
    "1": "cuDF accelerates dataframe processing, not large-scale model training.",
    "3": "TensorRT-LLM optimizes LLM inference, not pretraining."
   },
   "lesson": "lessons/L03-1.html#platform",
   "source": {
    "label": "NVIDIA Megatron Core overview",
    "url": "https://docs.nvidia.com/megatron/overview"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-053",
   "domain": "EAK",
   "objective": "EAK-7",
   "difficulty": "hard",
   "type": "trap",
   "tests": "Cleaning, filtering and deduplicating training data is NeMo Curator, not NeMo Customizer",
   "concept": "nemo-curator-vs-customizer",
   "stem": "Before pretraining, a team must download web text, clean it, filter out low-quality and toxic content, and remove exact and near-duplicate documents across terabytes of data. A colleague suggests NeMo Customizer. Which NeMo component actually fits?",
   "options": [
    "NeMo Curator",
    "NeMo Customizer",
    "NeMo Evaluator",
    "NeMo Guardrails"
   ],
   "answer": [
    0
   ],
   "explanation": "NeMo Curator is a GPU-accelerated data curation tool: download and text extraction, cleaning, quality and toxicity filtering, and exact and fuzzy deduplication at scale. NeMo Customizer handles fine-tuning and alignment. The look-alike names are a classic exam trap.",
   "whyWrong": {
    "1": "Customizer fine-tunes and aligns models, for example with LoRA; it does not curate raw pretraining data.",
    "2": "Evaluator scores trained models; it does not clean data.",
    "3": "Guardrails filter conversations at run time, not training corpora."
   },
   "lesson": "lessons/L03-1.html#workflow",
   "source": {
    "label": "NVIDIA Technical Blog: Simplify Custom Generative AI Development with NeMo Microservices",
    "url": "https://developer.nvidia.com/blog/simplify-custom-generative-ai-development-with-nvidia-nemo-microservices/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-054",
   "domain": "EAK",
   "objective": "EAK-7",
   "difficulty": "medium",
   "type": "trap",
   "tests": "RAPIDS is a suite of GPU data science libraries (cuDF, cuML, cuGraph), not a deep learning framework",
   "concept": "rapids-scope",
   "stem": "A manager assumes NVIDIA RAPIDS is a deep learning framework that replaces PyTorch for training neural networks. What is RAPIDS actually?",
   "options": [
    "A deep learning framework that competes directly with PyTorch for neural networks",
    "A cluster scheduler for GPU jobs",
    "A networking protocol for fast GPU-to-GPU transfers",
    "A suite of GPU data science libraries such as cuDF, cuML and cuGraph"
   ],
   "answer": [
    3
   ],
   "explanation": "RAPIDS is an open-source suite of GPU-accelerated Python libraries for data science and analytics pipelines, with APIs similar to popular tools: cuDF for dataframes, cuML for machine learning and cuGraph for graph analytics. It covers data preparation and classic ML in the life cycle.",
   "whyWrong": {
    "0": "RAPIDS speeds up data preparation, classic machine learning and graph analytics; neural networks are trained in frameworks such as PyTorch.",
    "1": "Scheduling is done by tools such as Slurm, Kubernetes or NVIDIA Run:ai.",
    "2": "That describes interconnects such as NVLink or RDMA, not RAPIDS."
   },
   "lesson": "lessons/L05-1.html#cudax",
   "source": {
    "label": "NVIDIA RAPIDS",
    "url": "https://developer.nvidia.com/rapids"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-055",
   "domain": "EAK",
   "objective": "EAK-7",
   "difficulty": "hard",
   "type": "compare",
   "tests": "A NIM serves one model as an inference microservice; a Blueprint is a use-case reference workflow built from NIMs plus code",
   "concept": "nim-vs-blueprint",
   "stem": "What is the difference between an NVIDIA NIM and an NVIDIA Blueprint?",
   "options": [
    "A NIM is a model training framework, while a Blueprint is a GPU hardware design",
    "They are the same thing under two different names",
    "A Blueprint is one optimized model; a NIM is a set of workflows",
    "A NIM serves one model; a Blueprint is a reference workflow built from NIMs"
   ],
   "answer": [
    3
   ],
   "explanation": "A NIM packages a model with an optimized inference engine and standard APIs. NVIDIA Blueprints are reference AI workflows for specific use cases, such as RAG or digital humans, that include sample applications built with NIM and partner microservices, reference code, customization documentation and a Helm chart.",
   "whyWrong": {
    "0": "NIM is an inference microservice, and Blueprints are software reference workflows, not hardware.",
    "1": "A Blueprint is built from NIMs and other parts; it is a larger, use-case-level package.",
    "2": "This reverses the relationship."
   },
   "lesson": "lessons/L05-1.html#workflows",
   "source": {
    "label": "NVIDIA Blog: NVIDIA Blueprints Fast-Forward Enterprise Generative AI",
    "url": "https://blogs.nvidia.com/blog/nim-agent-blueprints/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-056",
   "domain": "EAK",
   "objective": "EAK-7",
   "difficulty": "hard",
   "type": "multi",
   "tests": "RAG offline ingestion = split, embed, store in a vector database; reranking and answer generation happen at query time",
   "concept": "rag-ingestion-vs-query",
   "stem": "A RAG pipeline has an offline document ingestion phase and an online query phase. Which steps belong to offline ingestion? Select all that apply.",
   "options": [
    "Splitting documents into chunks",
    "Storing the embeddings in a vector database",
    "Generating an embedding for each chunk",
    "Reranking the passages retrieved for a user's question",
    "Generating the final answer with the LLM"
   ],
   "answer": [
    0,
    1,
    2
   ],
   "explanation": "A typical RAG pipeline separates offline document ingestion (loading, preprocessing, text splitting, embedding generation and storage in a vector database) from online query processing (embedding the query, retrieving and reranking, then generating a grounded answer).",
   "whyWrong": {
    "3": "Reranking needs the user's question, so it happens at query time.",
    "4": "Answer generation happens online, after retrieval for a specific query."
   },
   "lesson": "lessons/L03-1.html#workflow",
   "source": {
    "label": "NVIDIA Technical Blog: RAG 101",
    "url": "https://developer.nvidia.com/blog/rag-101-demystifying-retrieval-augmented-generation-pipelines/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-057",
   "domain": "EAK",
   "objective": "EAK-8",
   "difficulty": "medium",
   "type": "scenario",
   "tests": "In an AI server the CPU host runs the OS and control logic, prepares data and launches GPU work",
   "concept": "cpu-host-role",
   "stem": "In a GPU server running an AI training job, the GPUs do the neural network math. What does the CPU, the host, mainly do?",
   "options": [
    "Runs the OS and program logic, prepares data and launches GPU work",
    "Nothing much: once GPUs are installed, the CPU simply sits idle during training",
    "Performs the matrix multiplications faster than the GPUs",
    "Replaces the network adapters for traffic between GPUs"
   ],
   "answer": [
    0
   ],
   "explanation": "CUDA programs run on two platforms at once: a host with CPUs and one or more GPU devices. The CPU, designed to minimize latency for a few threads, handles serial program logic, the operating system, I/O and data preparation, and launches the massively parallel work that the GPUs execute.",
   "whyWrong": {
    "1": "The CPU still runs the OS, the framework's control flow, data loading and preprocessing; a weak CPU can starve the GPUs.",
    "2": "Matrix math is exactly what the GPUs accelerate.",
    "3": "GPU traffic travels over NVLink or the network adapters, ideally with GPUDirect RDMA bypassing the CPU."
   },
   "lesson": "lessons/L07-2.html#cpu-gpu",
   "source": {
    "label": "CUDA C++ Best Practices Guide",
    "url": "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-058",
   "domain": "EAK",
   "objective": "EAK-8",
   "difficulty": "hard",
   "type": "tradeoff",
   "tests": "Amdahl's law: the serial fraction caps speedup (75% parallel gives at most 4x)",
   "concept": "amdahl-law",
   "stem": "Profiling shows 75% of an application's run time is parallel math that could move to GPUs; the remaining 25% is serial and stays on the CPU. Even with unlimited GPU speed, what is the maximum overall speedup, and what should the team focus on?",
   "options": [
    "About 100x, because a GPU has thousands of cores",
    "About 4x; to go further, shrink or parallelize the serial 25%",
    "About 75x, matching the parallel share of the run time",
    "No speedup at all unless 100% of the code is parallel"
   ],
   "answer": [
    1
   ],
   "explanation": "Amdahl's law gives the maximum speedup from parallelizing part of a program: S = 1 / ((1 − P) + P/N). With P = 0.75, even unlimited N gives 1 / 0.25 = 4. NVIDIA's CUDA Best Practices Guide therefore advises focusing first on finding ways to parallelize sequential code.",
   "whyWrong": {
    "0": "Core count does not touch the serial part, which caps the speedup at 1 / 0.25 = 4x.",
    "2": "The parallel share does not become a speedup multiple; the serial 25% sets the limit.",
    "3": "Partial parallelization still helps, up to the limit set by the serial part."
   },
   "lesson": "lessons/L04-1.html#acceleration",
   "source": {
    "label": "CUDA C++ Best Practices Guide",
    "url": "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-059",
   "domain": "EAK",
   "objective": "EAK-8",
   "difficulty": "hard",
   "type": "trap",
   "tests": "CUDA cores are not equivalent to CPU cores: GPUs run many lightweight threads for throughput",
   "concept": "cuda-core-not-cpu-core",
   "stem": "A sales slide claims a GPU with over 16,000 CUDA cores 'equals 16,000 CPU cores and will run any program 16,000 times faster'. What is wrong with the claim?",
   "options": [
    "Nothing: CUDA cores and CPU cores are interchangeable units of computing power",
    "The figure is wrong, since GPUs have fewer cores than CPUs",
    "A CUDA core is not a CPU core; GPUs run many lightweight threads",
    "The claim holds, but only for single-threaded programs"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's CUDA Best Practices Guide explains that CPU cores are designed to minimize latency for a small number of heavyweight threads, while GPUs handle very large numbers of lightweight threads to maximize throughput. Real speedups depend on how parallel the workload is, not on raw core counts.",
   "whyWrong": {
    "0": "They are designed very differently; CPU cores minimize latency for a few heavyweight threads.",
    "1": "GPUs do have far more cores; the error is treating them as equal to CPU cores.",
    "3": "Single-threaded programs gain the least from a GPU."
   },
   "lesson": "lessons/L04-1.html#cpu-gpu",
   "source": {
    "label": "CUDA C++ Best Practices Guide",
    "url": "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-060",
   "domain": "EAK",
   "objective": "EAK-8",
   "difficulty": "hard",
   "type": "trap",
   "tests": "Small one-off GPU work can be slower overall because host-device transfer cost exceeds the compute saved",
   "concept": "pcie-transfer-overhead",
   "stem": "A developer moves a small calculation, used once on a few thousand values, from the CPU to the GPU, and the program gets slower overall. What is the most likely reason?",
   "options": [
    "GPUs are always slower than CPUs at arithmetic, whatever the workload size",
    "Moving the data to and from the GPU costs more than it saves",
    "The GPU needs FP64 precision for small datasets",
    "A few thousand values overflow the GPU's HBM"
   ],
   "answer": [
    1
   ],
   "explanation": "Transfers between host and device have much lower bandwidth than the GPU's own memory, so they are costly. NVIDIA advises that the work must justify moving the data, that data should stay on the GPU as long as possible, and that code moving data for brief use by a few threads sees little or no benefit.",
   "whyWrong": {
    "0": "GPUs are far faster at parallel arithmetic when there is enough work.",
    "2": "Precision is unrelated; the problem is too little work for the data moved.",
    "3": "A few thousand values fit easily in GPU memory."
   },
   "lesson": "lessons/L04-1.html#before",
   "source": {
    "label": "CUDA C++ Best Practices Guide",
    "url": "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-061",
   "domain": "EAK",
   "objective": "EAK-8",
   "difficulty": "hard",
   "type": "compare",
   "tests": "GPU memory latency from lowest to highest: registers, shared memory/L1, L2 cache, global memory (HBM)",
   "concept": "gpu-memory-hierarchy",
   "stem": "Inside an NVIDIA GPU, which ordering runs from the lowest-latency memory to the highest-latency memory?",
   "options": [
    "Registers → shared memory/L1 → L2 cache → global memory (HBM)",
    "Global memory (HBM) → L2 cache → shared memory → registers",
    "L2 cache → registers → global memory → shared memory",
    "All GPU memories have the same latency; only their sizes differ"
   ],
   "answer": [
    0
   ],
   "explanation": "Each streaming multiprocessor has its own register file and shared memory/L1; a larger L2 cache is shared by all SMs; global memory, the GPU's HBM, is the largest but slowest. NVIDIA's guide notes global memory has the greatest access latency, with shared memory and the register file the fastest.",
   "whyWrong": {
    "1": "This is reversed: off-chip global memory has the greatest latency.",
    "2": "Registers, private to each thread, are the fastest, and on-chip shared memory is much faster than global memory.",
    "3": "On-chip and off-chip memories differ greatly in latency and bandwidth."
   },
   "lesson": "lessons/L04-1.html#architecture",
   "source": {
    "label": "CUDA C++ Best Practices Guide",
    "url": "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-062",
   "domain": "EAK",
   "objective": "EAK-8",
   "secondary": [
    "INF-10"
   ],
   "difficulty": "medium",
   "type": "compare",
   "tests": "Three pillars of computing: CPU general-purpose, GPU accelerated computing, DPU data movement and processing",
   "concept": "cpu-gpu-dpu-roles",
   "stem": "NVIDIA calls the CPU, GPU and DPU the three pillars of data center computing. Which pairing of each processor with its main role is correct?",
   "options": [
    "CPU: moving data; GPU: general-purpose computing; DPU: accelerated computing",
    "CPU: accelerated computing; GPU: moving data; DPU: general-purpose computing",
    "All three do the same work, and the DPU is simply a faster CPU",
    "CPU: general-purpose; GPU: accelerated computing; DPU: moving data"
   ],
   "answer": [
    3
   ],
   "explanation": "As NVIDIA puts it, the CPU is for general-purpose computing, the GPU is for accelerated computing, and the DPU moves data around the data center and processes it, taking networking, security and storage work off the CPU.",
   "whyWrong": {
    "0": "This shuffles the roles: moving data is the DPU's job, and the GPU is the accelerator.",
    "1": "This shuffles the roles: general-purpose work belongs to the CPU, and acceleration to the GPU.",
    "2": "Each has a distinct role; the DPU specializes in data movement and infrastructure tasks."
   },
   "lesson": "lessons/L07-1.html#pillars",
   "source": {
    "label": "NVIDIA Blog: What Is a DPU?",
    "url": "https://blogs.nvidia.com/blog/whats-a-dpu-data-processing-unit/"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-063",
   "domain": "EAK",
   "objective": "EAK-8",
   "difficulty": "medium",
   "type": "multi",
   "tests": "GPU-suited workloads are data-parallel: matrix math, per-pixel operations, independent simulations",
   "concept": "gpu-suited-workloads",
   "stem": "Which workloads are well suited to GPU acceleration? Select all that apply.",
   "options": [
    "Running thousands of independent simulation scenarios at once",
    "A handful of interactive tasks where single-thread latency is what matters",
    "A program in which every step depends on the result of the step before",
    "Applying the same filter to millions of pixels in a batch of images",
    "Multiplying large matrices during neural network training"
   ],
   "answer": [
    0,
    3,
    4
   ],
   "explanation": "GPUs run thousands of lightweight threads in parallel, which suits computations that split into many independent pieces: matrix math, per-pixel image work, batched simulations. Work with long chains of dependent steps, or that needs the lowest latency for a few threads, suits CPUs.",
   "whyWrong": {
    "1": "That is what CPU cores are optimized for.",
    "2": "Strictly sequential work cannot be spread across thousands of threads."
   },
   "lesson": "lessons/L04-1.html#cpu-gpu",
   "source": {
    "label": "CUDA C++ Best Practices Guide",
    "url": "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html"
   },
   "verified": "2026-12-15"
  },
  {
   "id": "DE-064",
   "domain": "EAK",
   "objective": "EAK-8",
   "secondary": [
    "INF-3"
   ],
   "difficulty": "hard",
   "type": "multi",
   "tests": "Grace CPU: 72 Arm Neoverse V2 cores, LPDDR5X memory, up to 2x x86 performance in the same power envelope",
   "concept": "grace-cpu-design",
   "stem": "Which statements describe the NVIDIA Grace CPU? Select all that apply.",
   "options": [
    "It has 72 Arm Neoverse V2 cores",
    "NVIDIA cites up to 2x the performance of leading x86 CPUs at the same power",
    "It is a GPU with Tensor Cores built for AI training",
    "It uses high-bandwidth, energy-efficient LPDDR5X memory",
    "It is an x86 processor licensed from another chip vendor"
   ],
   "answer": [
    0,
    1,
    3
   ],
   "explanation": "The NVIDIA Grace CPU integrates 72 Arm Neoverse V2 cores, the NVIDIA Scalable Coherency Fabric and high-bandwidth LPDDR5X memory, plus a 900 GB/s NVLink-C2C link. NVIDIA reports up to 2x the performance of leading x86 CPUs in the same power envelope, which matters in power-limited data centers.",
   "whyWrong": {
    "2": "Grace is a CPU; it pairs with NVIDIA GPUs in superchips such as GH200 and GB200.",
    "4": "Grace is Arm-based, not x86."
   },
   "lesson": "lessons/L07-2.html#grace",
   "source": {
    "label": "NVIDIA Technical Blog: Revolutionizing Data Center Efficiency with the NVIDIA Grace Family",
    "url": "https://developer.nvidia.com/blog/revolutionizing-data-center-efficiency-with-the-nvidia-grace-family/"
   },
   "verified": "2026-12-15"
  }
 ]
};
