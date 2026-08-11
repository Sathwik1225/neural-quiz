const quizData = {
  dsa: {
    name: "Data Structures & Algorithms",
    code: "DSA / CORE LOGIC",
    icon: "⟐",
    description: "Complexity, arrays, trees, graphs and algorithmic thinking.",
    questions: [
      ["What is the average time complexity of searching in a balanced Binary Search Tree?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], 1],
      ["Which data structure follows LIFO order?", ["Queue", "Heap", "Stack", "Graph"], 2],
      ["Which sorting algorithm has O(n log n) average time complexity and is generally in-place?", ["Merge Sort", "Bubble Sort", "Quick Sort", "Counting Sort"], 2],
      ["What is the space complexity of an adjacency matrix for V vertices?", ["O(V)", "O(E)", "O(V²)", "O(V + E)"], 2],
      ["Which traversal of a Binary Search Tree produces sorted values?", ["Preorder", "Inorder", "Postorder", "Level order"], 1],
      ["A queue is primarily based on which principle?", ["LIFO", "FIFO", "Random access", "Divide and conquer"], 1],
      ["Which algorithm finds shortest paths from one source when edge weights are non-negative?", ["Kruskal", "Dijkstra", "DFS", "Floyd's cycle detection"], 1],
      ["What is the worst-case time complexity of binary search on a sorted array?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], 1],
      ["Which technique stores results of overlapping subproblems to avoid repeated work?", ["Greedy", "Backtracking", "Dynamic Programming", "Hashing"], 2],
      ["Which data structure is commonly used by BFS?", ["Stack", "Queue", "Heap", "Set"], 1]
    ]
  },
  fullstack: {
    name: "Full Stack Development",
    code: "FULL STACK / WEB",
    icon: "⌘",
    description: "Frontend, APIs, authentication, HTTP and modern web architecture.",
    questions: [
      ["Which HTTP method is conventionally used to create a new resource?", ["GET", "POST", "DELETE", "HEAD"], 1],
      ["Which language is executed directly in the browser for typical web interactivity?", ["Python", "Java", "JavaScript", "SQL"], 2],
      ["What does REST primarily define?", ["A database engine", "An architectural style for networked APIs", "A CSS framework", "A compiler"], 1],
      ["Which status code means 'Not Found'?", ["200", "301", "404", "500"], 2],
      ["What is the purpose of a database ORM?", ["Encrypt the browser", "Map application objects to database data", "Host DNS", "Compress images"], 1],
      ["Which storage is commonly used for a short-lived browser session token?", ["sessionStorage", "GPU memory", "DNS cache", "CSS variables"], 0],
      ["What does CORS control?", ["CPU scheduling", "Cross-origin browser requests", "SQL indexing", "Image compression"], 1],
      ["Which technology is commonly used to secure passwords before storing them?", ["Plain text", "Hashing", "Base64 only", "URL encoding"], 1],
      ["What does responsive design aim to achieve?", ["Faster SQL queries", "Layouts that adapt to different screen sizes", "Serverless deployment only", "Password recovery"], 1],
      ["Which component usually sits between a client and multiple backend services?", ["Load balancer/API gateway", "CSS selector", "Database column", "Browser tab"], 0]
    ]
  },
  python: {
    name: "Python Basics",
    code: "PYTHON / LANGUAGE",
    icon: "λ",
    description: "Core syntax, data structures, functions, exceptions and Python behavior.",
    questions: [
      ["Which keyword defines a function in Python?", ["func", "define", "def", "function"], 2],
      ["What is the type of [1, 2, 3]?", ["Tuple", "Set", "List", "Dictionary"], 2],
      ["Which collection stores key-value pairs?", ["List", "Tuple", "Dictionary", "String"], 2],
      ["What does len('Python') return?", ["5", "6", "7", "None"], 1],
      ["Which operator performs floor division?", ["/", "//", "%", "**"], 1],
      ["What is the output of bool([])?", ["True", "False", "None", "Error"], 1],
      ["Which keyword is used to handle an exception?", ["catch", "except", "error", "handle"], 1],
      ["What does range(5) generate values starting from?", ["1", "0", "-1", "5"], 1],
      ["Which statement creates a set with elements 1, 2 and 3?", ["[1,2,3]", "(1,2,3)", "{1,2,3}", "{1:2:3}"], 2],
      ["What does '==' check in Python?", ["Object identity only", "Value equality", "Variable declaration", "Memory allocation"], 1]
    ]
  },
  system: {
    name: "System Design",
    code: "SYSTEM / ARCHITECTURE",
    icon: "◈",
    description: "Scalability, caching, load balancing, consistency and distributed systems.",
    questions: [
      ["What is horizontal scaling?", ["Increasing CPU in one server", "Adding more server instances", "Deleting replicas", "Reducing storage"], 1],
      ["What is the primary purpose of a cache?", ["Increase repeated-read speed", "Replace all databases", "Encrypt passwords", "Compile code"], 0],
      ["A load balancer primarily distributes what?", ["Requests across servers", "Database schemas", "CSS files", "User passwords"], 0],
      ["Which component is best suited for asynchronous background jobs?", ["Message queue", "HTML tag", "DNS record", "CDN only"], 0],
      ["What does database replication provide?", ["Multiple copies of data", "Only encryption", "Fewer users", "Source code formatting"], 0],
      ["What is a CDN mainly used for?", ["Serving content closer to users", "Running SQL joins", "Managing passwords", "Writing APIs"], 0],
      ["In distributed systems, eventual consistency means replicas may:", ["Never synchronize", "Temporarily differ before converging", "Always be identical instantly", "Lose all data"], 1],
      ["What does sharding usually split?", ["A dataset across multiple partitions/servers", "One HTTP request", "A CSS file", "A password"], 0],
      ["Which design property means a service continues operating despite some component failures?", ["Fault tolerance", "Serialization", "Minification", "Compilation"], 0],
      ["Why are stateless application servers easier to scale horizontally?", ["Any instance can handle a request without local session state", "They never use databases", "They require one server", "They disable HTTP"], 0]
    ]
  },
  dbms: {
    name: "DBMS",
    code: "DATA / DATABASE",
    icon: "▦",
    description: "Relational models, SQL, normalization, transactions and indexing.",
    questions: [
      ["Which SQL command retrieves data?", ["SELECT", "PUSH", "FETCHROW", "OPEN"], 0],
      ["Which key uniquely identifies a row in a table?", ["Foreign key", "Primary key", "Candidate value", "Index only"], 1],
      ["Which normal form removes partial dependency on a composite key?", ["1NF", "2NF", "3NF", "BCNF"], 1],
      ["Which ACID property means a transaction is all-or-nothing?", ["Consistency", "Isolation", "Atomicity", "Durability"], 2],
      ["Which SQL clause filters groups after GROUP BY?", ["WHERE", "HAVING", "ORDER BY", "LIMIT"], 1],
      ["What does an index generally improve?", ["Read/search performance", "Disk capacity", "Password strength", "Table meaning"], 0],
      ["Which JOIN returns matching rows from both tables?", ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "FULL JOIN"], 0],
      ["What does COMMIT do in a transaction?", ["Makes changes permanent", "Deletes the database", "Creates a table", "Starts a query"], 0],
      ["A foreign key primarily enforces:", ["Referential integrity", "Sorting", "Compression", "Encryption"], 0],
      ["Which SQL aggregate counts rows?", ["TOTAL()", "COUNT()", "ROWS()", "NUMBER()"], 1]
    ]
  },
  cn: {
    name: "Computer Networks",
    code: "NETWORK / PROTOCOLS",
    icon: "⌁",
    description: "TCP/IP, OSI, routing, HTTP, DNS and network fundamentals.",
    questions: [
      ["Which protocol translates domain names to IP addresses?", ["FTP", "DNS", "SSH", "ARP"], 1],
      ["Which layer of the OSI model handles routing?", ["Physical", "Data Link", "Network", "Application"], 2],
      ["TCP is best described as:", ["Connection-oriented and reliable", "Connectionless and unreliable", "Only a routing protocol", "A DNS service"], 0],
      ["Which protocol is commonly used to securely transfer web pages?", ["HTTP", "HTTPS", "SMTP", "DHCP"], 1],
      ["What does an IP address identify?", ["A network interface/addressable endpoint", "A file", "A password", "A CPU instruction"], 0],
      ["Which protocol automatically assigns IP configuration to clients?", ["DNS", "DHCP", "FTP", "IMAP"], 1],
      ["What is a router mainly responsible for?", ["Forwarding packets between networks", "Rendering web pages", "Storing passwords", "Compiling programs"], 0],
      ["Which transport protocol is connectionless?", ["TCP", "UDP", "TLS", "HTTP"], 1],
      ["What does a MAC address identify at the local network level?", ["A network interface", "A website", "A database", "A process"], 0],
      ["Which device primarily connects devices within the same LAN?", ["Switch", "Router", "Modem only", "Firewall rule"], 0]
    ]
  }
};

const topicGrid = document.getElementById("topicGrid");
const quizModal = document.getElementById("quizModal");
const resultModal = document.getElementById("resultModal");
const questionArea = document.getElementById("questionArea");
const nextBtn = document.getElementById("nextBtn");
const feedback = document.getElementById("feedback");
const progressBar = document.getElementById("progressBar");
const questionCounter = document.getElementById("questionCounter");
const scoreLive = document.getElementById("scoreLive");
const quizTitle = document.getElementById("quizTitle");
const quizCode = document.getElementById("quizCode");
const resultPercent = document.getElementById("resultPercent");
const resultScore = document.getElementById("resultScore");
const resultAccuracy = document.getElementById("resultAccuracy");
const resultMessage = document.getElementById("resultMessage");
const soundToggle = document.getElementById("soundToggle");

let currentTopic = null;
let currentQuestion = 0;
let score = 0;
let answered = false;
let soundOn = true;

function renderTopics() {
  const entries = Object.entries(quizData);
  topicGrid.innerHTML = entries.map(([key, topic], index) => `
    <article class="topic-card" data-topic="${key}" tabindex="0" role="button" aria-label="Start ${topic.name} quiz">
      <span class="topic-number">0${index + 1} / MODULE</span>
      <div class="topic-icon">${topic.icon}</div>
      <h3>${topic.name}</h3>
      <p>${topic.description}</p>
      <div class="card-bottom">
        <span class="q-count">10 QUESTIONS</span>
        <span class="launch">↗</span>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".topic-card").forEach(card => {
    card.addEventListener("click", () => startQuiz(card.dataset.topic));
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") startQuiz(card.dataset.topic);
    });
  });
}

function startQuiz(topicKey) {
  currentTopic = topicKey;
  currentQuestion = 0;
  score = 0;
  answered = false;
  const topic = quizData[topicKey];

  quizTitle.textContent = topic.name;
  quizCode.textContent = topic.code;
  quizModal.classList.remove("hidden");
  resultModal.classList.add("hidden");
  document.body.style.overflow = "hidden";
  renderQuestion();
  beep(520, .05);
}

function renderQuestion() {
  const topic = quizData[currentTopic];
  const [question, options] = topic.questions[currentQuestion];
  answered = false;
  nextBtn.disabled = true;
  feedback.textContent = "SELECT ONE RESPONSE";
  questionCounter.textContent = `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / 10`;
  scoreLive.textContent = `SCORE ${String(score).padStart(2, "0")}`;
  progressBar.style.width = `${((currentQuestion + 1) / 10) * 100}%`;

  questionArea.innerHTML = `
    <span class="question-tag">${topic.code} // QUERY ${String(currentQuestion + 1).padStart(2, "0")}</span>
    <h3>${escapeHtml(question)}</h3>
    <div class="options">
      ${options.map((option, i) => `
        <button class="option" type="button" data-index="${i}">
          <span class="option-index">${String.fromCharCode(65 + i)}</span>${escapeHtml(option)}
        </button>
      `).join("")}
    </div>
  `;

  questionArea.querySelectorAll(".option").forEach(btn => {
    btn.addEventListener("click", () => selectAnswer(Number(btn.dataset.index)));
  });
}

function selectAnswer(index) {
  if (answered) return;
  answered = true;

  const [question, options, correct] = quizData[currentTopic].questions[currentQuestion];
  const buttons = [...questionArea.querySelectorAll(".option")];
  buttons.forEach(btn => btn.disabled = true);

  buttons[correct].classList.add("correct");

  if (index === correct) {
    score++;
    feedback.textContent = "✓ CORRECT — NEURAL MATCH CONFIRMED";
    feedback.style.color = "var(--green)";
    beep(760, .08);
  } else {
    buttons[index].classList.add("wrong");
    feedback.textContent = `✕ INCORRECT — CORRECT RESPONSE: ${String.fromCharCode(65 + correct)}`;
    feedback.style.color = "var(--danger)";
    beep(220, .12);
  }

  scoreLive.textContent = `SCORE ${String(score).padStart(2, "0")}`;
  nextBtn.disabled = false;
  nextBtn.textContent = currentQuestion === 9 ? "VIEW RESULT →" : "NEXT →";
}

function nextQuestion() {
  if (!answered) return;
  if (currentQuestion === 9) {
    showResult();
    return;
  }
  currentQuestion++;
  renderQuestion();
  beep(520, .04);
}

function showResult() {
  const percent = Math.round((score / 10) * 100);
  resultPercent.textContent = `${percent}%`;
  resultScore.textContent = `${score}/10`;
  resultAccuracy.textContent = `${percent}%`;

  let message;
  if (percent === 100) message = "Perfect signal. Your fundamentals are operating at full bandwidth.";
  else if (percent >= 80) message = "Strong signal. You understand the core concepts, but there is still room to sharpen edge cases.";
  else if (percent >= 60) message = "Partial signal. The foundation exists; targeted revision will close the gaps.";
  else message = "Weak signal. Don't memorize the answers. Rebuild the underlying concepts and run the module again.";

  resultMessage.textContent = message;
  quizModal.classList.add("hidden");
  resultModal.classList.remove("hidden");
  beep(percent >= 60 ? 880 : 260, .15);
}

function closeAll() {
  quizModal.classList.add("hidden");
  resultModal.classList.add("hidden");
  document.body.style.overflow = "";
}

document.getElementById("closeQuiz").addEventListener("click", closeAll);
document.getElementById("nextBtn").addEventListener("click", nextQuestion);
document.getElementById("retryBtn").addEventListener("click", () => startQuiz(currentTopic));
document.getElementById("backTopicsBtn").addEventListener("click", () => {
  closeAll();
  document.getElementById("topics").scrollIntoView({ behavior: "smooth" });
});
soundToggle.addEventListener("click", () => {
  soundOn = !soundOn;
  soundToggle.textContent = soundOn ? "◉" : "○";
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeAll();
  if (e.key === "Enter" && !quizModal.classList.contains("hidden") && !nextBtn.disabled) nextQuestion();
});

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

let audioContext;
function beep(freq, duration) {
  if (!soundOn) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.frequency.value = freq;
    osc.type = "sine";
    gain.gain.setValueAtTime(.035, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + duration);
    osc.connect(gain).connect(audioContext.destination);
    osc.start();
    osc.stop(audioContext.currentTime + duration);
  } catch (_) {}
}

/* Parallax */
const parallaxItems = document.querySelectorAll("[data-parallax]");
let scrollY = 0;
window.addEventListener("scroll", () => {
  scrollY = window.scrollY;
  parallaxItems.forEach(item => {
    const speed = Number(item.dataset.parallax);
    item.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
  });
}, { passive: true });

/* Scientific particle field */
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");
let particles = [];
let mouse = { x: -9999, y: -9999 };

function resizeCanvas() {
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  particles = Array.from({ length: Math.min(95, Math.floor(window.innerWidth / 13)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - .5) * .25,
    vy: (Math.random() - .5) * .25,
    r: Math.random() * 1.5 + .4
  }));
}
function animateParticles() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1;
    if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1;
    const dx = p.x - mouse.x, dy = p.y - mouse.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 130) { p.x += dx / distance * .35; p.y += dy / distance * .35; }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(70,190,255,.55)";
    ctx.fill();
  });

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d = Math.hypot(dx, dy);
      if (d < 110) {
        ctx.strokeStyle = `rgba(57,217,255,${.08 * (1 - d / 110)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateParticles);
}
window.addEventListener("resize", resizeCanvas);
window.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });

resizeCanvas();
animateParticles();
renderTopics();
