import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./db.js";
import Quiz from "./Models/quiz.js";
import Timetable from "./Models/timetable.js";

dotenv.config();

const seedData = async () => {
  await connectDB();

  // Clear old data
  await Quiz.deleteMany({});
  await Timetable.deleteMany({});
  console.log("🗑️ Old data cleared!");

  // --------------------------
  // QUIZZES DATA
  // --------------------------

  const quizData = [
    {
      category: "cn",
      questions: [
        { question: "What is the full form of IP?", options: ["Internet Protocol", "Internal Process", "Interface Program", "Integrated Protocol"], answer: "Internet Protocol" },
        { question: "Which layer is responsible for routing?", options: ["Transport", "Network", "Data Link", "Session"], answer: "Network" },
        { question: "What does DNS stand for?", options: ["Domain Name System", "Data Network Server", "Dynamic Name Service", "Domain Naming Service"], answer: "Domain Name System" },
        { question: "Which device connects different networks?", options: ["Router", "Switch", "Bridge", "Hub"], answer: "Router" },
        { question: "Which protocol is used to send emails?", options: ["SMTP", "HTTP", "FTP", "SNMP"], answer: "SMTP" },
        { question: "What is the default port for HTTP?", options: ["80", "25", "110", "443"], answer: "80" },
        { question: "Which layer adds logical addressing?", options: ["Network", "Physical", "Data Link", "Transport"], answer: "Network" },
        { question: "Which topology connects each node to a central hub?", options: ["Star", "Bus", "Ring", "Mesh"], answer: "Star" },
        { question: "What is the data unit at the network layer?", options: ["Packet", "Frame", "Segment", "Bit"], answer: "Packet" },
        { question: "Which layer is closest to the end user?", options: ["Application", "Transport", "Network", "Data Link"], answer: "Application" },
        { question: "ARP stands for?", options: ["Address Resolution Protocol", "Advanced Routing Process", "Access Routing Protocol", "Address Routing Process"], answer: "Address Resolution Protocol" },
        { question: "Which device breaks collision domains?", options: ["Switch", "Hub", "Repeater", "Bridge"], answer: "Switch" },
        { question: "Which protocol is connectionless?", options: ["UDP", "TCP", "FTP", "SMTP"], answer: "UDP" },
        { question: "What is bandwidth?", options: ["Transmission capacity", "Frequency", "Delay", "Packet size"], answer: "Transmission capacity" },
        { question: "Which cable is used for long distance?", options: ["Fiber optic", "Coaxial", "Twisted pair", "USB"], answer: "Fiber optic" },
        { question: "Which layer ensures reliable transmission?", options: ["Transport", "Session", "Network", "Data Link"], answer: "Transport" },
        { question: "Which layer handles encryption?", options: ["Presentation", "Network", "Application", "Transport"], answer: "Presentation" },
        { question: "Which protocol is used for file transfer?", options: ["FTP", "SMTP", "SNMP", "IMAP"], answer: "FTP" },
        { question: "Ping uses which protocol?", options: ["ICMP", "TCP", "UDP", "HTTP"], answer: "ICMP" },
        { question: "Which layer provides framing?", options: ["Data Link", "Network", "Transport", "Session"], answer: "Data Link" },
      ],
    },
    {
      category: "oops",
      questions: [
        { question: "What does OOP stand for?", options: ["Object-Oriented Programming", "Open Object Process", "Overlapping Oriented Programming", "Object Operation Process"], answer: "Object-Oriented Programming" },
        { question: "Which feature allows reusing code?", options: ["Inheritance", "Encapsulation", "Polymorphism", "Abstraction"], answer: "Inheritance" },
        { question: "Which concept hides internal details?", options: ["Encapsulation", "Inheritance", "Polymorphism", "Abstraction"], answer: "Encapsulation" },
        { question: "A class is a _____", options: ["Blueprint", "Object", "Function", "Structure"], answer: "Blueprint" },
        { question: "Which keyword is used to create objects?", options: ["new", "create", "make", "init"], answer: "new" },
        { question: "Polymorphism means?", options: ["Many forms", "Single form", "No form", "Same form"], answer: "Many forms" },
        { question: "Which function destroys an object?", options: ["Destructor", "Constructor", "Deleter", "Remover"], answer: "Destructor" },
        { question: "Private members are accessible to?", options: ["Same class only", "All classes", "Derived classes", "Global functions"], answer: "Same class only" },
        { question: "What is function overloading?", options: ["Same name, different parameters", "Different names", "Same return type", "Different classes"], answer: "Same name, different parameters" },
        { question: "Which feature is not of OOP?", options: ["Recursion", "Inheritance", "Encapsulation", "Polymorphism"], answer: "Recursion" },
        { question: "Which access specifier makes members visible to derived classes?", options: ["Protected", "Private", "Public", "None"], answer: "Protected" },
        { question: "Which constructor has no parameters?", options: ["Default", "Parameterized", "Copy", "Virtual"], answer: "Default" },
        { question: "Virtual functions support?", options: ["Runtime polymorphism", "Compile time polymorphism", "Encapsulation", "Inheritance only"], answer: "Runtime polymorphism" },
        { question: "Which operator is overloaded by default?", options: ["=", "+", "-", "*"], answer: "=" },
        { question: "Composition is also known as?", options: ["Has-A relationship", "Is-A relationship", "Part-Of", "Owns"], answer: "Has-A relationship" },
        { question: "Which keyword prevents inheritance?", options: ["final", "const", "static", "abstract"], answer: "final" },
        { question: "Abstraction focuses on?", options: ["Essential features", "Implementation", "Code reuse", "Object creation"], answer: "Essential features" },
        { question: "Which function has same name as class?", options: ["Constructor", "Destructor", "Virtual", "Static"], answer: "Constructor" },
        { question: "Encapsulation is achieved by?", options: ["Access modifiers", "Pointers", "Inheritance", "Operators"], answer: "Access modifiers" },
        { question: "Which concept provides multiple forms of a function?", options: ["Polymorphism", "Abstraction", "Inheritance", "Encapsulation"], answer: "Polymorphism" },
      ],
    },
    {
      category: "c",
      questions: [
        { question: "Who developed C language?", options: ["Dennis Ritchie", "James Gosling", "Bjarne Stroustrup", "Guido van Rossum"], answer: "Dennis Ritchie" },
        { question: "Which header file is used for input/output in C?", options: ["stdio.h", "iostream", "conio.h", "stdlib.h"], answer: "stdio.h" },
        { question: "C is a ______ language.", options: ["Procedural", "Object Oriented", "Functional", "Scripting"], answer: "Procedural" },
        { question: "What is the default return type of main()?", options: ["int", "void", "float", "char"], answer: "int" },
        { question: "Which operator is used to get the address of a variable?", options: ["&", "*", "%", "#"], answer: "&" },
        { question: "Which keyword is used to define a constant?", options: ["const", "define", "constant", "fixed"], answer: "const" },
        { question: "What is used to terminate a statement in C?", options: [";", ":", ".", ","], answer: ";" },
        { question: "Which function is used to print output?", options: ["printf()", "cout", "print()", "display()"], answer: "printf()" },
        { question: "Which symbol is used for comments in C?", options: ["// or /* */", "#", "--", ";;"], answer: "// or /* */" },
        { question: "Which loop checks condition at the end?", options: ["do-while", "for", "while", "foreach"], answer: "do-while" },
        { question: "Which function is used to read a string?", options: ["gets()", "scanf()", "cin", "input()"], answer: "gets()" },
        { question: "Array index starts from?", options: ["0", "1", "-1", "Depends"], answer: "0" },
        { question: "Which operator is used for pointer dereferencing?", options: ["*", "&", "->", "%"], answer: "*" },
        { question: "What is the size of int on 32-bit system?", options: ["4 bytes", "2 bytes", "8 bytes", "1 byte"], answer: "4 bytes" },
        { question: "Which keyword is used for decision making?", options: ["if", "switch", "case", "loop"], answer: "if" },
        { question: "What is a function that calls itself?", options: ["Recursive", "Inline", "Friend", "Virtual"], answer: "Recursive" },
        { question: "How do you dynamically allocate memory?", options: ["malloc()", "alloc()", "memalloc()", "new"], answer: "malloc()" },
        { question: "Which header is used for memory allocation?", options: ["stdlib.h", "stdio.h", "malloc.h", "string.h"], answer: "stdlib.h" },
        { question: "What is a pointer?", options: ["Variable storing address", "Array name", "Constant", "Loop variable"], answer: "Variable storing address" },
        { question: "Which function terminates program immediately?", options: ["exit()", "break", "return", "stop()"], answer: "exit()" },
      ],
    },
    {
      category: "cpp",
      questions: [
        { question: "Who developed C++?", options: ["Bjarne Stroustrup", "Dennis Ritchie", "James Gosling", "Guido van Rossum"], answer: "Bjarne Stroustrup" },
        { question: "C++ is a ______ language.", options: ["Object Oriented", "Procedural", "Functional", "Markup"], answer: "Object Oriented" },
        { question: "Which keyword defines a class?", options: ["class", "struct", "define", "object"], answer: "class" },
        { question: "Which operator is overloaded by default?", options: ["=", "+", "[]", "++"], answer: "=" },
        { question: "What is used to create an object?", options: ["new", "malloc", "create", "alloc"], answer: "new" },
        { question: "Which header is used for input/output?", options: ["iostream", "stdio.h", "bits/stdc++.h", "stream.h"], answer: "iostream" },
        { question: "Which symbol is used for scope resolution?", options: ["::", ".", "->", ":"], answer: "::" },
        { question: "Which function is called when object is created?", options: ["Constructor", "Destructor", "Inline", "Virtual"], answer: "Constructor" },
        { question: "Which feature allows runtime binding?", options: ["Polymorphism", "Encapsulation", "Abstraction", "Inheritance"], answer: "Polymorphism" },
        { question: "Which function is called when object is destroyed?", options: ["Destructor", "Constructor", "Cleaner", "Virtual"], answer: "Destructor" },
        { question: "What does STL stand for?", options: ["Standard Template Library", "System Template Library", "Structured Template Library", "Software Template Library"], answer: "Standard Template Library" },
        { question: "Which keyword prevents overriding?", options: ["final", "const", "private", "sealed"], answer: "final" },
        { question: "Which type of function has same name as class?", options: ["Constructor", "Destructor", "Virtual", "Static"], answer: "Constructor" },
        { question: "Which operator is used for pointer member access?", options: ["->", ".", "::", ":"], answer: "->" },
        { question: "Templates provide?", options: ["Generic programming", "Encapsulation", "Abstraction", "Inheritance"], answer: "Generic programming" },
        { question: "Inline functions are expanded?", options: ["At compile time", "At run time", "By OS", "Never"], answer: "At compile time" },
        { question: "Which inheritance type allows multiple base classes?", options: ["Multiple inheritance", "Single", "Hierarchical", "Multilevel"], answer: "Multiple inheritance" },
        { question: "What is function overriding?", options: ["Same function name in derived class", "Same class function duplication", "Multiple inheritance", "Template usage"], answer: "Same function name in derived class" },
        { question: "What is operator overloading?", options: ["Defining operators for user types", "Changing operator syntax", "Extending libraries", "Memory manipulation"], answer: "Defining operators for user types" },
        { question: "Which keyword defines base class?", options: ["public", "base", "extends", "inherit"], answer: "public" },
      ],
    },
    {
      category: "web",
      questions: [
        { question: "What does HTML stand for?", options: ["HyperText Markup Language", "HighText Machine Language", "HyperTool Markup Language", "HyperTransfer Markup Language"], answer: "HyperText Markup Language" },
        { question: "Which tag is used for JavaScript?", options: ["<script>", "<js>", "<javascript>", "<code>"], answer: "<script>" },
        { question: "Which property sets background color in CSS?", options: ["background-color", "bgcolor", "color", "background"], answer: "background-color" },
        { question: "Which protocol is used for web communication?", options: ["HTTP", "SMTP", "FTP", "SNMP"], answer: "HTTP" },
        { question: "Which HTML tag creates a hyperlink?", options: ["<a>", "<link>", "<href>", "<hyper>"], answer: "<a>" },
        { question: "Which CSS property changes text color?", options: ["color", "text-color", "font-color", "bgcolor"], answer: "color" },
        { question: "Which attribute in form tag defines URL?", options: ["action", "method", "target", "href"], answer: "action" },
        { question: "JavaScript is a _____ language.", options: ["Scripting", "Programming", "Markup", "Compiled"], answer: "Scripting" },
        { question: "Which tag is used to display images?", options: ["<img>", "<picture>", "<image>", "<src>"], answer: "<img>" },
        { question: "Which method selects HTML element by ID?", options: ["getElementById()", "querySelector()", "getElementsByName()", "findById()"], answer: "getElementById()" },
        { question: "What is DOM?", options: ["Document Object Model", "Data Object Management", "Display Object Model", "Document Order Model"], answer: "Document Object Model" },
        { question: "Which CSS unit is relative to root font size?", options: ["rem", "em", "px", "%"], answer: "rem" },
        { question: "Which HTTP method is used to send data?", options: ["POST", "GET", "FETCH", "SEND"], answer: "POST" },
        { question: "Which meta tag defines viewport?", options: ["<meta name='viewport'>", "<meta name='device'>", "<meta name='width'>", "<meta name='screen'>"], answer: "<meta name='viewport'>" },
        { question: "Which event triggers on button click?", options: ["onclick", "onpress", "onhover", "onload"], answer: "onclick" },
        { question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Color Style Syntax", "Computer Style System", "Creative Style Sheet"], answer: "Cascading Style Sheets" },
        { question: "Which tag defines a table?", options: ["<table>", "<tr>", "<tab>", "<tbody>"], answer: "<table>" },
        { question: "Which HTML element is used for a numbered list?", options: ["<ol>", "<ul>", "<li>", "<dl>"], answer: "<ol>" },
        { question: "Which method is used to write text in JS?", options: ["document.write()", "console.log()", "alert()", "print()"], answer: "document.write()" },
        { question: "Which CSS property makes text bold?", options: ["font-weight", "font-style", "font-thickness", "text-weight"], answer: "font-weight" },
      ],
    },
  ];
  const formattedQuizData = quizData.flatMap(cat =>
    cat.questions.map(q => ({
      category: cat.category,
      question: q.question,
      options: q.options,
      answer: q.answer,
    }))
  );
  await Quiz.insertMany(formattedQuizData);
  console.log("✅ All Quiz data inserted successfully!");

  // --------------------------
  // TIMETABLE DATA
  // --------------------------

  const timetableData = [
    { day: "Monday", time: "9:00 AM - 10:00 AM", subject: "C Programming", teacher: "Mr. Sharma" },
    { day: "Monday", time: "10:00 AM - 11:00 AM", subject: "OOPs Concepts", teacher: "Ms. Gupta" },
    { day: "Tuesday", time: "9:00 AM - 10:00 AM", subject: "Web Development", teacher: "Mr. Khan" },
    { day: "Tuesday", time: "11:00 AM - 12:00 PM", subject: "DBMS", teacher: "Mr. Mehta" },
    { day: "Wednesday", time: "9:00 AM - 10:00 AM", subject: "Computer Networks", teacher: "Ms. Ritu" },
    { day: "Wednesday", time: "11:00 AM - 12:00 PM", subject: "Data Structures", teacher: "Dr. Nair" },
    { day: "Thursday", time: "9:00 AM - 10:00 AM", subject: "Operating Systems", teacher: "Dr. Patel" },
    { day: "Thursday", time: "10:00 AM - 11:00 AM", subject: "C++ Advanced", teacher: "Mr. Verma" },
    { day: "Friday", time: "9:00 AM - 10:00 AM", subject: "Project Lab", teacher: "Ms. Kapoor" },
    { day: "Friday", time: "10:00 AM - 11:00 AM", subject: "Software Engineering", teacher: "Mr. Iqbal" },
  ];

  await Timetable.insertMany(timetableData);
  console.log("✅ Timetable data inserted successfully!");

  process.exit();
};

seedData();
  
