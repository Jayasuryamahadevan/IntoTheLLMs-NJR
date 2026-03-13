const seminarData = [
  {
    id: "compression",
    navLabel: "Compression",
    eyebrow: "Model Compression",
    title: "Reduce model size before changing the product.",
    thesis: "Compression techniques reduce memory, storage, and serving cost so the same capability fits tighter deployment budgets.",
    overview: "Best when deployment footprint is the real bottleneck.",
    seminarNote: "Teach compression as a deployment problem: same task, smaller footprint.",
    takeaways: [
      "Compression is usually the first lever for edge devices and tight GPU budgets.",
      "Real speedups happen only when the runtime can exploit the new structure.",
      "You are trading a little fidelity for a large efficiency win.",
    ],
    techniques: [
      {
        slug: "quantization",
        name: "Quantization",
        summary: "Store weights and sometimes activations in lower precision such as INT8 or INT4.",
        what: "The model keeps the same structure, but the numbers it stores and moves become smaller.",
        practical: "Less memory is used, less bandwidth is needed, and larger models fit into the same VRAM budget.",
        example: "A 7B chat model that is too large for a laptop often becomes runnable only after 4-bit quantization.",
        when: "Use it when inference memory, cost, or edge deployment is the main constraint.",
        tradeoff: "Accuracy can drop on sensitive tasks, and some quantized setups need calibration or special kernels.",
        classroom: "Same brain, smaller suitcase.",
        pairs: "Often paired with LoRA, KV-cache quantization, and hardware-specific serving stacks.",
      },
      {
        slug: "distillation",
        name: "Distillation",
        summary: "Train a smaller student model to imitate a larger teacher model.",
        what: "The student learns from the teacher's outputs, logits, or traces instead of only learning from raw labels.",
        practical: "You spend more effort during training so you can deploy a smaller and cheaper model later.",
        example: "DistilBERT is the classic example: a lighter model that preserves much of BERT's usefulness for production tasks.",
        when: "Use it when latency and serving cost matter more than fully matching the teacher's strongest behavior.",
        tradeoff: "The student usually loses long-tail knowledge and rare reasoning abilities first.",
        classroom: "Move knowledge from a professor to a teaching assistant.",
        pairs: "Often combined with quantization for mobile, browser, or high-volume API deployment.",
      },
      {
        slug: "pruning",
        name: "Pruning / sparse models",
        summary: "Remove weights, attention heads, channels, or blocks that contribute little to the target task.",
        what: "You identify low-importance parts of the network, delete them, and often fine-tune again to recover quality.",
        practical: "The model becomes smaller and can become faster when the pruning is structured enough for hardware to use.",
        example: "Encoder models used in search and classification are often pruned by head or channel to reduce serving cost.",
        when: "Use it when the model is overbuilt for the task and retraining is still possible.",
        tradeoff: "Unstructured pruning may shrink the model on paper without producing real wall-clock speed gains.",
        classroom: "Trim the tree before carrying it.",
        pairs: "Works best with sparse-aware runtimes and post-pruning fine-tuning.",
      },
      {
        slug: "sparsity",
        name: "Sparsity",
        summary: "Force most weights or activations to stay zero so only a small active subset does useful work.",
        what: "The model keeps a large space of possible parameters, but only a fraction is active at a time.",
        practical: "If the backend understands sparse math, the system avoids spending full compute on mostly empty values.",
        example: "Data center inference pipelines use sparse matrix operations to lower cost in large recommendation and language systems.",
        when: "Use it when the hardware and software stack can turn sparse math into real efficiency.",
        tradeoff: "Sparsity adds engineering complexity, and gains disappear if the runtime treats zeros like normal numbers.",
        classroom: "Lots of possible connections, only a few actually fire.",
        pairs: "Commonly discussed alongside pruning, sparse attention, and MoE-style routing.",
      },
    ],
  },
  {
    id: "peft",
    navLabel: "PEFT",
    eyebrow: "Parameter-Efficient Fine-Tuning",
    title: "Adapt the model without retraining everything.",
    thesis: "PEFT techniques keep the base model frozen and only train small task-specific components, making adaptation cheaper and faster.",
    overview: "Best when the model is good enough already but not aligned to your task.",
    seminarNote: "Teach PEFT as 'small trainable delta, frozen backbone'.",
    takeaways: [
      "PEFT lowers memory cost dramatically compared with full fine-tuning.",
      "It is ideal for domain, tone, or workflow adaptation.",
      "It changes behavior, not necessarily the model's full general intelligence.",
    ],
    techniques: [
      {
        slug: "lora",
        name: "LoRA",
        summary: "Inject low-rank trainable matrices into a frozen backbone instead of updating all weights.",
        what: "Most of the model stays fixed while a small number of added parameters learn the task-specific correction.",
        practical: "You can tune a very large model with far less memory because only the low-rank updates are trainable.",
        example: "A legal or support assistant can be adapted on a single GPU using LoRA rather than full fine-tuning.",
        when: "Use it when you need domain adaptation but full fine-tuning is too expensive.",
        tradeoff: "Very deep behavior changes can still be harder than with full fine-tuning.",
        classroom: "Teach only the correction layer, not the whole book again.",
        pairs: "Often paired with quantization, RAG, and safety alignment.",
      },
      {
        slug: "adapters",
        name: "Adapters",
        summary: "Insert small trainable modules between layers while keeping the main model frozen.",
        what: "The backbone is shared, but each task or tenant loads a lightweight adapter stack.",
        practical: "You can swap task behavior without storing a full copy of the base model every time.",
        example: "A multilingual assistant can load one adapter for finance and another for healthcare on the same base model.",
        when: "Use it when one foundation model must serve many departments, clients, or tasks.",
        tradeoff: "Adapters add some serving overhead and create an extra artifact-management problem.",
        classroom: "Keep the same engine, swap specialized attachments.",
        pairs: "Useful for multi-tenant systems and shared model hubs.",
      },
      {
        slug: "prompt-tuning",
        name: "Prompt tuning",
        summary: "Learn soft prompt or prefix embeddings instead of modifying the actual network weights.",
        what: "The trainable parameters live in learned prompt vectors that steer the frozen model toward a task.",
        practical: "This is one of the lightest adaptation methods when weight access is limited or restricted.",
        example: "A routing or classification layer can learn prompt vectors for ticket types without changing the base model.",
        when: "Use it when you need very cheap adaptation or only have API-like access to a frozen backbone.",
        tradeoff: "The ceiling on behavior change is usually lower than LoRA or adapter-based approaches.",
        classroom: "Change the opening instructions, not the entire brain.",
        pairs: "Good with shared backbones, lightweight experimentation, and controlled enterprise setups.",
      },
    ],
  },
  {
    id: "architecture",
    navLabel: "Architecture",
    eyebrow: "Architecture-Level Efficiency",
    title: "Change the model design, not just the training recipe.",
    thesis: "Architecture-level efficiency changes the internal compute pattern so models scale better across context length, capacity, or adaptive behavior.",
    overview: "Best when the bottleneck is inside the model design itself.",
    seminarNote: "Frame this category as redesigning the engine rather than tuning the fuel.",
    takeaways: [
      "Architectural changes usually matter when scale or context length breaks the normal transformer recipe.",
      "These techniques often need specialized training and serving infrastructure.",
      "The payoff can be massive, but the ecosystem is less plug-and-play.",
    ],
    techniques: [
      {
        slug: "moe",
        name: "Mixture of Experts (MoE)",
        summary: "Route each token to a few expert subnetworks instead of using every parameter every time.",
        what: "A learned router decides which experts process a token, so active compute stays sparse even when total capacity is huge.",
        practical: "You can build a model with very high total capacity while paying only for a subset of it per token.",
        example: "Mixtral-style models are attractive when teams want more capacity without fully dense serving cost.",
        when: "Use it when model scale matters and the infrastructure can handle routing and expert balancing.",
        tradeoff: "Training, routing balance, and distributed serving become more complex than with dense models.",
        classroom: "Huge company, small specialist team handles each request.",
        pairs: "Pairs well with sparse-serving stacks and system-level model routing.",
      },
      {
        slug: "linear-attention",
        name: "Sparse / Linear Attention",
        summary: "Reduce the quadratic cost of attention so long context becomes more affordable.",
        what: "Instead of letting every token attend fully to every other token, the model uses restricted or approximated attention patterns.",
        practical: "This is one of the main ways to handle very long documents, transcripts, or streams more cheaply.",
        example: "Long-document question answering and transcript summarization often rely on sparse or linear attention variants.",
        when: "Use it when long context is central to the product and full attention becomes too expensive.",
        tradeoff: "Approximate attention can miss some global interactions compared with dense full attention.",
        classroom: "Not every word needs to look at every other word.",
        pairs: "Often discussed alongside KV-cache optimization and Mamba-like long-sequence models.",
      },
      {
        slug: "mamba",
        name: "State Space Models (Mamba)",
        summary: "Model long sequences through an evolving state rather than full attention over the whole history.",
        what: "A compact rolling state carries forward the important past information efficiently through time.",
        practical: "Mamba-style models can be attractive for very long sequences because memory scales more smoothly than dense attention.",
        example: "Log analysis, sensor streams, and genomics are common examples where state-space approaches are appealing.",
        when: "Use it when sequence length is extreme and strict transformer compatibility is less important.",
        tradeoff: "Tooling, benchmarks, and ecosystem maturity are still smaller than the standard transformer world.",
        classroom: "Carry a smart summary of the past instead of reopening the whole notebook.",
        pairs: "Pairs conceptually with long-context inference strategies and streaming workloads.",
      },
      {
        slug: "liquid-networks",
        name: "Liquid Neural Networks",
        summary: "Use dynamically changing continuous-time networks that adapt to changing conditions over time.",
        what: "The network state evolves continuously, which makes it responsive to non-stationary inputs and dynamic environments.",
        practical: "This is more relevant to adaptive control and edge intelligence than standard chatbot deployment.",
        example: "Robotics and autonomous drone systems use liquid-network ideas when the environment changes rapidly.",
        when: "Use it when the model must adapt online to changing conditions rather than only handle static text.",
        tradeoff: "It is less mainstream for general-purpose LLM products and has fewer mature production tools.",
        classroom: "Think adaptive brains for changing environments, not static text-only pipelines.",
        pairs: "Often compared with state-space models in sequence and control discussions.",
      },
    ],
  },
  {
    id: "inference",
    navLabel: "Inference",
    eyebrow: "Inference-Time Optimization",
    title: "Make generation faster after the model is already trained.",
    thesis: "Inference-time optimization focuses on latency and throughput at serving time, especially for autoregressive generation workloads.",
    overview: "Best when the model is fine but the chat experience is too slow or too expensive.",
    seminarNote: "Tell the class this category is about serving tricks, not model retraining.",
    takeaways: [
      "Serving latency is often solved after training, not during training.",
      "The bottleneck is usually repeated computation or memory traffic.",
      "Small runtime changes can create major user-perceived speed gains.",
    ],
    techniques: [
      {
        slug: "speculative-decoding",
        name: "Speculative decoding",
        summary: "Use a smaller draft model to propose tokens and a larger model to verify them in chunks.",
        what: "The expensive model stops generating every token from scratch and instead validates batches of draft tokens.",
        practical: "You cut wall-clock latency because the serving pipeline does more useful work in parallel.",
        example: "Chat and code-generation products use draft-and-verify pipelines to make typing feel more responsive.",
        when: "Use it when autoregressive generation latency is the main pain point.",
        tradeoff: "You need a well-matched draft model and good acceptance rates to see strong gains.",
        classroom: "Junior writes the draft, senior approves the final version.",
        pairs: "Pairs naturally with KV caching, routing, and kernel-level serving optimizations.",
      },
      {
        slug: "kv-cache",
        name: "KV cache optimization",
        summary: "Store and reuse prior attention keys and values so new tokens do not recompute the whole prefix.",
        what: "Past attention state is cached and reused at each decoding step rather than rebuilt from scratch.",
        practical: "Long conversations stay responsive because the server stops repeating old attention work every time.",
        example: "Multi-turn customer support chat depends heavily on KV caching to stay usable at long context lengths.",
        when: "Use it in nearly every serious multi-turn LLM inference stack.",
        tradeoff: "Memory pressure becomes the next bottleneck, especially at high concurrency.",
        classroom: "Do not reread the whole book every time you write one new sentence.",
        pairs: "Often paired with paged attention, quantized caches, and long-context serving optimizations.",
      },
      {
        slug: "token-skipping",
        name: "Token skipping",
        summary: "Skip low-value tokens, layers, or compute paths when confidence is already high.",
        what: "The system avoids full computation on easy or predictable parts of the sequence.",
        practical: "This is an approximation trick: spend compute where uncertainty is high and save time on easy cases.",
        example: "High-volume moderation and transcription post-processing pipelines can use early-exit style logic on easy tokens.",
        when: "Use it when latency is critical and slight approximation is acceptable.",
        tradeoff: "Aggressive skipping can miss subtle errors on exactly the tokens that looked easy.",
        classroom: "Spend less time on the easy parts of the exam.",
        pairs: "Often discussed with speculative decoding, early exit, and confidence-aware serving.",
      },
    ],
  },
  {
    id: "hardware",
    navLabel: "Hardware",
    eyebrow: "Hardware-Aware Optimization",
    title: "Run the same model more intelligently on the target machine.",
    thesis: "Hardware-aware optimization lets compilers and custom kernels adapt the execution plan to the GPU, TPU, or accelerator you actually deploy on.",
    overview: "Best when profiling shows the runtime stack, not the model idea, is the bottleneck.",
    seminarNote: "Explain this as getting smarter execution from the same model and the same hardware.",
    takeaways: [
      "The model may be unchanged while runtime performance improves dramatically.",
      "Compiler and kernel wins often come from reducing memory traffic, not from new math.",
      "These gains matter most at scale when every millisecond costs money.",
    ],
    techniques: [
      {
        slug: "tensorrt-xla",
        name: "TensorRT / XLA",
        summary: "Compile and optimize the model graph for the specific hardware target.",
        what: "The compiler rewrites parts of the graph, chooses fast kernels, and optimizes memory layout for the device.",
        practical: "The same model becomes faster because the accelerator receives a graph it can execute efficiently.",
        example: "TensorRT-LLM on NVIDIA GPUs and XLA on TPU or JAX stacks are standard production deployment paths.",
        when: "Use it when the architecture is stable and serving efficiency truly matters.",
        tradeoff: "Export flows, debugging, and hardware lock-in can become painful.",
        classroom: "The model stays the same; the execution plan gets smarter.",
        pairs: "Often paired with quantization, fused kernels, and deployment profiling.",
      },
      {
        slug: "kernel-fusion",
        name: "Kernel fusion",
        summary: "Combine multiple low-level operations into a single optimized kernel launch.",
        what: "Instead of paying overhead for many small kernels, the runtime fuses operations together.",
        practical: "This lowers memory traffic and launch overhead, which often matters more than raw arithmetic.",
        example: "FlashAttention and fused MLP kernels are famous examples in modern LLM serving stacks.",
        when: "Use it when profiling shows many small memory-heavy ops dominating runtime.",
        tradeoff: "Custom fused kernels are fast but harder to maintain, debug, and port across environments.",
        classroom: "Turn many short errands into one efficient trip.",
        pairs: "Usually paired with compiler stacks like TensorRT, XLA, Triton, or vendor libraries.",
      },
    ],
  },
  {
    id: "system",
    navLabel: "Systems",
    eyebrow: "System-Level Optimization",
    title: "Improve the whole application stack around the model.",
    thesis: "System-level optimization often beats pure model tinkering because the application can retrieve knowledge, choose models intelligently, and escalate only when needed.",
    overview: "Best when the product architecture matters more than the raw model alone.",
    seminarNote: "Students often miss this: better systems can be cheaper than bigger models.",
    takeaways: [
      "A strong application stack can outperform a larger model used badly.",
      "Fresh knowledge, cost control, and escalation are often system design problems.",
      "This category is where many real-world product wins happen first.",
    ],
    techniques: [
      {
        slug: "rag",
        name: "RAG",
        summary: "Retrieve external documents at query time instead of storing all knowledge inside model weights.",
        what: "The model is given relevant retrieved content before it answers, so facts live outside the parameters.",
        practical: "You keep the base model smaller and the knowledge fresher because the truth source can update independently.",
        example: "Enterprise assistants answer from Confluence, SharePoint, or policy documents using a retrieval layer.",
        when: "Use it for changing, private, or auditable knowledge.",
        tradeoff: "Weak retrieval means weak answers, even if the model itself is strong.",
        classroom: "Open the filing cabinet before answering.",
        pairs: "Often paired with routing, reranking, and safety checks on retrieved content.",
      },
      {
        slug: "model-routing",
        name: "Model routing",
        summary: "Send different requests to different models based on complexity, cost, or risk.",
        what: "A policy, classifier, or heuristic decides which model should handle the request.",
        practical: "You stop sending every query to the biggest and most expensive model in the fleet.",
        example: "Simple FAQ questions go to a small model, while high-risk legal analysis goes to a larger model.",
        when: "Use it when you operate a portfolio of models with very different costs and capabilities.",
        tradeoff: "Wrong routing decisions may save money but damage trust or quality.",
        classroom: "Not every customer question needs the senior specialist.",
        pairs: "Pairs well with cascading models, RAG, and safety-based risk scoring.",
      },
      {
        slug: "cascading-models",
        name: "Cascading models",
        summary: "Use staged fallbacks where cheap models handle easy cases and stronger models handle the difficult ones.",
        what: "A first-pass model tries the task, and low-confidence cases escalate to a stronger stage.",
        practical: "Average cost drops because only the hard traffic pays for the premium model.",
        example: "Moderation, classification, and search ranking pipelines often use cascading decision stages.",
        when: "Use it when request difficulty varies widely across traffic.",
        tradeoff: "The orchestration logic and confidence thresholds become another system to manage carefully.",
        classroom: "Triage first, escalate second.",
        pairs: "Common with model routing, lightweight classifiers, and human-in-the-loop review.",
      },
    ],
  },
  {
    id: "data",
    navLabel: "Data",
    eyebrow: "Data-Efficient Learning",
    title: "Get better learning from less labeled data.",
    thesis: "Data-efficient learning focuses on getting more value out of the examples you already have or can cheaply create.",
    overview: "Best when labels are scarce, expensive, or too sensitive to collect at scale.",
    seminarNote: "Teach this as smarter data strategy, not simply more data collection.",
    takeaways: [
      "Better data order and better synthetic coverage can beat naive data scaling.",
      "Data strategy becomes critical when labels are expensive or private.",
      "These techniques usually lower training pain before architecture changes are necessary.",
    ],
    techniques: [
      {
        slug: "curriculum-learning",
        name: "Curriculum learning",
        summary: "Train on easier examples first and gradually increase difficulty.",
        what: "The ordering of the dataset becomes part of the training design rather than a random shuffle.",
        practical: "The model builds concepts step by step, which can stabilize learning and improve sample efficiency.",
        example: "A math tutor model can learn arithmetic before proofs, or a code model can start with short functions before full repositories.",
        when: "Use it when the task has a natural difficulty ladder and training is unstable or data is precious.",
        tradeoff: "A poor curriculum can bias the model toward easy patterns or slow down learning.",
        classroom: "Teach fractions before calculus.",
        pairs: "Often paired with synthetic data generation and active evaluation.",
      },
      {
        slug: "synthetic-data",
        name: "Synthetic data",
        summary: "Generate extra training examples using models, simulators, templates, or experts.",
        what: "Instead of waiting for real labels, you manufacture supervision that covers missing cases.",
        practical: "This is one of the fastest ways to scale domain data when real examples are scarce or sensitive.",
        example: "Teams generate support dialogues, tool-use traces, bug examples, or domain Q&A to bootstrap a new assistant.",
        when: "Use it when real labeled data is limited, expensive, or impossible to share.",
        tradeoff: "Synthetic bias and hallucinated patterns can contaminate the model if quality control is weak.",
        classroom: "Use practice problems when the original exam bank is too small.",
        pairs: "Pairs well with curriculum learning, teacher models, and careful evaluation filters.",
      },
    ],
  },
  {
    id: "knowledge",
    navLabel: "Knowledge",
    eyebrow: "Knowledge Control & Editing",
    title: "Control what the model knows and what it is allowed to do.",
    thesis: "Knowledge and safety techniques matter after deployment because facts change, policies change, and public systems need guardrails.",
    overview: "Best when the core model exists already but facts, policy, or risk behavior need adjustment.",
    seminarNote: "Separate the ideas clearly: one tool updates knowledge, another controls behavior.",
    takeaways: [
      "Knowledge freshness and safety alignment are different jobs.",
      "Post-training control matters as much as pre-training scale in real deployments.",
      "Targeted edits can be cheaper than full retraining, but they are not magical.",
    ],
    techniques: [
      {
        slug: "knowledge-patching",
        name: "Knowledge patching",
        summary: "Edit a narrow fact or behavior in the model without full retraining.",
        what: "The update targets a very local part of model behavior instead of rebuilding the entire network.",
        practical: "Useful when a deployed model has one important wrong fact or outdated product detail that must change quickly.",
        example: "Patching a model so it stops giving an outdated product price or old executive name is a classic use case.",
        when: "Use it for local factual fixes, policy adjustments, or narrow behavior corrections.",
        tradeoff: "Local edits can have side effects and do not replace strong retrieval or retraining pipelines.",
        classroom: "Change one paragraph, not the whole textbook.",
        pairs: "Often paired with RAG, evaluation suites, and rollback checks.",
      },
      {
        slug: "safety-alignment",
        name: "Safety alignment",
        summary: "Tune the model to follow policies, refuse harmful requests, and stay useful under constraints.",
        what: "This includes supervised alignment, preference optimization, and policy-aware behavior shaping.",
        practical: "It is what lets a public-facing assistant say no safely while still helping on legitimate tasks.",
        example: "Customer-facing copilots use safety alignment to block harmful content, protect data, and constrain risky code generation.",
        when: "Use it whenever the model touches real users, sensitive workflows, or regulated domains.",
        tradeoff: "If overdone, the model can become overly cautious or unhelpful.",
        classroom: "Capability without judgment is not enough for deployment.",
        pairs: "Commonly paired with RAG guardrails, model routing, and human review for high-risk cases.",
      },
    ],
  },
];
const summaryCards = [
  {
    title: "If deployment memory is the problem",
    pick: "Quantization, Distillation, Pruning",
    note: "Start with compression before inventing a larger system redesign.",
  },
  {
    title: "If adaptation cost is the problem",
    pick: "LoRA, Adapters, Prompt tuning",
    note: "Use PEFT when the base model is already capable but not specialized enough.",
  },
  {
    title: "If long context is the problem",
    pick: "Linear Attention, Mamba, KV cache optimization",
    note: "These techniques reduce the cost of carrying or revisiting long sequence history.",
  },
  {
    title: "If serving latency is the problem",
    pick: "Speculative decoding, Kernel fusion, Model routing",
    note: "Reduce repeated computation and stop sending every query to the biggest model.",
  },
  {
    title: "If knowledge freshness is the problem",
    pick: "RAG, Knowledge patching",
    note: "Do not confuse changing facts with changing the model's general behavior.",
  },
  {
    title: "If public deployment risk is the problem",
    pick: "Safety alignment, Cascading models, Model routing",
    note: "Guardrails often come from both alignment and system orchestration.",
  },
];

const closingMessages = [
  "Efficiency is not one trick. It spans compression, inference, hardware, data, and system design.",
  "Adaptation and knowledge freshness are different problems. Use PEFT, RAG, and editing for different reasons.",
  "The best engineering choice is usually the cheapest technique that solves the actual bottleneck well enough.",
];

const heroMetrics = document.getElementById("heroMetrics");
const heroTags = document.getElementById("heroTags");
const taxonomyTree = document.getElementById("taxonomyTree");
const sectionNav = document.getElementById("sectionNav");
const overviewGrid = document.getElementById("overviewGrid");
const topicSlides = document.getElementById("topicSlides");
const summaryGrid = document.getElementById("summaryGrid");
const closingStrip = document.getElementById("closingStrip");

const slideRegistry = new Map();
let sectionLinks = [];
let trackedSections = [];
let activeSectionId = "overview";

function padNumber(value) {
  return String(value).padStart(2, "0");
}

function renderHero() {
  const totalTechniques = seminarData.reduce((sum, category) => sum + category.techniques.length, 0);
  const metrics = [
    { value: `${seminarData.length}`, label: "categories" },
    { value: `${totalTechniques}`, label: "techniques" },
    { value: "Practical", label: "class examples" },
  ];

  metrics.forEach((metric) => {
    const card = document.createElement("article");
    card.className = "metric-card";

    const value = document.createElement("strong");
    value.textContent = metric.value;

    const label = document.createElement("span");
    label.textContent = metric.label;

    card.append(value, label);
    heroMetrics.append(card);
  });

  seminarData.forEach((category) => {
    const chip = document.createElement("span");
    chip.textContent = category.navLabel;
    heroTags.append(chip);
  });
}

function renderTaxonomyTree() {
  const title = document.createElement("div");
  title.className = "tree-root";
  title.innerHTML = `
    <span class="card-index">root</span>
    <strong>LLM Efficiency, Optimization & Adaptation Techniques</strong>
    <p>The full seminar structure, from model internals to deployment safety.</p>
  `;
  taxonomyTree.append(title);

  const branches = document.createElement("div");
  branches.className = "tree-branches";

  seminarData.forEach((category) => {
    const group = document.createElement("article");
    group.className = "tree-group";

    const header = document.createElement("div");
    header.className = "tree-group-head";

    const tag = document.createElement("span");
    tag.className = "card-index";
    tag.textContent = padNumber(category.techniques.length);

    const titleText = document.createElement("strong");
    titleText.textContent = category.eyebrow;

    header.append(tag, titleText);

    const list = document.createElement("ul");
    category.techniques.forEach((technique) => {
      const item = document.createElement("li");
      item.textContent = technique.name;
      list.append(item);
    });

    group.append(header, list);
    branches.append(group);
  });

  taxonomyTree.append(branches);
}

function renderNav() {
  const navItems = [
    { id: "overview", label: "Overview" },
    ...seminarData.map((category) => ({ id: category.id, label: category.navLabel })),
    { id: "summary", label: "Close" },
  ];

  navItems.forEach((item, index) => {
    const link = document.createElement("a");
    link.href = `#${item.id}`;
    link.textContent = item.label;

    if (index === 0) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "true");
    }

    sectionNav.append(link);
  });

  sectionLinks = [...sectionNav.querySelectorAll("a")];
}

function renderOverview() {
  seminarData.forEach((category, index) => {
    const card = document.createElement("a");
    card.className = "overview-card";
    card.href = `#${category.id}`;

    const top = document.createElement("div");
    top.className = "overview-card-top";

    const number = document.createElement("span");
    number.className = "card-index";
    number.textContent = padNumber(index + 1);

    const count = document.createElement("span");
    count.className = "tech-count";
    count.textContent = `${category.techniques.length} techniques`;

    top.append(number, count);

    const title = document.createElement("strong");
    title.textContent = category.eyebrow;

    const summary = document.createElement("p");
    summary.textContent = category.overview;

    const list = document.createElement("div");
    list.className = "overview-list";
    category.techniques.forEach((technique) => {
      const chip = document.createElement("span");
      chip.textContent = technique.name;
      list.append(chip);
    });

    card.append(top, title, summary, list);
    overviewGrid.append(card);
  });
}

function createTechniqueButtons(category) {
  return category.techniques
    .map((technique, index) => {
      const isActive = index === 0;
      return `
        <button
          class="segment-button${isActive ? " is-active" : ""}"
          type="button"
          data-technique="${technique.slug}"
          aria-pressed="${isActive ? "true" : "false"}"
          tabindex="${isActive ? "0" : "-1"}"
        >
          ${technique.name}
        </button>
      `;
    })
    .join("");
}

function createTakeawayCards(category) {
  return category.takeaways
    .map(
      (item) => `
        <article class="point-card">
          <span class="diagram-kicker">Key point</span>
          <p>${item}</p>
        </article>
      `,
    )
    .join("");
}

function renderSlides() {
  seminarData.forEach((category, index) => {
    const section = document.createElement("section");
    section.id = category.id;
    section.className = "topic-panel";
    section.innerHTML = `
      <div class="section-heading">
        <div class="section-heading-main">
          <span class="topic-index">${padNumber(index + 1)}</span>
          <div>
            <p class="eyebrow">${category.eyebrow}</p>
            <h2>${category.title}</h2>
          </div>
        </div>
        <p class="section-note">${category.thesis}</p>
      </div>

      <div class="section-layout">
        <article class="topic-card selector-card">
          <p class="section-label">Techniques in this group</p>
          <div class="diagram-toolbar" id="${category.id}Toolbar" role="toolbar" aria-label="${category.eyebrow} techniques">
            ${createTechniqueButtons(category)}
          </div>

          <div class="category-points">
            ${createTakeawayCards(category)}
          </div>

          <article class="seminar-card">
            <span class="diagram-kicker">How to explain this category</span>
            <p>${category.seminarNote}</p>
          </article>
        </article>

        <article class="topic-card detail-card">
          <div class="detail-header">
            <span class="card-index" data-role="technique-index">01</span>
            <div class="detail-title-block">
              <p class="section-label">Selected technique</p>
              <h3 data-role="technique-name"></h3>
              <p class="detail-summary" data-role="technique-summary"></p>
            </div>
          </div>

          <div class="detail-grid">
            <article class="detail-panel">
              <span class="diagram-kicker">What it is</span>
              <p data-role="what"></p>
            </article>
            <article class="detail-panel emphasis">
              <span class="diagram-kicker">Practical explanation</span>
              <p data-role="practical"></p>
            </article>
            <article class="detail-panel success">
              <span class="diagram-kicker">Real-life example</span>
              <p data-role="example"></p>
            </article>
            <article class="detail-panel">
              <span class="diagram-kicker">When to use it</span>
              <p data-role="when"></p>
            </article>
            <article class="detail-panel warning">
              <span class="diagram-kicker">Main trade-off</span>
              <p data-role="tradeoff"></p>
            </article>
            <article class="detail-panel">
              <span class="diagram-kicker">Classroom line</span>
              <p data-role="classroom"></p>
            </article>
          </div>

          <article class="pair-card">
            <span class="diagram-kicker">Pairs well with</span>
            <p data-role="pairs"></p>
          </article>
        </article>
      </div>
    `;

    topicSlides.append(section);

    slideRegistry.set(category.id, {
      category,
      toolbar: section.querySelector(".diagram-toolbar"),
      techniqueIndex: section.querySelector('[data-role="technique-index"]'),
      techniqueName: section.querySelector('[data-role="technique-name"]'),
      techniqueSummary: section.querySelector('[data-role="technique-summary"]'),
      what: section.querySelector('[data-role="what"]'),
      practical: section.querySelector('[data-role="practical"]'),
      example: section.querySelector('[data-role="example"]'),
      when: section.querySelector('[data-role="when"]'),
      tradeoff: section.querySelector('[data-role="tradeoff"]'),
      classroom: section.querySelector('[data-role="classroom"]'),
      pairs: section.querySelector('[data-role="pairs"]'),
    });
  });
}

function renderSummary() {
  summaryCards.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "summary-card";

    const tag = document.createElement("span");
    tag.className = "card-index";
    tag.textContent = padNumber(index + 1);

    const title = document.createElement("strong");
    title.textContent = item.title;

    const pick = document.createElement("p");
    pick.className = "summary-pick";
    pick.textContent = item.pick;

    const note = document.createElement("p");
    note.textContent = item.note;

    card.append(tag, title, pick, note);
    summaryGrid.append(card);
  });

  closingMessages.forEach((message, index) => {
    const card = document.createElement("article");
    card.className = "closing-card";

    const tag = document.createElement("span");
    tag.className = "card-index";
    tag.textContent = padNumber(index + 1);

    const text = document.createElement("p");
    text.textContent = message;

    card.append(tag, text);
    closingStrip.append(card);
  });
}

function syncToolbarState(toolbar, key) {
  [...toolbar.querySelectorAll("[data-technique]")].forEach((button) => {
    const isActive = button.dataset.technique === key;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
    button.tabIndex = isActive ? 0 : -1;
  });
}

function bindToolbar(toolbar, render) {
  const buttons = [...toolbar.querySelectorAll("[data-technique]")];

  toolbar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-technique]");
    if (!button) {
      return;
    }

    render(button.dataset.technique);
  });

  toolbar.addEventListener("keydown", (event) => {
    const currentButton = event.target.closest("[data-technique]");
    if (!currentButton) {
      return;
    }

    const currentIndex = buttons.indexOf(currentButton);
    let nextIndex = -1;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (currentIndex + 1) % buttons.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = buttons.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextButton = buttons[nextIndex];
    nextButton.focus();
    render(nextButton.dataset.technique);
  });
}

function renderTechnique(categoryId, techniqueSlug) {
  const refs = slideRegistry.get(categoryId);
  if (!refs) {
    return;
  }

  const techniqueIndex = refs.category.techniques.findIndex((item) => item.slug === techniqueSlug);
  const technique = refs.category.techniques[techniqueIndex];

  if (!technique) {
    return;
  }

  refs.techniqueIndex.textContent = padNumber(techniqueIndex + 1);
  refs.techniqueName.textContent = technique.name;
  refs.techniqueSummary.textContent = technique.summary;
  refs.what.textContent = technique.what;
  refs.practical.textContent = technique.practical;
  refs.example.textContent = technique.example;
  refs.when.textContent = technique.when;
  refs.tradeoff.textContent = technique.tradeoff;
  refs.classroom.textContent = technique.classroom;
  refs.pairs.textContent = technique.pairs;

  syncToolbarState(refs.toolbar, techniqueSlug);
}

function setActiveSection(sectionId) {
  if (!sectionId) {
    return;
  }

  sectionLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${sectionId}`;
    link.classList.toggle("is-active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "true");
      return;
    }

    link.removeAttribute("aria-current");
  });
}

function updateActiveSection() {
  const offset = Math.min(window.innerHeight * 0.3, 240);
  let currentSection = trackedSections[0];

  trackedSections.forEach((section) => {
    if (section.getBoundingClientRect().top <= offset) {
      currentSection = section;
    }
  });

  const nextSectionId = currentSection?.id || "";
  if (nextSectionId === activeSectionId) {
    return;
  }

  activeSectionId = nextSectionId;
  setActiveSection(activeSectionId);
}

function initializeSlides() {
  seminarData.forEach((category) => {
    const refs = slideRegistry.get(category.id);
    if (!refs) {
      return;
    }

    bindToolbar(refs.toolbar, (techniqueSlug) => renderTechnique(category.id, techniqueSlug));
    renderTechnique(category.id, category.techniques[0].slug);
  });
}

function initializeNavTracking() {
  trackedSections = [
    document.getElementById("overview"),
    ...seminarData.map((category) => document.getElementById(category.id)),
    document.getElementById("summary"),
  ].filter(Boolean);

  setActiveSection(activeSectionId);

  let isUpdatingSection = false;

  window.addEventListener(
    "scroll",
    () => {
      if (isUpdatingSection) {
        return;
      }

      isUpdatingSection = true;
      window.requestAnimationFrame(() => {
        updateActiveSection();
        isUpdatingSection = false;
      });
    },
    { passive: true },
  );

  window.addEventListener("resize", updateActiveSection);
  updateActiveSection();
}

renderHero();
renderTaxonomyTree();
renderNav();
renderOverview();
renderSlides();
renderSummary();
initializeSlides();
initializeNavTracking();
