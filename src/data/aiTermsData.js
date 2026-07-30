export const AI_CHAPTERS = [
  {
    id: 'foundation',
    name: 'The Foundation',
    blurb: "What's actually happening the instant you hit send",
    terms: ['llm', 'tokens', 'vectors', 'context-window', 'parameters']
  },
  {
    id: 'reads-you',
    name: 'How It Reads You',
    blurb: 'The one idea that made modern AI possible',
    terms: ['attention', 'transformer']
  },
  {
    id: 'learns',
    name: 'How It Learns',
    blurb: 'Three kinds of training, three different jobs',
    terms: ['training', 'fine-tuning', 'rlhf']
  },
  {
    id: 'talking',
    name: 'Talking To It',
    blurb: 'The one skill worth using in your very next chat',
    terms: ['prompting', 'zero-few-shot', 'temperature', 'hallucination']
  },
  {
    id: 'smarter',
    name: 'Getting Smarter Without Retraining',
    blurb: 'Teaching it something new, without touching a single knob',
    terms: ['rag', 'context-engineering', 'mcp']
  },
  {
    id: 'beyond',
    name: 'Beyond Chat',
    blurb: 'Where a chatbot ends and something else begins',
    terms: ['agents', 'multimodal', 'reasoning-models', 'small-models', 'agi-asi']
  }
];

export const AI_TERMS = [
  {
    id: 'llm',
    chapter: 'foundation',
    name: 'Large Language Model',
    level: 'Beginner',
    tagline: 'A next-word predictor wearing the costume of understanding',
    explanation: 'A large language model has read an enormous slice of everything humans have ever written, and learned — purely from patterns — what word is statistically most likely to come next, given everything written so far. There\'s no separate "understanding module" hidden inside anywhere. The feeling of being understood emerges entirely from being extremely good at this one narrow job, repeated one word at a time until a full answer exists.',
    analogy: 'Imagine a friend who has read every book, every website, every conversation ever published — but nobody ever explained to them what any of it means. They\'ve simply seen the phrase "thank you for" followed by "your business" so many millions of times that when you say "thank you for," they instinctively continue with "your business." Not because they understand gratitude — because that\'s overwhelmingly what tends to come next. Do that one word at a time, thousands of times a second, and the result feels like a real conversation, even though it started as pure pattern completion.',
    example: 'When you ask ChatGPT "The capital of France is...", it doesn\'t "know" geography — it calculates that "Paris" is, by an enormous statistical margin, the most likely continuation.',
    demo: null,
    quiz: {
      question: 'How does a Large Language Model generate text responses?',
      options: [
        'By looking up exact pre-written answers in a database',
        'By calculating the statistically most likely next words based on learned patterns',
        'By thinking through human consciousness in real time',
        'By performing a live Google search for every individual word'
      ],
      answer: 1,
      explanation: 'LLMs generate text word-by-word (token-by-token) based on probability distributions learned during training.'
    }
  },
  {
    id: 'tokens',
    chapter: 'foundation',
    name: 'Tokens',
    level: 'Beginner',
    tagline: 'The Lego bricks AI uses to read and write',
    explanation: 'Tokens are the fundamental sequence units processed by transformers. In English, 1 token is roughly 4 characters or 0.75 words. All API billing, context limits, and generation speeds are measured in tokens.',
    analogy: 'Say the word "unbelievable" out loud. You naturally break it into three pieces: un-believ-able. That\'s roughly how an AI reads everything you type. It doesn\'t see words or letters — it sees a stream of these Lego-like sub-word bricks. A longer, unusual word quietly costs more than it looks.',
    example: 'The phrase "AI is awesome!" is processed as 4 distinct tokens: ["AI", " is", " awe", "some!"].',
    demo: 'tokens',
    quiz: {
      question: 'Roughly how many words is 1,000 tokens in English?',
      options: ['100 words', '750 words', '2,000 words', '10,000 words'],
      answer: 1,
      explanation: 'As a rule of thumb, 100 tokens ≈ 75 words, so 1,000 tokens is approximately 750 words.'
    }
  },
  {
    id: 'vectors',
    chapter: 'foundation',
    name: 'Vectors (Embeddings)',
    level: 'Intermediate',
    tagline: 'Turns words into GPS coordinates of meaning',
    explanation: 'Embeddings map text tokens into dense high-dimensional real vectors. Semantic similarity is calculated using vector metrics such as cosine distance.',
    analogy: 'Imagine a map, but instead of cities, every word lives at a set of coordinates based on what it means. "King" and "Queen" live on neighboring streets. "Apple" (the fruit) and "Apple" (the company) sit in completely different neighborhoods. Once meaning becomes a location, the distance between ideas can be measured mathematically.',
    example: 'Search engines use vector embeddings to match your query "tasty round breakfast food" to "pancakes" even if the word "pancake" wasn\'t in your prompt.',
    demo: 'vectors',
    quiz: {
      question: 'What is the main benefit of converting text into vector embeddings?',
      options: [
        'It makes file sizes larger',
        'It enables computers to measure mathematical similarity between different words and ideas',
        'It automatically translates languages',
        'It deletes duplicate words from documents'
      ],
      answer: 1,
      explanation: 'Vectors position concepts in a geometric space so semantic similarity can be calculated mathematically.'
    }
  },
  {
    id: 'context-window',
    chapter: 'foundation',
    name: 'Context Window',
    level: 'Beginner',
    tagline: 'The AI\'s active working memory for a single chat',
    explanation: 'The context window defines the maximum number of tokens an AI can attend to in a single forward pass, including system instructions, past history, retrieved documents, and the generation output buffer.',
    analogy: 'Think of it as the size of the desk the AI works on. Everything you want it to consider — your question, the background files you pasted, its own previous replies — has to fit on that desk at the same time. That "wait, why did it forget what I told it three messages ago?" moment isn\'t the model being careless, it\'s the older pages sliding off the back edge of the desk.',
    example: 'If your conversation exceeds the model\'s 128k context window limit, earlier messages fall off the back edge and are ignored.',
    demo: 'context-window',
    quiz: {
      question: 'What happens when a conversation exceeds the model\'s context window limit?',
      options: [
        'The model crashes and deletes your account',
        'Earlier messages fall outside the window and are ignored by the model',
        'The model automatically learns new facts forever',
        'The response becomes 10x faster'
      ],
      answer: 1,
      explanation: 'The model can only attend to tokens currently inside its active context window.'
    }
  },
  {
    id: 'parameters',
    chapter: 'foundation',
    name: 'Parameters',
    level: 'Intermediate',
    tagline: 'The billions of adjustable dials inside the model',
    explanation: 'Parameters are the internal numeric weights and biases updated during pre-training via backpropagation. They store the learned representation of language, facts, and reasoning patterns.',
    analogy: 'Imagine a mixing board with 70 billion tiny volume knobs. When training begins, every knob is set completely at random. Every time the AI guesses a word wrong during training, an automated system nudges millions of knobs by microscopic fractions. A "70-billion parameter model" simply means 70 billion knobs were turned until the model started sounding smart.',
    example: 'Llama-3-8B has 8 billion parameters, while GPT-4 has an estimated 1.8 trillion parameters across multiple experts.',
    demo: null,
    quiz: {
      question: 'What do parameters represent in a neural network?',
      options: [
        'The physical graphics cards powering the server',
        'The learned numeric weights that determine how information flows through the network',
        'The number of users logged into the app',
        'The monthly subscription price of the AI service'
      ],
      answer: 1,
      explanation: 'Parameters are the internal weights adjusted during training to encode patterns and knowledge.'
    }
  },
  {
    id: 'attention',
    chapter: 'reads-you',
    name: 'Attention',
    level: 'Advanced',
    tagline: 'Deciding which words matter to which other words',
    explanation: 'Self-Attention calculates pairwise context relevance matrix weights between tokens in parallel. This allows transformers to capture long-range dependencies regardless of word separation.',
    analogy: 'When you read "The bank was muddy", your brain knows "bank" means a river edge. When you read "The bank was open", you know it means money. Older AI read one word at a time, forgetting the start of the sentence by the end. Attention lets the model score every word against every other word, all at the same time.',
    example: 'In "The animal didn\'t cross the street because it was too tired", attention connects "it" strongly to "animal" (85% weight) rather than "street".',
    demo: 'attention',
    quiz: {
      question: 'Why was the Attention mechanism a revolutionary breakthrough for AI?',
      options: [
        'It allows models to process all words in parallel and understand context between distant words',
        'It forces models to read sentences strictly one letter at a time',
        'It turns off the computer screen when you look away',
        'It eliminates the need for any training data'
      ],
      answer: 0,
      explanation: 'Attention allowed models to process full contexts in parallel while dynamically linking related concepts.'
    }
  },
  {
    id: 'transformer',
    chapter: 'reads-you',
    name: 'Transformer',
    level: 'Advanced',
    tagline: 'The architecture behind every modern LLM',
    explanation: 'Introduced in the 2017 paper "Attention Is All You Need", Transformers stack self-attention mechanisms and feedforward layers to process sequential data in parallel on GPUs.',
    analogy: 'Think of older AI like a single person trying to read a manuscript line by line with a magnifying glass. A Transformer is an assembly line of specialists where everyone looks at the whole manuscript simultaneously, passing notes back and forth between layers until meaning emerges.',
    example: 'ChatGPT, Claude, Gemini, Llama, and Mistral are all built on the Transformer architecture.',
    demo: null,
    quiz: {
      question: 'Which iconic 2017 research paper introduced the Transformer architecture?',
      options: [
        'Deep Learning for Dummies',
        'Attention Is All You Need',
        'The Matrix Reloaded',
        'Generative AI Handbook'
      ],
      answer: 1,
      explanation: '"Attention Is All You Need" by Vaswani et al. introduced the Transformer architecture.'
    }
  },
  {
    id: 'training',
    chapter: 'learns',
    name: 'Pre-Training',
    level: 'Intermediate',
    tagline: 'Reading the internet to learn how language works',
    explanation: 'Pre-training optimizes raw model weights over massive unstructured web corpora (trillions of tokens) via self-supervised next-token prediction.',
    analogy: 'Imagine an infinite stack of fill-in-the-blank quizzes. The internet is stripped of its last word on every sentence, and the AI tries to guess it. Do this trillions of times, and the AI accidentally learns grammar, history, coding, and world facts just to get better at guessing the blank.',
    example: 'Pre-training transforms raw random weights into a base model capable of completing text patterns.',
    demo: null,
    quiz: {
      question: 'What is the main objective during the pre-training phase of an LLM?',
      options: [
        'To make the AI politely follow chat instructions',
        'To learn grammar, facts, and patterns by predicting the next word across huge datasets',
        'To connect the AI directly to your personal bank account',
        'To compress video files into small ZIP archives'
      ],
      answer: 1,
      explanation: 'Pre-training builds general knowledge and language understanding through next-token prediction.'
    }
  },
  {
    id: 'fine-tuning',
    chapter: 'learns',
    name: 'Fine-Tuning',
    level: 'Intermediate',
    tagline: 'Teaching a raw generator to act like a helpful assistant',
    explanation: 'Fine-tuning (or Supervised Fine-Tuning, SFT) trains a pre-trained base model on curated instruction-response pairs to align its behavior with assistant personas.',
    analogy: 'A raw pre-trained model is like an eccentric genius blabbermouth who completes whatever text you start. Fine-tuning is customer service training. It teaches the genius to stop rambling and answer questions in a helpful, structured format.',
    example: 'Transforming Llama-3-Base into Llama-3-Instruct so it answers "Write a resume summary" with a formatted resume template.',
    demo: null,
    quiz: {
      question: 'What is the goal of instruction fine-tuning?',
      options: [
        'To make the model generate longer random paragraphs',
        'To align a raw base model so it follows user prompts as a helpful assistant',
        'To shrink the model down to 0 bytes',
        'To train the model on raw unfiltered web scrapes'
      ],
      answer: 1,
      explanation: 'Fine-tuning trains the model on curated prompt/response datasets to follow user instructions.'
    }
  },
  {
    id: 'rlhf',
    chapter: 'learns',
    name: 'RLHF (Reinforcement Learning from Human Feedback)',
    level: 'Advanced',
    tagline: 'Giving the AI thumbs up and thumbs down to teach safety and tone',
    explanation: 'RLHF uses human preference ratings to train a Reward Model, which then guides the LLM via reinforcement learning (PPO/DPO) to optimize outputs for alignment.',
    analogy: 'Imagine training a dog with treats and gentle corrections. When the AI gives a helpful, honest answer, human evaluators give it a high score. When it bluffs or gets rude, it gets a low score. Over time, it learns what humans consider helpful, honest, and harmless.',
    example: 'If a user asks "How do I deal with exam stress?", the model learns to provide empathetic, safe advice rather than dismissive remarks.',
    demo: 'rlhf',
    quiz: {
      question: 'What does RLHF stand for in AI development?',
      options: [
        'Rapid Language High Frequency',
        'Reinforcement Learning from Human Feedback',
        'Real-time Logic for Human Formulation',
        'Random Line Height Format'
      ],
      answer: 1,
      explanation: 'RLHF uses human preference ratings to refine model outputs for helpfulness, accuracy, and safety.'
    }
  },
  {
    id: 'prompting',
    chapter: 'talking',
    name: 'Prompting',
    level: 'Beginner',
    tagline: 'The art of asking for what you actually want',
    explanation: 'Prompt engineering structures input context, roles, constraints, and schemas to steer model outputs toward desired formats and behaviors.',
    analogy: 'Asking an AI "write a story" is like walking into a restaurant and telling the chef "cook food". Prompt engineering is specifying the cuisine, dietary restrictions, portion size, and presentation style so you get exactly what you wanted.',
    example: 'Using: "Act as a senior developer. Review this Python function for memory leaks. Output findings in 3 bullet points."',
    demo: 'prompting',
    quiz: {
      question: 'Which practice improves prompt engineering results?',
      options: [
        'Using vague single-word prompts',
        'Providing clear role context, specific constraints, and output formatting examples',
        'Typing in all CAPITAL LETTERS repeatedly',
        'Asking the AI to guess what you are thinking'
      ],
      answer: 1,
      explanation: 'Clear instructions, role-playing, constraints, and structured examples help steer model responses.'
    }
  },
  {
    id: 'zero-few-shot',
    chapter: 'talking',
    name: 'Zero-Shot & Few-Shot',
    level: 'Intermediate',
    tagline: 'Asking cold vs. showing a couple of worked examples first',
    explanation: 'Zero-shot relies on pre-trained knowledge without examples. Few-shot includes 1 to 5 input-output pairs inside the prompt payload to demonstrate desired patterns.',
    analogy: 'Zero-shot is handing a new employee a form with just a header ("Classify customer feedback"). Few-shot is attaching 2 completed example forms so they see exactly how you expect it formatted.',
    example: 'Few-shot prompt:\n"Input: Great product! -> Positive"\n"Input: Broke instantly -> Negative"\n"Input: Works fine -> ?',
    demo: null,
    quiz: {
      question: 'What is the main difference between Zero-Shot and Few-Shot prompting?',
      options: [
        'Zero-shot uses zero tokens; few-shot uses 1 million tokens',
        'Zero-shot provides no prior examples in the prompt; Few-shot provides a few sample input/output pairs',
        'Zero-shot is for images; Few-shot is for audio',
        'Zero-shot only works on mobile phones'
      ],
      answer: 1,
      explanation: 'In-context learning improves significantly when models are provided with concrete examples (few-shot).'
    }
  },
  {
    id: 'temperature',
    chapter: 'talking',
    name: 'Temperature',
    level: 'Intermediate',
    tagline: 'The creativity slider — from accountant to poet',
    explanation: 'Temperature scales logit values before applying softmax token probability sampling. Lower values yield deterministic outputs; higher values increase randomness.',
    analogy: 'Low temperature (0.0) is a strict accountant who always picks the single most statistically probable word every time. High temperature (0.9) is a creative poet who picks unexpected, creative word choices for variety.',
    example: 'Use temperature 0.0 for coding and math (where 2+2 must equal 4). Use temperature 0.8 for brainstorming or creative story writing.',
    demo: 'temperature',
    quiz: {
      question: 'If you want an AI to write python code or solve math equations accurately, what temperature setting should you use?',
      options: ['High temperature (0.9 - 1.0)', 'Low temperature (0.0 - 0.2)', 'Negative temperature (-1.0)', 'Random temperature'],
      answer: 1,
      explanation: 'Low temperature minimizes random token sampling, producing precise, consistent, and factual outputs.'
    }
  },
  {
    id: 'hallucination',
    chapter: 'talking',
    name: 'Hallucination',
    level: 'Beginner',
    tagline: 'Confidently bluffed false information',
    explanation: 'Because LLMs predict probable token sequences rather than consulting an internal truth engine, they can generate plausible-sounding falsehoods when ungrounded.',
    analogy: 'Imagine a student taking a test who doesn\'t know the answer, but writes a brilliantly eloquent 3-page essay making up fake historical dates and non-existent court cases with total confidence.',
    example: 'An AI citing a fake legal case like "Johnson v. Smith (2019)" complete with non-existent page numbers and quotes.',
    demo: 'hallucination',
    quiz: {
      question: 'Why do LLMs suffer from hallucinations?',
      options: [
        'Because they get tired late at night',
        'Because they generate text based on statistical word probability rather than built-in fact verification',
        'Because their camera lens gets dirty',
        'Because they deliberately try to trick humans'
      ],
      answer: 1,
      explanation: 'LLMs are pattern matchers, not truth engines. Without external ground-truth validation, probabilities can produce false facts.'
    }
  },
  {
    id: 'rag',
    chapter: 'smarter',
    name: 'RAG (Retrieval-Augmented Generation)',
    level: 'Intermediate',
    tagline: 'Giving the AI an open-book exam with custom documents',
    explanation: 'RAG fetches relevant document chunks from a vector database matching the user query and injects those retrieved facts directly into the prompt payload.',
    analogy: 'Instead of asking a doctor to memorize every medical paper written in human history, you hand the doctor the patient\'s exact medical chart right before they diagnose.',
    example: 'Asking a company bot "What is our refund policy?" -> RAG searches internal PDFs, extracts Section 4.2, attaches it to the prompt, and returns an accurate answer with citations.',
    demo: 'rag',
    quiz: {
      question: 'What does RAG allow an AI application to do?',
      options: [
        'Retrain the model from scratch every minute',
        'Retrieve factual documents from a private database and attach them to the prompt for grounded answers',
        'Generate 3D animated cartoons from text',
        'Speed up the GPU fan speed'
      ],
      answer: 1,
      explanation: 'RAG combines vector retrieval with generative text, keeping answers factual and grounded in custom data.'
    }
  },
  {
    id: 'context-engineering',
    chapter: 'smarter',
    name: 'Context Engineering',
    level: 'Advanced',
    tagline: 'Designing the perfect payload for the context window',
    explanation: 'Context Engineering systematically manages system personas, RAG chunks, message history truncation, tool definitions, and output schemas inside the prompt window.',
    analogy: 'Imagine a theater director preparing an actor\'s briefing folder: picking only the relevant scene backstory, rules, tools, and recent plot events so the actor plays the scene flawlessly.',
    example: 'Assembling a prompt containing: [System Persona] + [User Profile] + [Top 3 RAG Chunks] + [API Tools] + [Last 4 Messages].',
    demo: null,
    quiz: {
      question: 'What is the focus of Context Engineering?',
      options: [
        'Designing physical server hardware',
        'Architecting the dynamic payload of instructions, data chunks, and tools passed into the context window',
        'Selling AI subscriptions online',
        'Deleting all past conversation logs'
      ],
      answer: 1,
      explanation: 'Context Engineering systematically manages what information fills the model context window to maximize quality.'
    }
  },
  {
    id: 'mcp',
    chapter: 'smarter',
    name: 'MCP (Model Context Protocol)',
    level: 'Advanced',
    tagline: 'The universal USB-C plug for AI tools and data',
    explanation: 'Created by Anthropic, Model Context Protocol (MCP) is an open client-server standard for securely exposing tools, prompts, and resources to LLMs.',
    analogy: 'Before USB, every computer peripheral needed a different custom cable. MCP is the universal USB-C standard that lets any AI model connect securely to any database, file system, or API without custom code for each.',
    example: 'An MCP server for PostgreSQL allows Claude Desktop or your custom app to execute SQL queries securely through a unified protocol.',
    demo: 'mcp',
    quiz: {
      question: 'What is the main purpose of Model Context Protocol (MCP)?',
      options: [
        'To make AI models generate images faster',
        'To provide an open standard protocol for connecting AI models safely to external tools, databases, and APIs',
        'To replace HTML and CSS on the web',
        'To restrict AI models from accessing any data'
      ],
      answer: 1,
      explanation: 'MCP standardizes how applications expose tools and data sources to LLMs.'
    }
  },
  {
    id: 'agents',
    chapter: 'beyond',
    name: 'AI Agents',
    level: 'Intermediate',
    tagline: 'AI that takes action, runs tools, and completes goals',
    explanation: 'AI Agents combine an LLM reasoning engine with planning loops and external tool execution (web search, code sandbox, database writes) to achieve multi-step goals autonomously.',
    analogy: 'A chatbot is an advisor who replies to your email with suggestions. An AI Agent is an executive assistant who takes your request, searches flights, compares prices, books the hotel, and emails you the confirmation.',
    example: 'An agent receiving the goal "Fix bug #402": it clones the repository, searches error logs, edits code files, runs tests, and creates a pull request.',
    demo: 'agents',
    quiz: {
      question: 'What distinguishes an AI Agent from a basic Chatbot?',
      options: [
        'Agents only speak in foreign languages',
        'Agents can autonomously break down goals, make plans, call external tools, and loop until tasks are completed',
        'Chatbots are powered by GPUs, agents run on solar panels',
        'Agents do not use LLMs'
      ],
      answer: 1,
      explanation: 'Agents combine reasoning loops with tool access to execute multi-step workflows autonomously.'
    }
  },
  {
    id: 'multimodal',
    chapter: 'beyond',
    name: 'Multimodal AI',
    level: 'Intermediate',
    tagline: 'AI that sees, hears, speaks, and writes',
    explanation: 'Multimodal architectures process and generate multiple modalities (text, vision, audio, video) in a shared semantic representation space.',
    analogy: 'Old AI was like a text teletype machine. Multimodal AI is like a human collaborator who can look at a sketch on a whiteboard, listen to you talk, and draw a response back.',
    example: 'Uploading a photo of a messy fridge to GPT-4o/Gemini and asking "What recipes can I cook with these ingredients?"',
    demo: null,
    quiz: {
      question: 'What makes an AI model "multimodal"?',
      options: [
        'It can run on multiple operating systems',
        'It natively understands and generates multiple modalities like text, vision, audio, and video',
        'It costs multiple dollars per token',
        'It requires multiple users to log in at once'
      ],
      answer: 1,
      explanation: 'Multimodal models process diverse media types (text, vision, audio) in a shared representation space.'
    }
  },
  {
    id: 'reasoning-models',
    chapter: 'beyond',
    name: 'Reasoning Models',
    level: 'Advanced',
    tagline: 'AI trained to think before speaking',
    explanation: 'Reasoning models (like OpenAI o1/o3 or DeepSeek-R1) generate extended hidden Chain of Thought tokens during inference to systematically break down math, logic, and coding problems.',
    analogy: 'Instead of blurting out the first answer that pops into its head, a reasoning model grabs a scratchpad, tests step 1, tries step 2, catches its own mistake, and only gives you the final verified answer.',
    example: 'Solving a hard riddle or debugging an algorithm: the model spends 15 seconds generating hidden reasoning tokens before outputting the correct code.',
    demo: null,
    quiz: {
      question: 'How do Reasoning Models improve performance on hard math and logic problems?',
      options: [
        'By guessing faster',
        'By using hidden Chain of Thought tokens to think through steps and self-correct during inference',
        'By asking human tutors for help on Discord',
        'By deleting difficult questions'
      ],
      answer: 1,
      explanation: 'Extended inference-time computation allows reasoning models to plan, verify, and correct logical steps.'
    }
  },
  {
    id: 'small-models',
    chapter: 'beyond',
    name: 'Small Language Models (SLMs)',
    level: 'Intermediate',
    tagline: 'Compact AI designed to run locally on your phone or laptop',
    explanation: 'SLMs (such as Phi-3, Gemma-2B, Llama-3-8B) are compact models distilled with high-quality synthetic data for fast local inference on edge hardware.',
    analogy: 'If a massive 400B LLM is a freight train requiring a power plant, an SLM (1B-8B) is a sleek electric scooter that runs on a small battery.',
    example: 'Running an offline AI privacy assistant on your iPhone or laptop without sending data to cloud servers.',
    demo: null,
    quiz: {
      question: 'What is a major advantage of Small Language Models (SLMs)?',
      options: [
        'They require massive server farms with 10,000 GPUs',
        'They can run locally on consumer devices like smartphones and laptops with low latency and high privacy',
        'They take 3 days to answer a single question',
        'They can only be used by government agencies'
      ],
      answer: 1,
      explanation: 'SLMs deliver fast, private, offline inference directly on local edge hardware.'
    }
  },
  {
    id: 'agi-asi',
    chapter: 'beyond',
    name: 'AGI vs. ASI',
    level: 'Advanced',
    tagline: 'Human-level AI vs. Superhuman AI',
    explanation: 'AGI (Artificial General Intelligence) refers to AI systems matching human cognitive capabilities across economically valuable tasks. ASI (Artificial Superintelligence) refers to AI systems far surpassing human intelligence in every domain.',
    analogy: 'AGI is an AI that can pass any university exam, land any white-collar job, and adapt like a smart human. ASI is an AI that surpasses the collective intelligence of all humans combined across every field.',
    example: 'AGI could work as a software engineer, doctor, or writer. ASI could invent novel physics theories or cure complex diseases.',
    demo: null,
    quiz: {
      question: 'What is the key difference between AGI and ASI?',
      options: [
        'AGI stands for Apple Graphics Interface; ASI stands for Android System Integration',
        'AGI matches general human intelligence across tasks; ASI far surpasses human intelligence across all fields',
        'AGI is for text; ASI is for video games',
        'There is no difference'
      ],
      answer: 1,
      explanation: 'AGI equals human capability across economic tasks, whereas ASI significantly exceeds all human intelligence combined.'
    }
  }
];
