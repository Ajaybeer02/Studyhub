document.addEventListener("DOMContentLoaded", () => {
  const startQuiz = document.getElementById("startQuiz");
  const quizCard = document.getElementById("quizCard");
  const questionText = document.getElementById("questionText");
  const optionsContainer = document.getElementById("optionsContainer");
  const nextBtn = document.getElementById("nextBtn");
  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");
  const categorySelect = document.getElementById("category");
  const categorySelectSection = document.getElementById("categorySelectSection");

  const resultCard = document.getElementById("resultCard");
  const scoreSummary = document.getElementById("scoreSummary");
  const feedbackText = document.getElementById("feedbackText");
  const retryBtn = document.getElementById("retryBtn");
  const backBtn = document.getElementById("backBtn");

  const quizData = {
  cn: [
    { q: "What does TCP stand for?", o: ["Transmission Control Protocol", "Transfer Connection Process", "Time Control Protocol", "Terminal Connection Point"], a: 0 },
    { q: "Which layer handles routing?", o: ["Data Link", "Network", "Transport", "Physical"], a: 1 },
    { q: "Which protocol is used for emails?", o: ["SMTP", "FTP", "HTTP", "SSH"], a: 0 },
    { q: "What is the port number of HTTP?", o: ["21", "25", "80", "110"], a: 2 },
    { q: "IP stands for?", o: ["Internet Protocol", "Internal Program", "Internet Process", "Interconnected Path"], a: 0 },
    { q: "Which protocol is connectionless?", o: ["TCP", "UDP", "FTP", "SMTP"], a: 1 },
    { q: "What is the data unit of the network layer?", o: ["Packet", "Frame", "Segment", "Bit"], a: 0 },
    { q: "Which device connects different networks?", o: ["Switch", "Router", "Hub", "Repeater"], a: 1 },
    { q: "Which layer converts bits to signals?", o: ["Physical", "Data Link", "Transport", "Application"], a: 0 },
    { q: "What does DNS stand for?", o: ["Domain Name System", "Digital Network Service", "Domain Naming Server", "Data Name Source"], a: 0 },
    { q: "Which protocol is used for file transfer?", o: ["FTP", "SMTP", "DNS", "HTTP"], a: 0 },
    { q: "Which layer ensures reliable delivery?", o: ["Transport", "Network", "Data Link", "Session"], a: 0 },
    { q: "Which addressing is used in the Internet?", o: ["Physical", "Logical", "Port", "MAC"], a: 1 },
    { q: "IPv4 address size is?", o: ["32-bit", "64-bit", "128-bit", "16-bit"], a: 0 },
    { q: "ARP is used for?", o: ["Resolving IP to MAC", "Resolving MAC to IP", "Assigning IP", "Routing"], a: 0 },
    { q: "Which layer is responsible for encryption?", o: ["Presentation", "Session", "Application", "Transport"], a: 0 },
    { q: "HTTP is based on which protocol?", o: ["TCP", "UDP", "IP", "SMTP"], a: 0 },
    { q: "Which topology has a single point of failure?", o: ["Star", "Mesh", "Bus", "Ring"], a: 0 },
    { q: "Which device regenerates signal strength?", o: ["Repeater", "Router", "Hub", "Bridge"], a: 0 },
    { q: "What is the default port for HTTPS?", o: ["443", "80", "21", "25"], a: 0 }
  ],

  oops: [
    { q: "What is encapsulation?", o: ["Data hiding", "Inheritance", "Polymorphism", "Abstraction"], a: 0 },
    { q: "Which keyword is used for inheritance in C++?", o: ["extends", "inherits", ":", "derive"], a: 2 },
    { q: "What does OOP stand for?", o: ["Object Oriented Programming", "Object Open Process", "Original Object Programming", "Operational Object Process"], a: 0 },
    { q: "Which concept allows reusing code?", o: ["Inheritance", "Encapsulation", "Polymorphism", "Abstraction"], a: 0 },
    { q: "Which is an example of polymorphism?", o: ["Function Overloading", "Data Hiding", "Encapsulation", "Abstraction"], a: 0 },
    { q: "Which function is called automatically in a class?", o: ["Constructor", "Destructor", "Friend", "Virtual"], a: 0 },
    { q: "What is data abstraction?", o: ["Hiding internal details", "Showing everything", "Encapsulation", "Inheritance"], a: 0 },
    { q: "Which keyword prevents inheritance?", o: ["final", "const", "static", "sealed"], a: 0 },
    { q: "A class inside another class is called?", o: ["Inner class", "Derived class", "Parent class", "Child class"], a: 0 },
    { q: "Which concept represents real-world entities?", o: ["Object", "Method", "Function", "Class"], a: 0 },
    { q: "Destructor name starts with?", o: ["~", "!", "?", "#"], a: 0 },
    { q: "Which keyword makes a function overrideable?", o: ["virtual", "static", "const", "void"], a: 0 },
    { q: "Which function is used to copy objects?", o: ["Copy Constructor", "Move Constructor", "Virtual", "Friend"], a: 0 },
    { q: "Private members are accessible by?", o: ["Members of same class", "Derived classes", "Any class", "Friends only"], a: 0 },
    { q: "What is function overloading?", o: ["Same name, different parameters", "Same parameters", "Different names", "Same return type"], a: 0 },
    { q: "What is inheritance?", o: ["Acquiring properties from base class", "Hiding data", "Polymorphism", "Abstraction"], a: 0 },
    { q: "Which OOP principle is about one interface, multiple forms?", o: ["Polymorphism", "Encapsulation", "Inheritance", "Abstraction"], a: 0 },
    { q: "Can constructors be overloaded?", o: ["Yes", "No"], a: 0 },
    { q: "Which keyword is used to access base class members?", o: ["super", "base", "this", "parent"], a: 1 },
    { q: "What is multiple inheritance?", o: ["One class inherits from many", "Many inherit from one", "One class only", "No inheritance"], a: 0 }
  ],

  c: [
    { q: "Who developed C language?", o: ["James Gosling", "Dennis Ritchie", "Bjarne Stroustrup", "Guido van Rossum"], a: 1 },
    { q: "C is a ____ language.", o: ["High-level", "Assembly", "Markup", "Machine"], a: 0 },
    { q: "Which symbol is used to comment in C?", o: ["//", "#", "--", "/* */"], a: 3 },
    { q: "Header files in C end with?", o: [".c", ".cpp", ".h", ".obj"], a: 2 },
    { q: "Which function is used to print text?", o: ["printf()", "cout<<", "System.out.print()", "display()"], a: 0 },
    { q: "Which data type stores characters?", o: ["char", "int", "float", "string"], a: 0 },
    { q: "Which keyword is used to declare constants?", o: ["final", "const", "static", "let"], a: 1 },
    { q: "The default return type of a function is?", o: ["int", "void", "float", "char"], a: 0 },
    { q: "Which operator is used for pointer dereferencing?", o: ["*", "&", "%", "$"], a: 0 },
    { q: "Which function is used to take input?", o: ["scanf()", "input()", "cin>>", "gets()"], a: 0 },
    { q: "Arrays in C start from index?", o: ["0", "1", "-1", "Depends"], a: 0 },
    { q: "Which function allocates memory?", o: ["malloc()", "alloc()", "new()", "create()"], a: 0 },
    { q: "Which operator is used to get the address of a variable?", o: ["&", "*", "#", "%"], a: 0 },
    { q: "Which loop checks condition after execution?", o: ["do-while", "for", "while", "nested"], a: 0 },
    { q: "Which function ends program execution?", o: ["exit()", "stop()", "halt()", "terminate()"], a: 0 },
    { q: "Which header is required for printf()?", o: ["stdio.h", "conio.h", "stdlib.h", "string.h"], a: 0 },
    { q: "Which keyword defines a structure?", o: ["struct", "class", "record", "define"], a: 0 },
    { q: "What is sizeof(char)?", o: ["1 byte", "2 bytes", "4 bytes", "8 bytes"], a: 0 },
    { q: "Which function copies strings?", o: ["strcpy()", "copy()", "assign()", "transfer()"], a: 0 },
    { q: "Which keyword is used to return a value?", o: ["return", "break", "goto", "yield"], a: 0 }
  ],

  cpp: [
    { q: "C++ is an extension of which language?", o: ["Python", "C", "Java", "Assembly"], a: 1 },
    { q: "Which feature supports function overloading?", o: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"], a: 1 },
    { q: "Who developed C++?", o: ["Dennis Ritchie", "Bjarne Stroustrup", "James Gosling", "Ken Thompson"], a: 1 },
    { q: "Which operator is overloaded by default?", o: ["=", "+", "()", "[]"], a: 0 },
    { q: "Which concept hides data implementation?", o: ["Encapsulation", "Inheritance", "Polymorphism", "Abstraction"], a: 0 },
    { q: "What is STL?", o: ["Standard Template Library", "Software Test Library", "Simple Template List", "Standard Tool Library"], a: 0 },
    { q: "Which of these is not a C++ data type?", o: ["float", "real", "int", "char"], a: 1 },
    { q: "Which header is needed for cout?", o: ["iostream", "stdio.h", "conio.h", "stdlib.h"], a: 0 },
    { q: "What does new operator do?", o: ["Allocates memory", "Deletes memory", "Copies data", "Compiles program"], a: 0 },
    { q: "Which function releases memory?", o: ["delete", "remove", "free", "destroy"], a: 0 },
    { q: "What does the scope resolution operator :: do?", o: ["Access global variables", "Multiply", "Divide", "None"], a: 0 },
    { q: "What is inline function?", o: ["Function defined inside a class", "Function that runs instantly", "Function called by compiler", "Virtual function"], a: 0 },
    { q: "Can constructors be overloaded?", o: ["Yes", "No"], a: 0 },
    { q: "Which keyword is used for multiple inheritance?", o: ["public", "virtual", "extends", "static"], a: 1 },
    { q: "What is the use of friend function?", o: ["Access private members", "Create objects", "Override methods", "Delete data"], a: 0 },
    { q: "Which function is called when object is destroyed?", o: ["Destructor", "Constructor", "Main", "Delete"], a: 0 },
    { q: "Which concept allows different functions to have same name?", o: ["Polymorphism", "Encapsulation", "Inheritance", "Abstraction"], a: 0 },
    { q: "What is a class?", o: ["Blueprint for objects", "Function", "Operator", "Variable"], a: 0 },
    { q: "Which keyword defines a constant?", o: ["const", "define", "static", "fix"], a: 0 },
    { q: "Which operator accesses members of a class object?", o: [".", "->", "::", ","], a: 0 }
  ],

  web: [
    { q: "HTML stands for?", o: ["Hyper Text Markup Language", "HighText Machine Language", "Hyper Transfer Main Language", "Hyper Tool Multi Language"], a: 0 },
    { q: "Which CSS property changes text color?", o: ["font", "text-style", "color", "background"], a: 2 },
    { q: "Which tag is used to create a hyperlink?", o: ["<link>", "<a>", "<href>", "<url>"], a: 1 },
    { q: "CSS stands for?", o: ["Cascading Style Sheets", "Computer Styled Sections", "Creative Style System", "Colorful Style Sheets"], a: 0 },
    { q: "Which HTML tag creates a line break?", o: ["<lb>", "<break>", "<br>", "<hr>"], a: 2 },
    { q: "Which HTML tag displays images?", o: ["<img>", "<src>", "<image>", "<pic>"], a: 0 },
    { q: "Which attribute sets image source?", o: ["src", "href", "link", "path"], a: 0 },
    { q: "Which CSS property sets background color?", o: ["color", "background-color", "bgcolor", "background"], a: 1 },
    { q: "Which HTML tag creates a table?", o: ["<table>", "<tab>", "<tr>", "<td>"], a: 0 },
    { q: "Which tag makes text bold?", o: ["<b>", "<strong>", "Both A and B", "<em>"], a: 2 },
    { q: "Which protocol is used for web pages?", o: ["HTTP", "FTP", "SMTP", "SSH"], a: 0 },
    { q: "Which HTML tag defines a form?", o: ["<form>", "<input>", "<action>", "<submit>"], a: 0 },
    { q: "Which attribute sets hyperlink target?", o: ["target", "link", "href", "dest"], a: 0 },
    { q: "Which CSS unit represents relative size?", o: ["em", "px", "pt", "cm"], a: 0 },
    { q: "Which HTML5 element defines navigation?", o: ["<nav>", "<menu>", "<navigate>", "<header>"], a: 0 },
    { q: "Which CSS property controls font size?", o: ["font-size", "text-size", "size", "font"], a: 0 },
    { q: "Which tag defines metadata?", o: ["<meta>", "<info>", "<data>", "<head>"], a: 0 },
    { q: "Which HTML tag defines a list item?", o: ["<li>", "<ul>", "<ol>", "<item>"], a: 0 },
    { q: "Which tag defines a footer section?", o: ["<footer>", "<bottom>", "<end>", "<div>"], a: 0 },
    { q: "Which CSS property changes font style?", o: ["font-style", "text-font", "font-type", "font-face"], a: 0 }
  ]
};

  let questions = [];
  let current = 0;
  let score = 0;

  startQuiz.addEventListener("click", () => {
    const category = categorySelect.value;
    if (!category) return alert("Please select a category first!");
    questions = quizData[category];
    current = 0;
    score = 0;

    categorySelectSection.classList.add("hidden");
    resultCard.classList.add("hidden");
    quizCard.classList.remove("hidden");

    showQuestion();
  });

  function showQuestion() {
    const q = questions[current];
    questionText.textContent = q.q;
    optionsContainer.innerHTML = "";
    nextBtn.classList.add("hidden");

    q.o.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.textContent = opt;
      btn.onclick = () => selectOption(btn, i);
      optionsContainer.appendChild(btn);
    });

    progressText.textContent = `Question ${current + 1} of ${questions.length}`;
    progressFill.style.width = `${(current / questions.length) * 100}%`;
  }

  function selectOption(selectedBtn, i) {
    const q = questions[current];
    const buttons = optionsContainer.querySelectorAll("button");

    buttons.forEach(btn => btn.disabled = true);
    if (i === q.a) {
      selectedBtn.style.background = "rgba(46, 204, 113, 0.7)";
      score++;
    } else {
      selectedBtn.style.background = "rgba(231, 76, 60, 0.7)";
    }

    nextBtn.classList.remove("hidden");
  }

  nextBtn.addEventListener("click", () => {
    current++;
    if (current < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  });

  function showResult() {
    quizCard.classList.add("hidden");
    resultCard.classList.remove("hidden");

    const percentage = Math.round((score / questions.length) * 100);
    scoreSummary.textContent = `You scored ${score} out of ${questions.length} (${percentage}%)`;

    if (percentage === 100) feedbackText.textContent = "🌟 Perfect! You’re a master!";
    else if (percentage >= 70) feedbackText.textContent = "👏 Great job! Keep it up!";
    else if (percentage >= 50) feedbackText.textContent = "👍 Good effort! Review a bit more!";
    else feedbackText.textContent = "💪 Don’t worry — practice makes perfect!";

    // 🎉 Trigger confetti animation
    startConfetti();
  }

  retryBtn.addEventListener("click", () => {
    current = 0;
    score = 0;
    resultCard.classList.add("hidden");
    quizCard.classList.remove("hidden");
    showQuestion();
  });

  backBtn.addEventListener("click", () => {
    resultCard.classList.add("hidden");
    categorySelectSection.classList.remove("hidden");
  });

  // 🎊 Confetti Function
  function startConfetti() {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 70,
        origin: { x: 0 },
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 70,
        origin: { x: 1 },
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }
});
