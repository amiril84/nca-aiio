/* NCA-AIIO Master Study Hub: question bank mock-2. Original questions; facts checked on NVIDIA sites 2026-12-04. */
window.QUIZ_BANK = {
 "id": "mock-2",
 "title": "Mock exam 2",
 "prefix": "M2",
 "description": "Full-length practice exam covering the whole NCA-AIIO blueprint: 50 new questions in the exam's domain weights.",
 "built": "2026-12-04",
 "questions": [
  {
   "id": "M2-001",
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "hard",
   "type": "trap",
   "stem": "A platform engineer pulls a PyTorch container from the NGC catalog onto a freshly installed Ubuntu GPU server and says: 'The image already bundles CUDA, so apart from Docker the host needs nothing from NVIDIA.' The container then cannot see any GPU. What is the host actually missing?",
   "options": [
    "A host-wide CUDA Toolkit installation whose version exactly matches the CUDA release packaged inside the container image",
    "An NVIDIA AI Enterprise license key, because containers pulled from NGC refuse to start on a server that has no license installed",
    "A copy of the cuDNN library placed in the host's system library folder so that PyTorch inside the container can locate it at start-up",
    "The NVIDIA GPU driver on the host itself, plus the NVIDIA Container Toolkit so the container runtime can expose the GPUs to containers"
   ],
   "answer": [
    3
   ],
   "explanation": "The GPU driver is a kernel module, so it must be installed on the host; it is the one layer a container cannot bring with it. NGC framework containers bundle the CUDA toolkit, cuDNN and the framework. The NVIDIA Container Toolkit (runtime, hook and libraries) lets Docker, containerd or Podman mount the host's GPUs and driver into the container. Rule of thumb: driver on the host; CUDA libraries and framework in the container.",
   "whyWrong": {
    "0": "Framework containers carry their own CUDA toolkit and libraries. NVIDIA's container documentation says the machine running a CUDA container needs the driver, not the CUDA toolkit.",
    "1": "Many NGC containers are free to use. A license buys supported production branches and support; it is not what makes GPUs visible inside a container.",
    "2": "cuDNN already ships inside the framework container. The pieces that cannot live in the image are the kernel-level driver and the runtime hook on the host."
   },
   "lesson": "lessons/L05-1.html#stack",
   "source": {
    "label": "NVIDIA Container Toolkit: installation guide",
    "url": "https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-002",
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "medium",
   "type": "compare",
   "stem": "cuDNN and TensorRT are both NVIDIA deep-learning libraries in CUDA-X. How do their jobs differ?",
   "options": [
    "cuDNN is used only to deploy finished models in production, while TensorRT is the library that frameworks such as PyTorch call during every training step",
    "cuDNN gives frameworks tuned building blocks such as convolution and attention; TensorRT optimizes a trained model into a fast inference engine",
    "cuDNN is a GPU DataFrame library for data preparation, and TensorRT is the scheduler that places training jobs onto free GPU nodes",
    "They are the same library: TensorRT is simply the newer product name that replaced cuDNN when the Blackwell generation launched"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's CUDA-X catalog lists cuDNN as a GPU-accelerated library of deep-neural-network primitives, and TensorRT (with TensorRT-LLM) as a high-performance inference optimizer and runtime for production deployment. TensorRT speeds up inference with quantization, layer and tensor fusion and kernel tuning. Exam cue: 'primitives used by frameworks' points to cuDNN; 'optimize a trained model for inference' points to TensorRT.",
   "whyWrong": {
    "0": "The roles are reversed. Frameworks call cuDNN primitives for both training and inference; TensorRT is the inference optimizer and runtime.",
    "2": "GPU DataFrames are RAPIDS cuDF. Job placement is done by schedulers such as Slurm or Kubernetes, not by TensorRT.",
    "3": "There was no such rename. NVIDIA lists both today as separate CUDA-X deep-learning libraries with different purposes."
   },
   "lesson": "lessons/L05-1.html#cudax",
   "source": {
    "label": "NVIDIA CUDA-X libraries",
    "url": "https://developer.nvidia.com/cuda/cuda-x-libraries"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-003",
   "domain": "EAK",
   "objective": "EAK-1",
   "difficulty": "hard",
   "type": "multi",
   "stem": "A team new to NVIDIA software asks what kinds of content it can download from the NGC catalog. Which of these does the NGC catalog provide? Select all that apply.",
   "options": [
    "Firmware images that NGC flashes onto each server's BMC automatically",
    "Pretrained AI models that can be used as they are or fine-tuned",
    "Helm charts for deploying GPU software on Kubernetes",
    "A job scheduler that queues users' training jobs across the cluster",
    "GPU-optimized containers for frameworks such as PyTorch"
   ],
   "answer": [
    1,
    2,
    4
   ],
   "explanation": "NVIDIA's NGC Catalog User Guide lists containers, pretrained models, resources, Helm charts, agentic artifacts and industry SDKs, all tuned for NVIDIA GPUs and usable on premises, in the cloud or at the edge. Much of it is free; NVIDIA AI Enterprise adds supported production branches with security patches.",
   "whyWrong": {
    "0": "NGC is a software catalog you pull from. Server and BMC firmware are updated with the system's own tools, for example over Redfish, not pushed by NGC.",
    "3": "Queuing and placing jobs is the work of Slurm, Kubernetes schedulers or Run:ai. NGC stores and distributes software; it does not schedule work."
   },
   "lesson": "lessons/L05-1.html#ngc",
   "source": {
    "label": "NGC Catalog User Guide",
    "url": "https://docs.nvidia.com/ngc/latest/ngc-catalog-user-guide.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-004",
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "An insurer scores its whole book of 40 million policies with a trained risk model once a night. The results are needed by 6 a.m., and no customer is waiting on any single prediction. How should this inference job be tuned?",
   "options": [
    "For latency: a batch size of one so that each policy's score comes back as quickly as possible",
    "Like a training job: compute gradients over the policies each night so the model keeps learning",
    "For throughput: large batches that keep the GPUs fully busy, even if each result takes longer",
    "On CPUs only, because GPUs help only with real-time inference and add nothing to batch jobs"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA describes two kinds of inference deployment: high-batch, high-throughput 'after-hours' jobs that can trade latency for throughput, and real-time, latency-sensitive services. For offline work on large data sets the total time is set by throughput, so bigger batches win.",
   "whyWrong": {
    "0": "Batch size one suits interactive, latency-bound services. For an overnight job it leaves most of the GPU idle and lowers total throughput.",
    "1": "Scoring is inference, a forward pass only. Computing gradients and updating weights is training, which this job does not need.",
    "3": "GPUs deliver very high throughput on large batches. That is exactly the offline, after-hours case."
   },
   "lesson": "lessons/L02-1.html#train-infer",
   "source": {
    "label": "NVIDIA AI inference technical overview",
    "url": "https://www.nvidia.com/content/dam/en-zz/Solutions/data-center/gated-resources/inference-technical-overview.pdf"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-005",
   "domain": "EAK",
   "objective": "EAK-2",
   "difficulty": "hard",
   "type": "trap",
   "stem": "To cut serving cost, a team converts its FP16 language model to a lower-precision format such as FP8 or INT8 for inference. A manager says: 'Lower precision is a pure gain, so we can ship it without re-testing.' What is the BEST response?",
   "options": [
    "It usually raises throughput and saves memory, but results can shift, so quantize with care (e.g. TensorRT Model Optimizer) and re-test accuracy",
    "Lower precision always reduces accuracy so much that it is used only during training, never for serving models",
    "Number format only affects training speed; at inference time the model's answers are identical no matter which format its weights are stored in",
    "Lower precision makes each weight larger in memory, so the converted model will need GPUs with more HBM than before"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA's TensorRT SDK calibrates trained models for lower precision 'with high accuracy', and NVIDIA Model Optimizer offers post-training quantization and quantization-aware training. Accuracy is kept high by technique and checked by testing; it is not automatic. Watch for absolute words such as 'pure gain', 'always' or 'never'.",
   "whyWrong": {
    "1": "The opposite is true: reduced precision is widely used for inference, and NVIDIA's tools calibrate models to keep accuracy high.",
    "2": "Changing the number format changes the arithmetic, so outputs can shift. That is why accuracy must be validated.",
    "3": "Fewer bits per value means less memory per weight, not more. Smaller formats free memory and bandwidth."
   },
   "lesson": "lessons/L02-1.html#precision",
   "source": {
    "label": "NVIDIA TensorRT SDK",
    "url": "https://developer.nvidia.com/tensorrt"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-006",
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "hard",
   "type": "trap",
   "stem": "A vendor markets its loan-approval engine as 'AI-powered'. Credit experts wrote all of its several hundred if-then rules by hand, and the system never changes those rules based on data. How should it be classified?",
   "options": [
    "As deep learning, because its hundreds of hand-written rules are arranged in layers that are evaluated one after another",
    "As machine learning, because it produces a prediction (approve or decline) for each new application it receives",
    "AI in the broad sense, because it imitates expert decisions, but not machine learning, since it never learns from data",
    "As not AI at all, because only systems built on artificial neural networks can count as artificial intelligence"
   ],
   "answer": [
    2
   ],
   "explanation": "Picture concentric circles: AI is the broad idea of machines doing tasks that seem intelligent; machine learning, inside it, learns from data without explicit programming; deep learning, inside ML, uses multi-layer neural networks that learn features themselves. A hand-coded rule engine sits in the outer circle only.",
   "whyWrong": {
    "0": "Layers of hand-written rules are not a neural network. Deep learning learns its own representations from data through many layers of artificial neurons.",
    "1": "Making predictions is not enough. Machine learning means learning patterns from data instead of being explicitly programmed; these rules are explicitly programmed.",
    "3": "AI is the largest of the three circles. Rule-based expert systems are a classic form of AI even though they do not learn."
   },
   "lesson": "lessons/L02-1.html#realms",
   "source": {
    "label": "NVIDIA glossary: machine learning",
    "url": "https://www.nvidia.com/en-gb/glossary/machine-learning/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-007",
   "domain": "EAK",
   "objective": "EAK-3",
   "difficulty": "medium",
   "type": "tradeoff",
   "stem": "A telecom holds usage, plan and tenure records for 8 million subscribers, but nothing says which customer belongs to which segment. Marketing wants the data itself to reveal customer groups that nobody has defined yet. Which approach is MOST appropriate?",
   "options": [
    "Supervised classification trained on each subscriber's segment label",
    "Unsupervised learning, for example a clustering algorithm such as k-means",
    "Reinforcement learning that rewards the model whenever a customer renews a contract",
    "A rule-based system in which marketers write down their own segment definitions in advance"
   ],
   "answer": [
    1
   ],
   "explanation": "Unsupervised learning finds patterns in unlabeled data; clustering, which groups similar records together, is its most common task, and k-means is a popular clustering algorithm. Supervised learning needs labels, and reinforcement learning needs an environment and a reward.",
   "whyWrong": {
    "0": "Supervised learning needs labelled examples, and here no segment labels exist yet.",
    "2": "Reinforcement learning trains an agent's actions through rewards. It is not the tool for finding groups in a static data set.",
    "3": "Writing the segments by hand defeats the goal of discovering groups nobody has defined, and nothing is learned from the data."
   },
   "lesson": "lessons/L02-1.html#realms",
   "source": {
    "label": "NVIDIA glossary: k-means clustering",
    "url": "https://www.nvidia.com/en-gb/glossary/k-means/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-008",
   "domain": "EAK",
   "objective": "EAK-4",
   "difficulty": "hard",
   "type": "compare",
   "stem": "Earlier sequence models read text one word after another. Why did the transformer architecture, introduced in 2017, speed up AI progress so much by comparison?",
   "options": [
    "It removed the need for GPUs, because attention calculations run efficiently on a single CPU core",
    "It required every training example to be labelled by hand, which made the training data far more accurate",
    "It replaced neural networks with hand-written grammar rules, which made the resulting models far easier to inspect and debug",
    "Attention processes a whole sequence at once, so training runs in parallel on GPUs and can use vast unlabeled text"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA's explainer notes that transformer math lends itself to parallel processing, with attention computed as matrices (multi-head attention), and that transformers learn from unlabeled data, opening up web-scale text and images. Parallel-friendly models, plentiful data and GPU computing together drove the rapid progress of modern AI.",
   "whyWrong": {
    "0": "It is the other way round: attention is matrix math that runs in parallel, which is exactly what GPUs accelerate.",
    "1": "Transformers reduced the need for costly labelled data sets, which is part of why they scaled so fast.",
    "2": "Transformers are neural networks. They learn relationships between words from data rather than from written grammar rules."
   },
   "lesson": "lessons/L03-1.html#llm",
   "source": {
    "label": "NVIDIA blog: What is a transformer model?",
    "url": "https://blogs.nvidia.com/blog/what-is-a-transformer-model/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-009",
   "domain": "EAK",
   "objective": "EAK-4",
   "difficulty": "medium",
   "type": "tradeoff",
   "stem": "A 200-person logistics firm with no AI research staff launches a document-summarization assistant within a month. Which factor did the MOST to make such a fast start possible?",
   "options": [
    "Pretrained foundation models that can be adapted with a little fine-tuning or prompting, instead of being trained from scratch",
    "Faster single-core CPU clock speeds, which now let small firms pretrain large language models on ordinary laptops",
    "New regulations that force AI vendors to hand over their training data sets to any company that asks for them",
    "The end of any need for data, since modern models can learn new tasks without seeing a single example"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA defines a foundation model as a neural network trained on mountains of raw data that can be adapted to a broad range of tasks with a little fine-tuning. Reusing such models (plus accessible GPU computing and software) is why companies without research teams can now build AI applications quickly.",
   "whyWrong": {
    "1": "Single-thread CPU gains have slowed, and pretraining a large language model still takes large GPU clusters for weeks.",
    "2": "No such rule drives adoption. The shortcut is reusing a model that someone else has already pretrained.",
    "3": "Foundation models are trained on huge data sets, and adapting them to a task still benefits from examples."
   },
   "lesson": "lessons/L03-1.html#foundation",
   "source": {
    "label": "NVIDIA blog: What are foundation models?",
    "url": "https://blogs.nvidia.com/blog/what-are-foundation-models/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-010",
   "domain": "EAK",
   "objective": "EAK-5",
   "secondary": [
    "EAK-2"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "stem": "An electronics maker wants cameras on its assembly line to flag defective circuit boards in real time, at line speed, without streaming video to a distant data center. Which AI approach fits BEST?",
   "options": [
    "A large language model in a public cloud that reads a daily text summary of defects typed up by the line workers",
    "A computer-vision model trained on images of good and faulty boards, running inference on GPU systems at the edge beside the line",
    "Training a brand-new model from scratch on each board as it passes the camera, instead of running a trained model",
    "A recommender system that predicts which finished boards each customer is most likely to purchase next"
   ],
   "answer": [
    1
   ],
   "explanation": "Automated visual inspection is a standard manufacturing use case for computer vision. NVIDIA Metropolis, with TAO for model customization and DeepStream for video pipelines, is built for this workflow, and running inference at the edge avoids sending video to a remote site and keeps latency low.",
   "whyWrong": {
    "0": "That is neither real time nor based on the images themselves; it adds a long delay and a manual step.",
    "2": "Inspection is an inference task. Training happens beforehand; retraining for every board is neither needed nor practical.",
    "3": "Recommenders rank products for people. They do not detect visual defects on a production line."
   },
   "lesson": "lessons/L01-1.html#factory",
   "source": {
    "label": "NVIDIA blog: real-time visual inspection with TAO and DeepStream",
    "url": "https://developer.nvidia.com/blog/build-a-real-time-visual-inspection-pipeline-with-nvidia-tao-6-and-nvidia-deepstream-8/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-011",
   "domain": "EAK",
   "objective": "EAK-5",
   "difficulty": "medium",
   "type": "multi",
   "stem": "A bank is comparing a simple FAQ chatbot with an agentic AI system for handling customer disputes. Which statements describe agentic AI? Select all that apply.",
   "options": [
    "It can call tools or APIs, such as a transaction lookup, to carry out its plan",
    "It can check intermediate results and adjust its next step",
    "It breaks a goal into steps and plans how to reach it",
    "It returns one prewritten answer that matches a keyword in the question",
    "It works purely from hard-coded rules, so it needs no AI model or data"
   ],
   "answer": [
    0,
    1,
    2
   ],
   "explanation": "NVIDIA describes agentic AI as systems that use sophisticated reasoning and iterative planning to solve complex, multi-step problems, typically by connecting language models to tools so they can reason, plan and act, then refine the result.",
   "whyWrong": {
    "3": "That describes a basic FAQ bot. Agentic AI is meant to move beyond simple chatbot exchanges.",
    "4": "AI agents are built around language or reasoning models and draw on data from many sources."
   },
   "lesson": null,
   "source": {
    "label": "NVIDIA: What is agentic AI?",
    "url": "https://www.nvidia.com/en-us/ai/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-012",
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A biotech start-up wants GPU-accelerated tools and pretrained models to predict protein structures, generate candidate molecules and run virtual screening, and later to fine-tune models on its own assay data. Which NVIDIA platform is built for this?",
   "options": [
    "NVIDIA BioNeMo",
    "NVIDIA Parabricks",
    "NVIDIA Metropolis",
    "NVIDIA Isaac"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA BioNeMo is the development platform for AI-driven biology and drug discovery. It brings open models, libraries, data sets and NIM microservices for uses such as molecular design, virtual screening, protein structure prediction and protein binder design, and lets teams customize models on their own data.",
   "whyWrong": {
    "1": "Parabricks accelerates genomics secondary analysis, such as aligning DNA reads and calling variants. It does not generate molecules or predict protein structures.",
    "2": "Metropolis is for vision AI and video analytics, for example in factories, stores and cities.",
    "3": "Isaac is NVIDIA's robotics platform for simulating, training and deploying robots."
   },
   "lesson": "lessons/L01-1.html#drugs",
   "source": {
    "label": "NVIDIA AI for healthcare and life sciences (BioNeMo)",
    "url": "https://www.nvidia.com/en-us/industries/healthcare-life-sciences/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-013",
   "domain": "EAK",
   "objective": "EAK-6",
   "difficulty": "hard",
   "type": "trap",
   "stem": "A warehouse-automation company wants to train and test its autonomous mobile robots in physically accurate virtual warehouses, producing synthetic sensor data, before any robot drives on a real floor. Which NVIDIA offering is designed for this?",
   "options": [
    "NVIDIA DRIVE, because an autonomous mobile robot is simply a small self-driving vehicle",
    "NVIDIA Metropolis, because the warehouse already has cameras installed on every aisle",
    "NVIDIA Isaac Sim, the robotics simulation application built on Omniverse",
    "NVIDIA cuOpt, because the robots must find good routes between storage shelves"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA Isaac Sim is a reference application built on Omniverse for building, training, testing and validating AI-powered robots in physically based virtual environments, including synthetic data generation. Trap: several NVIDIA names fit the industry (logistics, vehicles, cameras), but only Isaac Sim fits the task of simulating robots.",
   "whyWrong": {
    "0": "DRIVE is NVIDIA's platform for autonomous cars and road vehicles. Robot simulation and training belong to Isaac.",
    "1": "Metropolis analyses video from cameras. It does not simulate robots or train their behaviour in virtual worlds.",
    "3": "cuOpt solves route and logistics optimization problems. It does not provide physics simulation or synthetic sensor data."
   },
   "lesson": "lessons/L05-1.html#frameworks",
   "source": {
    "label": "NVIDIA Isaac Sim: robotics simulation",
    "url": "https://www.nvidia.com/en-us/use-cases/robotics-simulation/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-014",
   "domain": "EAK",
   "objective": "EAK-6",
   "secondary": [
    "EAK-7"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "stem": "A company wants to adapt an open large language model to its own support tickets and then serve the adapted model to internal apps through a standard API. Which pairing of NVIDIA software fits these two steps BEST?",
   "options": [
    "NVIDIA NIM to fine-tune the model, then NeMo Guardrails to serve it to thousands of users",
    "RAPIDS cuDF to fine-tune the model, then DCGM to serve the model's API",
    "TensorRT to fine-tune the model, then the NGC catalog to answer users' requests",
    "NeMo (e.g. NeMo Customizer with LoRA) to fine-tune; NIM to serve it"
   ],
   "answer": [
    3
   ],
   "explanation": "NeMo Customizer supports supervised fine-tuning and parameter-efficient LoRA, and NVIDIA's documentation says fine-tuned models can be deployed with NIM. NIM also loads LoRA adapters trained with NeMo for supported models. Memory hook: NeMo builds and customizes; NIM deploys.",
   "whyWrong": {
    "0": "NIM is the inference side. NeMo Guardrails adds safety and topic rails around an LLM application; it is not the serving engine.",
    "1": "cuDF prepares tabular data, and DCGM monitors GPUs. Neither fine-tunes or serves language models.",
    "2": "TensorRT optimizes trained models for inference, and NGC is a catalog to download software from. Neither trains models or answers API calls."
   },
   "lesson": "lessons/L03-1.html#customize",
   "source": {
    "label": "NVIDIA NeMo Customizer: about fine-tuning",
    "url": "https://docs.nvidia.com/nemo-platform/documentation/customizer-reference"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-015",
   "domain": "EAK",
   "objective": "EAK-7",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "Data scientists on a GPU workstation spend much of each day waiting for slow pandas joins and group-bys in their notebooks. They do not want to rewrite their code. Which option fits BEST?",
   "options": [
    "Rewrite the whole pipeline as hand-written CUDA C++ kernels tuned for the workstation's GPU",
    "Load cuDF's pandas accelerator mode (cudf.pandas), which runs supported pandas calls on the GPU with no code changes",
    "Convert the notebooks into TensorRT engines so that each DataFrame join and group-by runs as an optimized inference graph",
    "Hand the joins to NCCL so that each group-by is spread across the GPUs with all-reduce operations"
   ],
   "answer": [
    1
   ],
   "explanation": "Since RAPIDS 24.02, cuDF can accelerate existing pandas code with zero code changes: load the cudf.pandas extension in a notebook or run a script with python -m cudf.pandas. Supported operations run on the GPU and others fall back to the CPU automatically.",
   "whyWrong": {
    "0": "That could be fast, but it means rewriting everything, which is exactly what the team wants to avoid.",
    "2": "TensorRT optimizes trained neural networks for inference. It does not execute pandas DataFrame operations.",
    "3": "NCCL moves data between GPUs for collective operations in distributed training. It is not a DataFrame engine."
   },
   "lesson": "lessons/L05-1.html#cudax",
   "source": {
    "label": "NVIDIA blog: cuDF accelerates pandas with zero code changes",
    "url": "https://developer.nvidia.com/blog/rapids-cudf-accelerates-pandas-nearly-150x-with-zero-code-changes/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-016",
   "domain": "EAK",
   "objective": "EAK-7",
   "difficulty": "hard",
   "type": "multi",
   "stem": "A fraud model has passed validation. Which tasks belong to the DEPLOYMENT (inference) stage of the AI life cycle, rather than to data preparation or training? Select all that apply.",
   "options": [
    "Running backpropagation over the training set to update weights",
    "Cleaning and joining raw transaction records with RAPIDS cuDF",
    "Serving the model to applications through NVIDIA NIM or Dynamo-Triton",
    "Monitoring the live model and flagging accuracy drift",
    "Optimizing the trained model with TensorRT for lower latency"
   ],
   "answer": [
    2,
    3,
    4
   ],
   "explanation": "The life cycle runs from data preparation through training to deployment and monitoring. Optimization (TensorRT), serving (NIM, Dynamo and Dynamo-Triton, formerly Triton Inference Server) and production monitoring all happen after training. MLOps practices tie the stages together.",
   "whyWrong": {
    "0": "Backpropagation is how a model is trained; deployment uses the finished weights.",
    "1": "This is data preparation, which happens before training."
   },
   "lesson": "lessons/L05-1.html#workflow",
   "source": {
    "label": "NVIDIA glossary: MLOps",
    "url": "https://www.nvidia.com/en-us/glossary/mlops/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-017",
   "domain": "EAK",
   "objective": "EAK-7",
   "secondary": [
    "EAK-2"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "stem": "A provider serves a large reasoning LLM across many GPU nodes. Long prompts make prompt processing (prefill) heavy, long answers make token generation (decode) the bottleneck, and many requests share the same document prefix. Which NVIDIA software is designed to run prefill and decode on separate GPU pools and route requests to workers that already hold the matching KV cache?",
   "options": [
    "NVIDIA NCCL, which splits each prompt across GPUs with all-reduce operations",
    "NVIDIA DCGM, which sends each request to whichever GPU is currently coolest",
    "NVIDIA cuDNN, which stores earlier answers on disk so repeated questions are skipped",
    "NVIDIA Dynamo, with disaggregated serving and KV-aware routing"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA Dynamo is an open-source distributed inference framework. Disaggregated serving computes prefill on one pool of GPUs and moves the KV cache (via NIXL) to a decode pool, so each phase can scale separately, and the KV router sends requests to workers whose cache already overlaps the prompt. Naming note: Triton Inference Server is now Dynamo-Triton; older exam wording may still say Triton.",
   "whyWrong": {
    "0": "NCCL is a collective communication library used inside training and inference engines. It does not schedule requests or route them by KV cache.",
    "1": "DCGM monitors and manages GPU health. It does not serve or route inference requests.",
    "2": "cuDNN is a library of neural-network primitives. It has no request routing or answer cache."
   },
   "lesson": "lessons/L05-1.html#workflow",
   "source": {
    "label": "NVIDIA blog: introducing NVIDIA Dynamo",
    "url": "https://developer.nvidia.com/blog/introducing-nvidia-dynamo-a-low-latency-distributed-inference-framework-for-scaling-reasoning-ai-models/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-018",
   "domain": "EAK",
   "objective": "EAK-8",
   "difficulty": "medium",
   "type": "compare",
   "stem": "Compared with a GPU's general-purpose CUDA cores, what do Tensor Cores add?",
   "options": [
    "Extra CPU cores built into the GPU that run the operating system, so a GPU server no longer needs a separate host processor",
    "On-chip network ports that link GPUs in different servers without any network adapter in between",
    "Units that do mixed-precision matrix multiply-and-accumulate in a single operation, the core math of neural networks",
    "Extra memory chips that hold tensors on the GPU die, so the card no longer needs any HBM"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA describes Tensor Cores as specialized cores that perform mixed-precision matrix multiply and accumulate calculations in a single operation. Hundreds of them work in parallel on one GPU, which is why newer generations add lower-precision formats (FP16, BF16, FP8, FP4) to raise AI throughput.",
   "whyWrong": {
    "0": "Tensor Cores are compute units inside the GPU's streaming multiprocessors. Servers still need host CPUs to run the operating system.",
    "1": "Server-to-server links go through NICs and switches; GPU-to-GPU links inside a node or rack use NVLink. Neither is a Tensor Core.",
    "3": "Tensor Cores do arithmetic. Model weights and activations still live in the GPU's memory, such as HBM."
   },
   "lesson": "lessons/L07-2.html#arch",
   "source": {
    "label": "NVIDIA Tensor Cores",
    "url": "https://www.nvidia.com/en-gb/data-center/tensorcore/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-019",
   "domain": "EAK",
   "objective": "EAK-8",
   "secondary": [
    "INF-1"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "stem": "A recommender model's embedding tables are much larger than one GPU's HBM. On a standard x86 server, the GPU spends much of each batch waiting for data to cross PCIe from CPU memory. Which platform design attacks this bottleneck MOST directly?",
   "options": [
    "A Grace superchip (GH200 or GB200), whose ~900 GB/s coherent NVLink-C2C link lets the GPU use the large CPU memory",
    "Adding more x86 CPU cores to the same server so the processor can prepare each batch faster",
    "Swapping the GPU for a BlueField DPU, which has more onboard memory and handles AI math more efficiently",
    "Moving the embedding tables onto a shared network file system so that every node in the cluster can read one common copy"
   ],
   "answer": [
    0
   ],
   "explanation": "NVLink-C2C gives Grace Hopper and Grace Blackwell a memory-coherent CPU-GPU link of 900 GB/s, about 7x PCIe Gen5, so GPU threads can access the CPU's LPDDR5X memory without explicit copies. NVIDIA cites recommender (DLRM) data transfers over PCIe as a large share of batch time on x86 servers.",
   "whyWrong": {
    "1": "The wait is caused by the CPU-to-GPU link, not by too few CPU cores. More cores still push data through the same PCIe connection.",
    "2": "A DPU offloads networking, storage and security work. It is neither an AI accelerator nor a way to add GPU memory.",
    "3": "Reading over the network is far slower than local memory and would make the stalls worse, not better."
   },
   "lesson": "lessons/L07-2.html#superchips",
   "source": {
    "label": "NVIDIA GH200 Grace Hopper Superchip",
    "url": "https://www.nvidia.com/en-us/data-center/grace-hopper-superchip/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-020",
   "domain": "INF",
   "objective": "INF-1",
   "secondary": [
    "EAK-2"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A team will fine-tune an open 8-billion-parameter language model on 20,000 internal question-and-answer pairs using LoRA (parameter-efficient fine-tuning). The finance director has been sent a quote for a multi-rack, liquid-cooled GPU cluster. What hardware does the job realistically need?",
   "options": [
    "The same multi-rack cluster used to pretrain the model, because every fine-tuning job needs pretraining-class hardware",
    "Usually a single server with a few data-center GPUs, because LoRA trains only small adapter weights while the base model stays frozen",
    "CPU-only servers, because a fine-tuning run of this kind gains nothing from GPU acceleration",
    "A dedicated InfiniBand fabric across at least 64 nodes so that the adapter weights can be trained in parallel"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's NeMo Customizer documentation explains that PEFT methods such as LoRA train only a small number of parameters while the base model stays frozen, storing a few MB per task instead of tens of GB. Its sizing guide lists even full fine-tuning of an 8B model at a handful of GPUs, so a single multi-GPU server is the realistic starting point.",
   "whyWrong": {
    "0": "Pretraining a model from scratch and adapting it with LoRA differ by orders of magnitude in compute. The quote is sized for the wrong job.",
    "2": "Fine-tuning is still neural-network training and benefits greatly from GPUs; CPUs alone would be very slow.",
    "3": "The adapter is tiny. A large multi-node fabric adds cost without a matching benefit for a job of this size."
   },
   "lesson": "lessons/L03-1.html#customize",
   "source": {
    "label": "NVIDIA NeMo Customizer: customization concepts",
    "url": "https://docs.nvidia.com/nemo/microservices/26.3.1/customizer/about.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-021",
   "domain": "INF",
   "objective": "INF-1",
   "difficulty": "hard",
   "type": "tradeoff",
   "stem": "An enterprise wants GPUs in its existing air-cooled data center for a mix of work: inference on mid-sized models, video analytics, design visualization and occasional fine-tuning. It has no plans to pretrain frontier models. Which platform is the BEST fit?",
   "options": [
    "A GB200 NVL72 rack, because a rack-scale NVLink system is the best choice for every kind of AI workload",
    "Consumer gaming desktops with RTX graphics cards, placed on shelves in the server room",
    "CPU-only servers, because visualization and inference workloads do not gain from GPU acceleration",
    "NVIDIA RTX PRO Servers with RTX PRO 6000 Blackwell Server Edition GPUs"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA positions RTX PRO Servers, with up to eight RTX PRO 6000 Blackwell Server Edition GPUs, for enterprise data centers that need air-cooled, power-efficient platforms, combining AI with visual computing such as graphics, video and simulation. Rack-scale NVL72 systems target the largest models and need liquid cooling.",
   "whyWrong": {
    "0": "NVL72 is a liquid-cooled rack built for trillion-parameter training and inference. It would need new cooling and is far beyond this mixed, moderate workload.",
    "1": "Desktop gaming PCs are not built, certified or supported for data-center operation, management or multi-user workloads.",
    "2": "Both graphics and AI inference are classic GPU-accelerated workloads, so CPU-only servers would be the slowest choice."
   },
   "lesson": "lessons/L07-3.html#rtxpro",
   "source": {
    "label": "NVIDIA Enterprise RA: RTX PRO AI Factory components",
    "url": "https://docs.nvidia.com/enterprise-reference-architectures/rtx-pro-ai-factory/latest/components.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-022",
   "domain": "INF",
   "objective": "INF-2",
   "difficulty": "hard",
   "type": "trap",
   "stem": "A training job takes 64 hours on one 8-GPU server. A manager says: 'With eight servers it will always finish in exactly 8 hours, because scaling is linear.' Which statement BEST corrects this?",
   "options": [
    "Usually somewhat less than linear: GPUs exchange gradients every step, so interconnect speed and software such as NCCL decide how close it gets",
    "Speedup is always better than linear, because each added server also adds cache and memory, so eight servers will finish well under 8 hours",
    "Adding servers never helps, because one training job cannot be split across more than one machine, whatever the interconnect or software",
    "Scaling becomes perfectly linear as long as every server in the cluster uses exactly the same CPU model"
   ],
   "answer": [
    0
   ],
   "explanation": "Each added GPU brings communication overhead, so real scaling efficiency sits below 100%. NVIDIA's own results are often in the high 90s with tuned NCCL, fast fabrics and optimized software, which is excellent but still not exactly linear. Watch for absolute words such as 'always' and 'exactly'.",
   "whyWrong": {
    "1": "Super-linear speedup is rare and never guaranteed. 'Always' is the warning sign in both the manager's claim and this option.",
    "2": "Data, tensor and pipeline parallelism exist precisely to spread one job across many GPUs and servers.",
    "3": "CPU model matching is not what limits scaling. The cost of communication between GPUs is."
   },
   "lesson": "lessons/L07-3.html#scale",
   "source": {
    "label": "NVIDIA blog: LLM training across long-haul data center networks",
    "url": "https://developer.nvidia.com/blog/turbocharge-llm-training-across-long-haul-data-center-networks-with-nvidia-nemo-framework/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-023",
   "domain": "INF",
   "objective": "INF-2",
   "secondary": [
    "INF-9"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "stem": "A provider must serve a trillion-parameter mixture-of-experts model in real time. The experts are spread over many GPUs, and every generated token triggers heavy all-to-all traffic among them. Which infrastructure choice gives that traffic the largest high-bandwidth GPU domain?",
   "options": [
    "Several 8-GPU servers whose GPUs talk to each other only through PCIe switches",
    "Many single-GPU servers connected by standard 25 Gb/s Ethernet",
    "A GB200 NVL72 rack, in which 72 Blackwell GPUs share a single NVLink domain",
    "One DGX B200 with eight GPUs, since an NVLink domain can never extend beyond a single server"
   ],
   "answer": [
    2
   ],
   "explanation": "GB200 NVL72 connects 36 Grace CPUs and 72 Blackwell GPUs in a rack-scale, liquid-cooled design whose 72-GPU NVLink domain acts as a single massive GPU, with 1.8 TB/s of NVLink bandwidth per GPU. NVIDIA highlights it for real-time trillion-parameter inference and mixture-of-experts models.",
   "whyWrong": {
    "0": "PCIe offers a small fraction of NVLink bandwidth, so all-to-all expert traffic would stall.",
    "1": "Each GPU would be isolated, and 25 Gb/s Ethernet is far too slow for per-token all-to-all exchanges.",
    "3": "That was true of earlier designs, but NVLink Switch now extends one NVLink domain across a whole NVL72 rack."
   },
   "lesson": "lessons/L07-3.html#nvswitch",
   "source": {
    "label": "NVIDIA GB200 NVL72",
    "url": "https://www.nvidia.com/en-us/data-center/gb200-nvl72/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-024",
   "domain": "INF",
   "objective": "INF-3",
   "difficulty": "hard",
   "type": "tradeoff",
   "stem": "A company will put four air-cooled DGX B300 systems in each rack, about 58 kW average and 76 kW peak per rack, in a hall without direct-to-chip liquid cooling. Following NVIDIA's best-practice guidance, which cooling approach should it plan?",
   "options": [
    "Active rear-door heat exchangers on those racks, together with the facility water piping and coolant distribution they require",
    "Passive rear-door heat exchangers, because they need no fans or electrical power of their own",
    "Ordinary room air conditioning with no rack-level additions, as in a hall built for 10 kW racks",
    "Immersing the servers in tanks of dielectric fluid, which NVIDIA specifies as the standard for DGX B300"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA's data center best practices for DGX B300 recommend active rear-door heat exchangers (RDHx) to handle heat in high-density deployments of four systems per rack, and state that passive RDHx are not recommended. Lower-density layouts of two systems per rack can use traditional rack PDUs and unassisted air cooling.",
   "whyWrong": {
    "1": "NVIDIA's DGX B300 guidance states that passive rear-door heat exchangers are not recommended for these systems.",
    "2": "Racks at 58 to 76 kW far exceed what unassisted room air cooling designed for low-density racks can remove.",
    "3": "DGX B300 is offered in air-cooled form; NVIDIA's best practices specify active rear-door heat exchangers for high-density racks, not immersion."
   },
   "lesson": "lessons/L10-1.html#rear-door",
   "source": {
    "label": "NVIDIA: data center best practices with DGX B300",
    "url": "https://docs.nvidia.com/dgx-pdf/data-center-best-practices-with-dgx-b300-v1.pdf"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-025",
   "domain": "INF",
   "objective": "INF-3",
   "secondary": [
    "INF-6"
   ],
   "difficulty": "hard",
   "type": "trap",
   "stem": "Reviewing plans for DGX GB200 rack systems, a facilities manager says: 'These racks are liquid-cooled, so we can leave all air handling out of the new data hall.' Which statement is correct?",
   "options": [
    "Correct: liquid-cooled racks send all of their heat into the water loop, so no air cooling is needed anywhere in the hall",
    "Liquid cooling is optional, because GB200 racks can run fully air-cooled at the same density and performance",
    "Hybrid cooling: GPUs and CPUs use liquid cold plates, but other parts are air-cooled, so the hall still needs air handling",
    "The racks are submerged in immersion tanks, so air handling is needed only for the comfort of on-site staff"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's DGX SuperPOD reference architecture for GB200 says each rack uses hybrid cooling with both direct liquid cooling and air cooling: GPUs and CPUs are liquid-cooled and other components are air-cooled. Facility planning therefore needs both a liquid loop and air handling.",
   "whyWrong": {
    "0": "NVIDIA describes DGX GB200 cooling as hybrid. The most power-hungry parts are liquid-cooled and the rest are air-cooled.",
    "1": "GB200 NVL72 is a liquid-cooled rack-scale design. Running it on air alone at full density is not an option.",
    "3": "DGX GB200 uses direct-to-chip cold plates fed by manifolds, not immersion tanks."
   },
   "lesson": "lessons/L10-1.html#liquid",
   "source": {
    "label": "DGX SuperPOD with DGX GB200: architecture",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture-scalable-infrastructure-gb200/latest/dgx-superpod-architecture.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-026",
   "domain": "INF",
   "objective": "INF-4",
   "difficulty": "hard",
   "type": "trap",
   "stem": "A CFO says: 'Renting cloud GPUs is always cheaper than owning them, because there is no up-front capital cost.' The AI team expects to keep 64 GPUs busy almost around the clock for the next three years. Which response is BEST?",
   "options": [
    "Agreed: cloud is cheaper in every scenario, because providers buy hardware in bulk and pass on the savings",
    "Not necessarily: cloud suits bursty demand, but for steady multi-year use rental can cost more than owning, so compare total cost",
    "Owning hardware is always cheaper, so a company should never run AI workloads in the cloud",
    "The two cannot be compared at all, because cloud rental counts as a capital expense while owned servers count as an operating expense"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA notes that cloud needs less upfront capital and is pay-as-you-go, but that operating costs for a long-term project can escalate, while an on-premises purchase allows unlimited iteration once bought. Many organizations combine both, keeping steady work on premises and bursting to the cloud.",
   "whyWrong": {
    "0": "Bulk buying does not make renting cheaper in every case. 'Every scenario' ignores how utilization and duration change the economics.",
    "2": "This is just the opposite absolute. Cloud is often the better choice for short projects, bursts and fast starts.",
    "3": "This mixes up the terms: buying hardware is mainly capital expense and renting is operating expense. Either way, total cost can be compared."
   },
   "lesson": "lessons/L12-4.html#choose",
   "source": {
    "label": "NVIDIA blog: AI on premises vs in the cloud",
    "url": "https://blogs.nvidia.com/blog/whats-difference-between-ai-on-premises-in-the-cloud/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-027",
   "domain": "INF",
   "objective": "INF-4",
   "difficulty": "medium",
   "type": "compare",
   "stem": "How do on-premises GPU clusters and public cloud GPU capacity typically differ on data control and elasticity?",
   "options": [
    "On-premises capacity grows instantly with demand, whereas cloud capacity stays fixed for the length of the contract",
    "Only the public cloud can satisfy data-sovereignty rules, because the provider owns, certifies and audits all of the underlying hardware",
    "There is no meaningful difference, since both give the same elasticity and the same degree of control over data",
    "On premises keeps data behind your own firewall but expands only as fast as hardware arrives; cloud scales up or down quickly"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA's comparison notes that on-premises systems keep sensitive data, such as financial or healthcare records, behind the organization's firewall, but expansion is not immediate once capacity is maxed out. Cloud lets users scale clusters up or down quickly. Hybrid setups keep sensitive work on premises and burst to the cloud.",
   "whyWrong": {
    "0": "This reverses the two. Elastic scaling is the cloud's strength; an on-premises cluster has a hard ceiling until new hardware arrives.",
    "1": "Organizations with strict sovereignty or privacy rules often find on-premises systems easier to manage, since the data never leaves their site.",
    "2": "The models differ on exactly these two points, which is why many organizations use a hybrid approach."
   },
   "lesson": "lessons/L12-4.html#onprem",
   "source": {
    "label": "NVIDIA blog: AI on premises vs in the cloud",
    "url": "https://blogs.nvidia.com/blog/whats-difference-between-ai-on-premises-in-the-cloud/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-028",
   "domain": "INF",
   "objective": "INF-5",
   "difficulty": "hard",
   "type": "multi",
   "stem": "An architect is drafting the bill of materials for a 32-node GPU training cluster based on an NVIDIA reference architecture. Which elements belong in the design? Select all that apply.",
   "options": [
    "A hypervisor on every compute node, since the design requires all training to run inside VMs",
    "Management (head) nodes, plus an out-of-band network to the nodes' BMCs",
    "One shared 1 GbE network for compute, storage and management traffic, to save switch ports",
    "A high-performance shared storage system reached over its own storage network",
    "GPU compute nodes joined by a dedicated high-speed compute fabric (InfiniBand or Spectrum-X Ethernet)"
   ],
   "answer": [
    1,
    3,
    4
   ],
   "explanation": "NVIDIA describes the DGX SuperPOD architecture as a combination of DGX systems, InfiniBand and Ethernet networking, management nodes and storage. Compute, storage, in-band management and out-of-band management traffic each get their own network so they do not interfere.",
   "whyWrong": {
    "0": "DGX reference architectures are built for bare-metal distributed training that scales across nodes without virtualization.",
    "2": "Reference designs separate these networks, and 1 GbE is far too slow for GPU-to-GPU or storage traffic."
   },
   "lesson": "lessons/L11-1.html#basepod-stack",
   "source": {
    "label": "DGX SuperPOD with DGX GB200: architecture",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture-scalable-infrastructure-gb200/latest/dgx-superpod-architecture.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-029",
   "domain": "INF",
   "objective": "INF-5",
   "difficulty": "medium",
   "type": "tradeoff",
   "stem": "Each DGX node in a cluster has several terabytes of local NVMe drives, and the cluster also has a shared parallel file system. What is the BEST use of the local NVMe drives?",
   "options": [
    "As the only copy of the training data and checkpoints, which makes the shared file system unnecessary",
    "As swap space, so the GPUs can page their HBM out to disk whenever a model does not fit",
    "As a cache or staging area for data read from shared storage, so later epochs read locally instead of across the network",
    "Left empty, because reading training data from local drives slows GPU training down"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's DGX SuperPOD storage guidance says the system's local NVMe storage can be used for caching or staging data, and that reading from cache can be an order of magnitude faster than from remote storage. DGX systems can cache shared data on local NVMe automatically (for example with cachefilesd). The shared parallel file system stays the system of record.",
   "whyWrong": {
    "0": "Local drives are visible to one node only and are lost with it. Other nodes could not read the data or reload checkpoints.",
    "1": "Local NVMe is not used to extend GPU memory this way, and disk paging would be far too slow for training.",
    "3": "Local NVMe is faster to read than remote storage, so leaving it unused wastes a fast cache tier."
   },
   "lesson": "lessons/L09-1.html#hierarchy",
   "source": {
    "label": "DGX SuperPOD H100: storage architecture",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture-scalable-infrastructure-h100/latest/storage-architecture.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-030",
   "domain": "INF",
   "objective": "INF-6",
   "secondary": [
    "INF-3"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A colocation provider is preparing a hall for direct-to-chip liquid-cooled GPU racks. Coolant in the racks' technology cooling loop must hand its heat to the building's facility water loop without the two fluids mixing. Which component does this?",
   "options": [
    "A coolant distribution unit (CDU) with a liquid-to-liquid heat exchanger",
    "A rear-door heat exchanger fitted to each rack",
    "A computer room air handler (CRAH) in the hall",
    "An uninterruptible power supply (UPS) per row"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA explains that direct-to-chip liquid cooling moves heat into a technology cooling system loop, which passes through a coolant distribution unit with a liquid-to-liquid heat exchanger and finally into the facility cooling loop. Planning CDUs, the technology loop and the facility water system is part of preparing a liquid-cooled site.",
   "whyWrong": {
    "1": "A rear-door heat exchanger cools the hot exhaust air of air-cooled servers. It does not link a direct-to-chip coolant loop to facility water.",
    "2": "A CRAH moves and cools room air. It does not exchange heat between two liquid loops.",
    "3": "A UPS keeps power flowing during outages. It plays no part in moving heat."
   },
   "lesson": "lessons/L10-1.html#rear-door",
   "source": {
    "label": "NVIDIA blog: Blackwell liquid cooling and water efficiency",
    "url": "https://blogs.nvidia.com/blog/blackwell-platform-water-efficiency-liquid-cooling-data-centers-ai-factories/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-031",
   "domain": "INF",
   "objective": "INF-6",
   "secondary": [
    "INF-4"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A bank has bought DGX systems, but its own server rooms cannot supply the power density or the liquid cooling they need, and building a new hall would take two years. It still wants to own and operate the hardware. Which option fits BEST?",
   "options": [
    "Cancel the purchase and run every workload on rented cloud instances instead",
    "Host the systems with a partner in NVIDIA's DGX-Ready Colocation Data Center program",
    "Install the systems in the current rooms and permanently cap the GPUs' power so they fit",
    "Place one system in each branch office so that no single room carries the full load"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's DGX-Ready Colocation Data Center program certifies partner data centers that provide high-density power, interconnectivity and liquid-cooling options for DGX deployments. The customer owns the systems while the partner supplies a ready facility.",
   "whyWrong": {
    "0": "That gives up the ownership and control the bank wants and wastes the hardware it has already bought.",
    "2": "Power caps cost performance, and the rooms still could not cool the systems properly at density.",
    "3": "Scattering nodes across sites breaks the high-speed cluster fabric and makes operations harder."
   },
   "lesson": "lessons/L10-1.html#colo",
   "source": {
    "label": "NVIDIA DGX-Ready Colocation Data Centers",
    "url": "https://www.nvidia.com/en-us/data-center/colocation-partners/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-032",
   "domain": "INF",
   "objective": "INF-7",
   "secondary": [
    "INF-5"
   ],
   "difficulty": "hard",
   "type": "scenario",
   "stem": "In a DGX SuperPOD compute fabric, each node has eight compute NICs, one per GPU. NIC 1 of every node goes to the same leaf switch, NIC 2 of every node to the next leaf, and so on. What is this layout called, and why is it used?",
   "options": [
    "An oversubscribed topology, which saves money on switches by letting many nodes share a small number of uplinks",
    "An out-of-band management network, used so that administrators can reach each GPU's BMC",
    "A storage fabric, used to stripe each checkpoint across eight separate file servers at once",
    "Rail-optimized: same-position GPUs on different nodes are one leaf switch apart, which keeps collectives fast"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA's DGX SuperPOD reference architectures describe the compute fabric as rail-optimized, non-blocking and full fat-tree. Same-index NICs from all nodes in a scalable unit connect to the same leaf (rail), so most collective traffic between matching GPUs stays one switch hop away; traffic between rails crosses the spine.",
   "whyWrong": {
    "0": "The SuperPOD compute fabric is a non-blocking full fat tree. Oversubscription would slow collective traffic, the opposite of the goal.",
    "1": "The out-of-band network connects BMCs over separate, slower links. Compute NICs carry GPU traffic.",
    "2": "Storage uses its own fabric with its own connections. The eight compute NICs serve GPU-to-GPU traffic."
   },
   "lesson": "lessons/L11-1.html#topology",
   "source": {
    "label": "DGX SuperPOD B200 reference architecture (PDF)",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture-scalable-infrastructure-b200/latest/_downloads/4b3d3302fa4fc6854b595ccff50b9932/RA11334001-DSPB200-ReferenceArch.pdf"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-033",
   "domain": "INF",
   "objective": "INF-7",
   "difficulty": "hard",
   "type": "tradeoff",
   "stem": "To save money, an architect proposes sending dataset reads and checkpoint writes over the same switch ports as GPU-to-GPU gradient traffic in a training cluster. What is the strongest reason NVIDIA reference architectures keep a separate storage fabric?",
   "options": [
    "Because storage traffic cannot use RDMA at all, so it has to run over an entirely different protocol stack and switches",
    "So bursts of storage I/O, such as checkpoint writes, do not slow latency-sensitive GPU collective traffic",
    "Because GPUs in any server are physically unable to read files through the NICs used for computation",
    "Because auditors require separate fabrics, even though combining them would perform just as well"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's DGX SuperPOD reference architecture states that the storage fabric is independent of the compute fabric to maximize the performance of both storage and applications. A big checkpoint flush sharing ports with all-reduce traffic would slow every training step.",
   "whyWrong": {
    "0": "Storage in these designs does use RDMA, over InfiniBand or RoCE. Protocol is not the reason for the split.",
    "2": "That is not a physical limit. The concern is contention and performance, not capability.",
    "3": "The separation is a performance decision, not a paperwork requirement."
   },
   "lesson": "lessons/L11-1.html#topology",
   "source": {
    "label": "DGX SuperPOD B200 reference architecture (PDF)",
    "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture-scalable-infrastructure-b200/latest/_downloads/4b3d3302fa4fc6854b595ccff50b9932/RA11334001-DSPB200-ReferenceArch.pdf"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-034",
   "domain": "INF",
   "objective": "INF-8",
   "difficulty": "medium",
   "type": "compare",
   "stem": "In an InfiniBand fabric, what does the subnet manager (for example OpenSM, or the one built into NVIDIA UFM) do?",
   "options": [
    "It encrypts every packet travelling between GPUs so that different tenants on the fabric cannot read one another's data",
    "It schedules training jobs onto the nodes that currently have free GPUs",
    "It translates InfiniBand packets into Ethernet frames so the fabric can reach the internet",
    "It discovers the topology, assigns local identifiers (LIDs) to ports and computes the switches' routing tables"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA documents the subnet manager's duties as discovering the physical topology, assigning LIDs to end nodes, switches and routers, establishing paths, and sweeping the subnet for changes. Switches forward packets using the routing tables it configures. Each subnet needs one active subnet manager.",
   "whyWrong": {
    "0": "Encryption is not the subnet manager's job. It configures addressing and routing for the fabric.",
    "1": "Placing jobs on nodes is the work of a workload manager such as Slurm.",
    "2": "Bridging to Ethernet needs a gateway device. The subnet manager manages the InfiniBand subnet itself."
   },
   "lesson": "lessons/L08-2.html#infiniband",
   "source": {
    "label": "NVIDIA: security in InfiniBand (subnet manager)",
    "url": "https://docs.nvidia.com/networking/display/nvidiainfinibandsecurityoverviewandguidelines/security+in+infiniband"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-035",
   "domain": "INF",
   "objective": "INF-8",
   "difficulty": "hard",
   "type": "trap",
   "stem": "An Ethernet AI fabric uses classic ECMP, which hashes each flow onto one of several equal-cost paths. During all-reduce, a few very large flows keep landing on the same links while other links sit almost idle. Which statement explains the problem and NVIDIA's remedy?",
   "options": [
    "Per-flow hashing lets a few huge flows collide; Spectrum-X uses per-packet adaptive routing, and the SuperNIC reorders packets",
    "ECMP already spreads every individual packet evenly across all the links, so the idle links must be faulty and should be replaced",
    "RoCE causes flows to collide, so the fix is to turn off RDMA and send gradients over plain TCP",
    "Adaptive routing exists only in InfiniBand, so the only remedy is to replace the Ethernet fabric with InfiniBand"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA explains that AI traffic consists of few, very large synchronized flows, so ECMP's static flow hashing causes collisions and stragglers. Spectrum-X switches use per-packet adaptive routing to steer traffic away from congestion, and SuperNICs reorder packets on arrival so the application sees them in order.",
   "whyWrong": {
    "1": "ECMP balances by flow, not by packet. With only a few huge flows, hash collisions are expected even when every link is healthy.",
    "2": "RoCE is not the cause; Spectrum-X is built on RoCE. Dropping RDMA would add CPU overhead and latency.",
    "3": "Spectrum-X brings adaptive routing to Ethernet. InfiniBand also offers it, but replacement is not the only remedy."
   },
   "lesson": "lessons/L08-3.html#adaptive",
   "source": {
    "label": "NVIDIA blog: how Spectrum-X Ethernet rewrites the rules",
    "url": "https://developer.nvidia.com/blog/giga-scale-ai-ethernet-evolution-spectrum-x-ethernet-rewrites-rules/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-036",
   "domain": "INF",
   "objective": "INF-9",
   "difficulty": "hard",
   "type": "compare",
   "stem": "NVIDIA Quantum-X Photonics and Spectrum-X Photonics switches use co-packaged optics (CPO). How do they differ from switches that rely on pluggable optical transceivers?",
   "options": [
    "They replace optical fiber with copper cabling throughout, so no optical parts are needed at all",
    "They convert InfiniBand traffic into Ethernet inside the switch, so that a single switch model can serve both kinds of fabric",
    "The optics sit in the switch chip's package, cutting power per port and using fewer lasers, which also improves resiliency",
    "They move the optics into each GPU package, so GPUs connect to the network without any NIC or SuperNIC"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA's silicon photonics switches replace pluggable transceivers with optics on the same package as the switch ASIC. NVIDIA cites several times better power efficiency, four times fewer lasers and much higher network resiliency than pluggable designs.",
   "whyWrong": {
    "0": "It is the reverse: CPO moves optics closer to the switch silicon. Links between switches still run over fiber.",
    "1": "Quantum-X Photonics is an InfiniBand switch and Spectrum-X Photonics is an Ethernet switch. They are separate families.",
    "3": "CPO here is in the switches. Servers still connect through NICs or SuperNICs."
   },
   "lesson": "lessons/L08-3.html#photonics",
   "source": {
    "label": "NVIDIA silicon photonics networking",
    "url": "https://www.nvidia.com/en-us/networking/products/silicon-photonics/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-037",
   "domain": "INF",
   "objective": "INF-9",
   "difficulty": "hard",
   "type": "scenario",
   "stem": "A provider's training cluster has hit the power limit of its building, so new GPU capacity is going into a second data center 10 km away. It wants both sites to behave as one training fabric over Ethernet, with congestion control that accounts for the distance. Which NVIDIA technology is designed for this 'scale-across' need?",
   "options": [
    "NVIDIA Spectrum-XGS Ethernet",
    "NVLink, stretched between the two buildings to form one large NVLink domain",
    "BlueField-3 DPUs installed in place of the network switches at both sites",
    "PCIe Gen5 cables run directly between the servers in the two buildings"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA introduced Spectrum-XGS Ethernet (August 2025) as scale-across technology that joins distributed data centers into one AI factory, adding to scale-up (NVLink) and scale-out (InfiniBand or Spectrum-X Ethernet). It uses distance-aware congestion control and adaptive routing on the same Spectrum-X switches and SuperNICs.",
   "whyWrong": {
    "1": "NVLink is the scale-up interconnect inside a server or rack-scale system, not a link between data centers.",
    "2": "DPUs sit in servers and offload infrastructure services. They are endpoints, not a fabric that links sites.",
    "3": "PCIe connects devices inside a server over very short distances. It cannot link data centers kilometres apart."
   },
   "lesson": "lessons/L08-3.html#since",
   "source": {
    "label": "NVIDIA news: Spectrum-XGS Ethernet",
    "url": "https://nvidianews.nvidia.com/news/nvidia-introduces-spectrum-xgs-ethernet-to-connect-distributed-data-centers-into-giga-scale-ai-super-factories"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-038",
   "domain": "INF",
   "objective": "INF-10",
   "difficulty": "hard",
   "type": "compare",
   "stem": "An NVIDIA reference design puts one BlueField-3 DPU in each GPU server for north-south traffic and several BlueField-3 SuperNICs for east-west GPU traffic. Which statement BEST describes the split?",
   "options": [
    "They are the same card under two labels, so at default settings either one performs both the north-south and east-west roles equally well",
    "The SuperNICs run the tenants' AI models, while the DPU replaces the host CPU and runs the operating system",
    "The DPU runs infrastructure services (networking, storage, security) on its Arm cores; the SuperNICs carry fast RoCE GPU-to-GPU traffic",
    "The DPU carries GPU-to-GPU gradient traffic, while the SuperNICs serve web requests from end users"
   ],
   "answer": [
    2
   ],
   "explanation": "In NVIDIA's RTX PRO AI Factory reference design each server has one BlueField-3 DPU for the north-south network and four BlueField-3 SuperNICs for east-west compute traffic. NVIDIA's documentation lists NIC mode (Arm cores inactive) as the SuperNIC default and DPU mode (Arm cores running services) as the DPU default.",
   "whyWrong": {
    "0": "They share silicon but ship differently: DPU SKUs default to DPU mode with active Arm cores, and SuperNIC SKUs default to NIC mode for GPU traffic.",
    "1": "Neither device runs the AI model, which is the GPUs' job, and the DPU does not replace the host CPU.",
    "3": "This reverses the roles: SuperNICs handle east-west GPU traffic, and the DPU sits on the north-south path."
   },
   "lesson": "lessons/L07-4.html#supernic",
   "source": {
    "label": "NVIDIA reference architecture: RTX PRO AI Factory components",
    "url": "https://docs.nvidia.com/reference-architectures/rtx-pro-ai-factory/components"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-039",
   "domain": "INF",
   "objective": "INF-10",
   "difficulty": "hard",
   "type": "multi",
   "stem": "A cloud provider's host CPUs spend many cores on infrastructure work. Which tasks can a BlueField DPU offload and accelerate so those cores are freed for tenant applications? Select all that apply.",
   "options": [
    "The matrix multiplications of model training",
    "Storage virtualization, such as NVMe over Fabrics",
    "Security services, such as inline encryption and firewalling",
    "Virtual switching, such as the Open vSwitch (OVS) data path",
    "Holding model weights in place of GPU HBM"
   ],
   "answer": [
    1,
    2,
    3
   ],
   "explanation": "NVIDIA's BlueField-3 datasheet says the DPU offloads, accelerates and isolates software-defined networking, storage, security and management functions. Examples include OVS hardware offload, NVMe-oF and NVMe/TCP acceleration and distributed firewalls, all programmable through DOCA.",
   "whyWrong": {
    "0": "Training math runs on GPUs and their Tensor Cores. DPUs handle infrastructure work, not model computation.",
    "4": "A DPU's memory serves its own Arm cores. It does not add memory to the GPUs."
   },
   "lesson": "lessons/L07-4.html#use-cases",
   "source": {
    "label": "NVIDIA BlueField-3 DPU datasheet",
    "url": "https://www.nvidia.com/content/dam/en-zz/Solutions/Data-Center/documents/datasheet-nvidia-bluefield-3-dpu.pdf"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-040",
   "domain": "OPS",
   "objective": "OPS-1",
   "secondary": [
    "INF-8"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A cluster's network team needs fabric-wide visibility of its InfiniBand network: per-port error and congestion counters, link-quality trends that reveal marginal cables, and threshold alerts. Which NVIDIA tool is built for this?",
   "options": [
    "NVIDIA DCGM",
    "NVIDIA NetQ",
    "Slurm's node-status commands",
    "NVIDIA UFM (Unified Fabric Manager)"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA UFM combines real-time network telemetry with analytics for InfiniBand data centers. UFM Telemetry collects counters such as bit error rate, congestion, temperature and retransmissions for every port, so operators can find marginal cables and set threshold alerts. NVIDIA's observability guidance pairs UFM with InfiniBand and NetQ with Spectrum Ethernet.",
   "whyWrong": {
    "0": "DCGM monitors GPUs (temperature, power, errors, utilization). It does not watch InfiniBand switch ports and cables.",
    "1": "NetQ is NVIDIA's monitoring tool for Ethernet (Spectrum) fabrics. InfiniBand fabrics use UFM.",
    "2": "Slurm reports node and partition states for scheduling. It has no view of fabric port counters."
   },
   "lesson": "lessons/L13-1.html#mission-control",
   "source": {
    "label": "NVIDIA UFM telemetry",
    "url": "https://docs.nvidia.com/networking/display/infinibandclusterbringupprocedure/ufm-telemetry"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-041",
   "domain": "OPS",
   "objective": "OPS-1",
   "secondary": [
    "OPS-2"
   ],
   "difficulty": "hard",
   "type": "tradeoff",
   "stem": "Administrators must roll out a GPU firmware and driver update to 256 Slurm-managed nodes that are busy with jobs. Which rollout plan is BEST?",
   "options": [
    "Update all 256 nodes at the same moment while jobs are running, then reboot every node together",
    "Batches: drain each batch in Slurm, update and validate it (for example with DCGM diagnostics), then resume it",
    "Install on every node and skip validation, since a successful install proves the node is healthy",
    "Update only the head nodes, because the compute nodes inherit their GPU firmware from the head nodes automatically at next boot"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's DGX SuperPOD administration guide says a node should be drained if it is unhealthy or before maintenance that requires no jobs to be running. Draining lets current jobs finish while the scheduler stops placing new ones. Batching limits risk, and DCGM diagnostics confirm a node is ready before it takes jobs again.",
   "whyWrong": {
    "0": "This kills running jobs, takes the whole cluster down at once and leaves no chance to catch a bad update early.",
    "2": "An install can succeed while the node still fails under load. Diagnostics before returning nodes to service catch that.",
    "3": "GPU firmware lives on each node's hardware. Head nodes can push software images, but each node must be updated and checked."
   },
   "lesson": "lessons/L13-1.html#provisioning",
   "source": {
    "label": "DGX SuperPOD administration guide: managing Slurm",
    "url": "https://docs.nvidia.com/dgx-superpod/administration-guide-dgx-superpod/latest/managing-slurm.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-042",
   "domain": "OPS",
   "objective": "OPS-1",
   "difficulty": "medium",
   "type": "compare",
   "stem": "An automation team wants to read power and thermal sensors, check component health and push firmware to DGX systems through their BMCs, using a standard RESTful API over HTTPS with JSON. Which interface is designed for this?",
   "options": [
    "Redfish, the DMTF standard API that the DGX BMC supports",
    "nvidia-smi, run inside each node's operating system",
    "The Slurm REST API",
    "NVIDIA NIM's OpenAI-compatible API"
   ],
   "answer": [
    0
   ],
   "explanation": "NVIDIA's DGX user guides state that the system firmware supports Redfish, DMTF's standard set of APIs for managing and monitoring a platform, enabled by default in the BMC. It covers sensor and health data, BIOS and BMC settings and out-of-band firmware updates. Base Command Manager also integrates with BMCs through Redfish.",
   "whyWrong": {
    "1": "nvidia-smi is an in-band tool that needs the OS running. It does not provide the BMC's out-of-band REST interface.",
    "2": "Slurm's REST interface manages jobs and nodes for scheduling. It does not read hardware sensors or update firmware.",
    "3": "NIM's API serves AI model inference requests. It has nothing to do with server hardware management."
   },
   "lesson": "lessons/L13-1.html#provisioning",
   "source": {
    "label": "NVIDIA DGX B200 user guide: Redfish APIs",
    "url": "https://docs.nvidia.com/dgx/dgxb200-user-guide/redfish-api-supp.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-043",
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "medium",
   "type": "scenario",
   "stem": "A data scientist deploys a pod on a Kubernetes cluster that runs the NVIDIA GPU Operator. The pod starts, but the code inside cannot see any GPU. Her manifest requests only CPU and memory. What should she add?",
   "options": [
    "A Slurm job script, because Kubernetes is unable to place GPU workloads at all",
    "Root access, so she can install the GPU driver inside her own container image",
    "A DCGM Exporter sidecar container, which is the component that assigns GPUs to pods",
    "A request for the nvidia.com/gpu resource advertised by the NVIDIA device plugin"
   ],
   "answer": [
    3
   ],
   "explanation": "The NVIDIA Kubernetes device plugin registers each GPU as an extended resource named nvidia.com/gpu. A pod gets GPUs only when it requests that resource, and the scheduler then places it on a node with free GPUs. The GPU Operator installs the driver, container toolkit, device plugin and DCGM Exporter on every GPU node.",
   "whyWrong": {
    "0": "Kubernetes schedules GPU workloads routinely once the device plugin advertises GPUs as a resource.",
    "1": "With the GPU Operator the driver is managed on the host. Users do not install drivers inside their images.",
    "2": "DCGM Exporter publishes GPU metrics for monitoring. It does not allocate GPUs."
   },
   "lesson": "lessons/L14-1.html#gpu-operator",
   "source": {
    "label": "NVIDIA GPU Operator: getting started",
    "url": "https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/getting-started.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-044",
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "hard",
   "type": "trap",
   "stem": "A team submits a 16-pod distributed training job on a busy Kubernetes cluster that uses the default scheduler. Twelve pods start and hold their GPUs while the other four wait, so the job makes no progress and blocks other teams. Which statement is correct?",
   "options": [
    "Kubernetes' default scheduler already gang-schedules all of a job's pods together, so the cluster must simply be misconfigured",
    "Switching the GPUs to MIG mode forces all pods of a job to start at the same time",
    "Default Kubernetes scheduling places pods one by one; a gang scheduler such as KAI Scheduler starts all pods together or none",
    "This cannot happen on Kubernetes at all; partial starts of a job are a problem that only Slurm clusters have"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA explains that distributed workloads can deadlock under the default scheduler when only some pods fit, because placed pods hold GPUs while waiting for peers. KAI Scheduler, open-sourced from NVIDIA Run:ai under Apache 2.0, adds gang scheduling, fair share, queues and topology-aware placement. Naming note: NVIDIA open-sourced the full Run:ai platform in 2026; the exam may still say 'Run:ai'.",
   "whyWrong": {
    "0": "The default scheduler does not gang-schedule. Partial placement like this is exactly the problem gang scheduling solves.",
    "1": "MIG partitions GPUs into isolated instances. It has nothing to do with starting a job's pods together.",
    "3": "It happens on Kubernetes precisely because pods are scheduled individually. Slurm allocates all of a job's nodes before it starts."
   },
   "lesson": "lessons/L14-1.html#runai",
   "source": {
    "label": "NVIDIA blog: open-sourcing the Run:ai scheduler (KAI)",
    "url": "https://developer.nvidia.com/blog/nvidia-open-sources-runai-scheduler-to-foster-community-collaboration/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-045",
   "domain": "OPS",
   "objective": "OPS-2",
   "difficulty": "medium",
   "type": "multi",
   "stem": "A company's models are trained in notebooks and copied to servers by hand, and nobody can say which model version is in production. Which MLOps practices would fix this? Select all that apply.",
   "options": [
    "Versioning models and the data used to train them",
    "Monitoring deployed models and retraining them when performance drifts",
    "Turning off production logging to reduce overhead",
    "Letting each data scientist deploy straight from a laptop",
    "Automated pipelines that test and deploy models (CI/CD for ML)"
   ],
   "answer": [
    0,
    1,
    4
   ],
   "explanation": "NVIDIA describes MLOps as the principles, practices, culture and tools for developing, deploying and maintaining production ML systems, with an emphasis on automation, collaboration and continuous improvement across the life cycle, including monitoring models in production.",
   "whyWrong": {
    "2": "MLOps depends on observability. Removing logs makes it harder to know what is running and how it performs.",
    "3": "Ad-hoc manual deployment is the problem. MLOps replaces it with repeatable, automated, reviewed releases."
   },
   "lesson": "lessons/L14-1.html#mlops",
   "source": {
    "label": "NVIDIA glossary: MLOps",
    "url": "https://www.nvidia.com/en-us/glossary/mlops/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-046",
   "domain": "OPS",
   "objective": "OPS-3",
   "difficulty": "hard",
   "type": "trap",
   "stem": "An operator sees a small, slowly growing count of correctable ECC errors in one GPU's memory, with no uncorrectable errors, and proposes an immediate hardware return (RMA). What is the BEST assessment?",
   "options": [
    "Any ECC error means corrupted results, so every job that ran on that GPU must be discarded and rerun",
    "ECC corrects these errors as they occur, so results stay valid; watch the trend and row remapping, and act on uncorrectable errors",
    "ECC errors come from the network fabric, so the node's InfiniBand cables should be replaced first",
    "Correctable errors can be ignored permanently, because a memory row with correctable errors can never develop an uncorrectable problem later"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA's documentation explains that GPUs remap rows of memory when a single uncorrectable or several correctable ECC errors occur on the same row. Uncorrectable errors trigger error containment and page offlining and recommend draining and resetting the GPU. A few corrected errors call for monitoring, not immediate replacement.",
   "whyWrong": {
    "0": "Correctable errors are corrected by the hardware before data is used. That is what 'correctable' means.",
    "2": "ECC counters here describe the GPU's own memory. They are unrelated to network cables.",
    "3": "Repeated correctable errors on the same row trigger row remapping and can signal degrading memory, so trends matter."
   },
   "lesson": "lessons/L13-1.html#resources",
   "source": {
    "label": "NVIDIA-SMI documentation (ECC and row remapping)",
    "url": "https://docs.nvidia.com/deploy/nvidia-smi/index.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-047",
   "domain": "OPS",
   "objective": "OPS-3",
   "secondary": [
    "INF-3"
   ],
   "difficulty": "medium",
   "type": "scenario",
   "stem": "On one node, GPU clocks have fallen to about half their normal speed during training, GPU temperature is unusually high, and DCGM shows the HW thermal slowdown clock event reason as active. Other nodes in the same rack look normal. What should be investigated first?",
   "options": [
    "A Slurm configuration setting that caps the clock speed of every job's GPUs",
    "Congestion on the compute fabric that delays the gradient exchanges between this node and the rest of the cluster",
    "A model that is too small to keep the GPUs busy, leaving most of them idle",
    "A cooling fault at that node, such as blocked airflow, a failed fan or a liquid-cooling problem"
   ],
   "answer": [
    3
   ],
   "explanation": "NVIDIA defines HW thermal slowdown as cutting core clocks by a factor of two or more because temperature is too high. Seeing it on one node while neighbours are fine points to a local cooling fault. Clock event reasons are among the most useful GPU metrics to track alongside temperature and power.",
   "whyWrong": {
    "0": "Slurm does not raise GPU temperatures or trigger thermal slowdown, and the other nodes run the same configuration normally.",
    "1": "Network congestion shows up as waiting on communication, not as hot GPUs reporting a thermal slowdown reason.",
    "2": "An under-used GPU runs cooler, not hotter, and would not report thermal slowdown."
   },
   "lesson": "lessons/L13-1.html#telemetry",
   "source": {
    "label": "NVIDIA DCGM field constants (clock event reasons)",
    "url": "https://docs.nvidia.com/datacenter/dcgm/latest/dcgm-api/dcgm-api-field-constants.html"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-048",
   "domain": "OPS",
   "objective": "OPS-3",
   "difficulty": "medium",
   "type": "tradeoff",
   "stem": "An administrator responsible for 300 GPU nodes logs in to them one at a time to run nvidia-smi. She wants continuous health watches across the fleet, policy-based alerts on GPU errors, and diagnostics she can run before nodes take new jobs. Which tool fits BEST?",
   "options": [
    "A cron job on every node that runs nvidia-smi and writes its output to a local text file",
    "NCCL performance tests, run once a month across all nodes",
    "NVIDIA DCGM (Data Center GPU Manager), integrated with the cluster's monitoring and scheduling tools",
    "NVIDIA UFM, configured to watch the GPUs through the InfiniBand switches"
   ],
   "answer": [
    2
   ],
   "explanation": "NVIDIA describes DCGM as a suite for managing and monitoring data-center GPUs in clusters, with active health monitoring, diagnostics, alerts, governance policies and power and clock management, designed to plug into cluster management, scheduling and monitoring tools. nvidia-smi is a per-node command-line utility.",
   "whyWrong": {
    "0": "This collects snapshots, but it offers no health policies, diagnostics or cluster-wide view; it is the weakest fit for the stated goals.",
    "1": "NCCL tests measure collective communication bandwidth. They are not continuous health monitoring or GPU diagnostics.",
    "3": "UFM manages and monitors the InfiniBand fabric. It does not report GPU health."
   },
   "lesson": "lessons/L13-1.html#telemetry",
   "source": {
    "label": "NVIDIA DCGM",
    "url": "https://developer.nvidia.com/dcgm"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-049",
   "domain": "OPS",
   "objective": "OPS-4",
   "difficulty": "hard",
   "type": "multi",
   "stem": "Which statements about NVIDIA Multi-Instance GPU (MIG) are correct? Select all that apply.",
   "options": [
    "It works only on supported GPUs, starting with the Ampere architecture; not every NVIDIA GPU offers it",
    "No setup is needed, because every GPU always runs in seven-way MIG mode",
    "It splits a supported GPU into as many as seven instances, each with its own memory, cache and compute",
    "A fault in one MIG instance is kept away from workloads in the other instances",
    "All instances share one memory pool that is reassigned among them second by second"
   ],
   "answer": [
    0,
    2,
    3
   ],
   "explanation": "NVIDIA states that MIG can partition a GPU into as many as seven instances, each fully isolated with its own high-bandwidth memory, cache and compute cores, giving guaranteed quality of service and fault isolation. MIG started with the Ampere architecture and is offered on supported GPUs such as Hopper, Blackwell and Rubin data-center parts.",
   "whyWrong": {
    "1": "MIG mode must be enabled and instance sizes chosen; a GPU can also run whole, without MIG.",
    "4": "That describes time-based sharing. MIG gives each instance dedicated memory and its own path through the memory system."
   },
   "lesson": "lessons/L05-1.html#vgpu-modes",
   "source": {
    "label": "NVIDIA Multi-Instance GPU (MIG)",
    "url": "https://www.nvidia.com/en-eu/technologies/multi-instance-gpu/"
   },
   "verified": "2026-12-04"
  },
  {
   "id": "M2-050",
   "domain": "OPS",
   "objective": "OPS-4",
   "difficulty": "hard",
   "type": "scenario",
   "stem": "A hospital runs inference services for three departments in separate VMs on one vSphere host with a MIG-capable data-center GPU. Each department has a latency SLA, and none may be slowed down by another department's traffic spikes. Which vGPU setup fits BEST?",
   "options": [
    "Time-sliced vGPU across the whole GPU, which gives each VM turns on the full device",
    "MIG-backed vGPU, so each VM's vGPU sits on its own hardware-isolated GPU instance",
    "PCIe passthrough of the single GPU to all three VMs at the same time",
    "One combined VM running all three services on its CPUs, with no vGPU at all"
   ],
   "answer": [
    1
   ],
   "explanation": "NVIDIA AI Enterprise documentation recommends MIG-backed vGPU when tenants need hardware isolation and predictable latency, and time-sliced vGPU when shared compute time is acceptable. MIG-backed vGPU combines MIG's spatial (hardware) partitioning with vGPU virtualization so each VM gets its own GPU instance.",
   "whyWrong": {
    "0": "Time slicing shares the GPU over time, so a busy neighbour can still affect another VM's latency.",
    "2": "Passthrough assigns a whole physical GPU to exactly one VM; it cannot be shared among three.",
    "3": "Dropping the GPU removes the acceleration the inference services need, and the departments would no longer be separated."
   },
   "lesson": "lessons/L05-1.html#vgpu-modes",
   "source": {
    "label": "NVIDIA AI Enterprise: MIG-backed vGPU",
    "url": "https://docs.nvidia.com/ai-enterprise/release-9/latest/infra-software/vgpu/features/mig-backed-vgpu.html"
   },
   "verified": "2026-12-04"
  }
 ]
};
