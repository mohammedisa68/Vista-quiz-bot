
const questions = [
  {
    question: "1. Which data structure follows the FIFO principle?",
    options: ["A. Stack", "B. Queue", "C. Tree", "D. Graph"],
    correctAnswer: "B"
  },
  {
    question: "2. Which data structure follows the LIFO principle?",
    options: ["A. Queue", "B. Stack", "C. Tree", "D. Graph"],
    correctAnswer: "B"
  },
  {
    question: "3. What does OOP stand for?",
    options: ["A. Object-Oriented Programming", "B. Open Object Programming", "C. Operating Object Program", "D. Online Object Processing"],
    correctAnswer: "A"
  },
  {
    question: "4. Which OOP concept hides implementation details?",
    options: ["A. Inheritance", "B. Encapsulation", "C. Polymorphism", "D. Recursion"],
    correctAnswer: "B"
  },
  {
    question: "5. Which OOP concept allows one interface to have many forms?",
    options: ["A. Encapsulation", "B. Abstraction", "C. Polymorphism", "D. Composition"],
    correctAnswer: "C"
  },
  {
    question: "6. Which OOP concept allows a class to acquire properties of another class?",
    options: ["A. Inheritance", "B. Encapsulation", "C. Recursion", "D. Compilation"],
    correctAnswer: "A"
  },
  {
    question: "7. What is a constructor?",
    options: ["A. A method used to initialize objects", "B. A database", "C. A network protocol", "D. A loop"],
    correctAnswer: "A"
  },
  {
    question: "8. Which search algorithm requires sorted data?",
    options: ["A. Linear Search", "B. Binary Search", "C. DFS", "D. BFS"],
    correctAnswer: "B"
  },
  {
    question: "9. What is the time complexity of binary search?",
    options: ["A. O(n)", "B. O(n²)", "C. O(log n)", "D. O(n log n)"],
    correctAnswer: "C"
  },
  {
    question: "10. Which sorting algorithm repeatedly swaps adjacent elements?",
    options: ["A. Merge Sort", "B. Bubble Sort", "C. Quick Sort", "D. Heap Sort"],
    correctAnswer: "B"
  },
  {
    question: "11. Which traversal algorithm commonly uses a queue?",
    options: ["A. DFS", "B. BFS", "C. Inorder", "D. Postorder"],
    correctAnswer: "B"
  },
  {
    question: "12. Which data structure is commonly used by recursion?",
    options: ["A. Queue", "B. Stack", "C. Heap", "D. Graph"],
    correctAnswer: "B"
  },
  {
    question: "13. What is recursion?",
    options: ["A. A function calling itself", "B. A database query", "C. A network protocol", "D. A sorting device"],
    correctAnswer: "A"
  },
  {
    question: "14. Which algorithm finds shortest paths with non-negative edge weights?",
    options: ["A. Dijkstra's Algorithm", "B. Bubble Sort", "C. Binary Search", "D. BFS only"],
    correctAnswer: "A"
  },
  {
    question: "15. What does DBMS stand for?",
    options: ["A. Database Management System", "B. Data Backup Management System", "C. Digital Base Machine System", "D. Database Memory Service"],
    correctAnswer: "A"
  },
  {
    question: "16. Which language is primarily used to query relational databases?",
    options: ["A. HTML", "B. SQL", "C. CSS", "D. XML"],
    correctAnswer: "B"
  },
  {
    question: "17. What is a primary key?",
    options: ["A. A field that uniquely identifies a record", "B. A duplicate field", "C. A password", "D. A backup"],
    correctAnswer: "A"
  },
  {
    question: "18. Which SQL command retrieves data?",
    options: ["A. INSERT", "B. UPDATE", "C. SELECT", "D. DELETE"],
    correctAnswer: "C"
  },
  {
    question: "19. Which SQL command adds a new record?",
    options: ["A. SELECT", "B. INSERT", "C. DROP", "D. ALTER"],
    correctAnswer: "B"
  },
  {
    question: "20. Which SQL command modifies existing records?",
    options: ["A. UPDATE", "B. CREATE", "C. SELECT", "D. DROP"],
    correctAnswer: "A"
  },

  {
    question: "21. Which SQL command removes records from a table?",
    options: ["A. DELETE", "B. INSERT", "C. SELECT", "D. CREATE"],
    correctAnswer: "A"
  },
  {
    question: "22. What is normalization mainly used for in databases?",
    options: ["A. Reducing data redundancy", "B. Increasing duplicate data", "C. Encrypting data", "D. Formatting disks"],
    correctAnswer: "A"
  },
  {
    question: "23. What is a foreign key?",
    options: ["A. A key that references a key in another table", "B. A password", "C. An encryption key", "D. A backup file"],
    correctAnswer: "A"
  },
  {
    question: "24. What is a process in an operating system?",
    options: ["A. A program in execution", "B. A saved file", "C. A network cable", "D. A database table"],
    correctAnswer: "A"
  },
  {
    question: "25. What is virtual memory?",
    options: ["A. Disk space used as an extension of RAM", "B. CPU cache only", "C. A network protocol", "D. A compiler"],
    correctAnswer: "A"
  },
  {
    question: "26. Which CPU scheduling algorithm serves processes in arrival order?",
    options: ["A. FCFS", "B. SJF", "C. Round Robin", "D. Priority"],
    correctAnswer: "A"
  },
  {
    question: "27. What is deadlock?",
    options: ["A. Processes wait indefinitely for resources", "B. A computer startup process", "C. A file backup", "D. A network connection"],
    correctAnswer: "A"
  },
  {
    question: "28. Which Linux command lists files and directories?",
    options: ["A. ls", "B. cd", "C. pwd", "D. mkdir"],
    correctAnswer: "A"
  },
  {
    question: "29. Which Linux command changes the current directory?",
    options: ["A. ls", "B. cd", "C. rm", "D. touch"],
    correctAnswer: "B"
  },
  {
    question: "30. Which Linux command displays the current directory path?",
    options: ["A. pwd", "B. ls", "C. cd", "D. mv"],
    correctAnswer: "A"
  },

  {
    question: "31. What does IP stand for?",
    options: ["A. Internet Protocol", "B. Internal Program", "C. Internet Process", "D. Information Port"],
    correctAnswer: "A"
  },
  {
    question: "32. Which transport protocol is connection-oriented and reliable?",
    options: ["A. UDP", "B. TCP", "C. IP", "D. ARP"],
    correctAnswer: "B"
  },
  {
    question: "33. Which transport protocol is connectionless?",
    options: ["A. TCP", "B. UDP", "C. HTTPS", "D. FTP"],
    correctAnswer: "B"
  },
  {
    question: "34. What is the main function of DNS?",
    options: ["A. Translate domain names to IP addresses", "B. Encrypt files", "C. Store web pages", "D. Run programs"],
    correctAnswer: "A"
  },
  {
    question: "35. What is the default port number for HTTPS?",
    options: ["A. 21", "B. 25", "C. 80", "D. 443"],
    correctAnswer: "D"
  },
  {
    question: "36. What is the default port number for HTTP?",
    options: ["A. 20", "B. 53", "C. 80", "D. 443"],
    correctAnswer: "C"
  },
  {
    question: "37. Which device forwards packets between different networks?",
    options: ["A. Switch", "B. Router", "C. Hub", "D. Monitor"],
    correctAnswer: "B"
  },
  {
    question: "38. What does LAN stand for?",
    options: ["A. Local Area Network", "B. Large Access Network", "C. Logical Application Network", "D. Long Area Node"],
    correctAnswer: "A"
  },
  {
    question: "39. Which OSI layer is responsible for routing?",
    options: ["A. Physical Layer", "B. Data Link Layer", "C. Network Layer", "D. Application Layer"],
    correctAnswer: "C"
  },
  {
    question: "40. What does SDLC stand for?",
    options: ["A. Software Development Life Cycle", "B. System Data Link Control", "C. Software Design Language Code", "D. Secure Data Life Cycle"],
    correctAnswer: "A"
  },

  {
    question: "41. Which is an example of an SDLC model?",
    options: ["A. Waterfall", "B. Ethernet", "C. TCP", "D. SQL"],
    correctAnswer: "A"
  },
  {
    question: "42. What is debugging?",
    options: ["A. Finding and fixing software errors", "B. Creating a database", "C. Encrypting a file", "D. Designing a network"],
    correctAnswer: "A"
  },
  {
    question: "43. What is Agile software development?",
    options: ["A. An iterative and incremental development approach", "B. An operating system", "C. A database", "D. A network protocol"],
    correctAnswer: "A"
  },
  {
    question: "44. What is Git mainly used for?",
    options: ["A. Version control", "B. Database management", "C. Image editing", "D. CPU scheduling"],
    correctAnswer: "A"
  },
  {
    question: "45. What is unit testing?",
    options: ["A. Testing individual software components", "B. Testing an entire company", "C. Testing internet speed", "D. Testing hardware only"],
    correctAnswer: "A"
  },
  {
    question: "46. What is integration testing?",
    options: ["A. Testing interactions between components", "B. Testing one variable only", "C. Testing keyboards", "D. Testing passwords"],
    correctAnswer: "A"
  },
  {
    question: "47. Which language is used to structure web pages?",
    options: ["A. CSS", "B. HTML", "C. SQL", "D. Python"],
    correctAnswer: "B"
  },
  {
    question: "48. Which language is mainly used to style web pages?",
    options: ["A. HTML", "B. CSS", "C. SQL", "D. Java"],
    correctAnswer: "B"
  },
  {
    question: "49. Which language commonly adds interactivity to web pages?",
    options: ["A. JavaScript", "B. HTML", "C. SQL", "D. XML"],
    correctAnswer: "A"
  },
  {
    question: "50. What does URL stand for?",
    options: ["A. Uniform Resource Locator", "B. Universal Router Link", "C. User Resource Language", "D. Uniform Response Link"],
    correctAnswer: "A"
  },

  {
    question: "51. What does HTTP stand for?",
    options: ["A. HyperText Transfer Protocol", "B. High Text Transmission Program", "C. Host Transfer Text Protocol", "D. Hyper Transfer Terminal Process"],
    correctAnswer: "A"
  },
  {
    question: "52. Which HTTP method is primarily used to retrieve data?",
    options: ["A. GET", "B. POST", "C. DELETE", "D. PATCH"],
    correctAnswer: "A"
  },
  {
    question: "53. Which HTTP method is commonly used to create a new resource?",
    options: ["A. GET", "B. POST", "C. HEAD", "D. OPTIONS"],
    correctAnswer: "B"
  },
  {
    question: "54. What does API stand for?",
    options: ["A. Application Programming Interface", "B. Application Process Internet", "C. Advanced Program Input", "D. Automated Program Interface"],
    correctAnswer: "A"
  },
  {
    question: "55. What does JSON stand for?",
    options: ["A. JavaScript Object Notation", "B. Java Source Object Network", "C. Java Online Service Network", "D. Joined System Object Network"],
    correctAnswer: "A"
  },
  {
    question: "56. Which is a JavaScript runtime environment?",
    options: ["A. Node.js", "B. MySQL", "C. Apache", "D. Linux"],
    correctAnswer: "A"
  },
  {
    question: "57. What is the primary function of the CPU?",
    options: ["A. Execute instructions", "B. Permanently store files", "C. Display images", "D. Provide internet"],
    correctAnswer: "A"
  },
  {
    question: "58. Which type of memory is volatile?",
    options: ["A. ROM", "B. RAM", "C. SSD", "D. HDD"],
    correctAnswer: "B"
  },
  {
    question: "59. Which type of memory is non-volatile?",
    options: ["A. RAM", "B. Cache", "C. ROM", "D. Register"],
    correctAnswer: "C"
  },
  {
    question: "60. What does ALU stand for?",
    options: ["A. Arithmetic Logic Unit", "B. Application Logic Utility", "C. Advanced Language Unit", "D. Arithmetic Link Unit"],
    correctAnswer: "A"
  },

  {
    question: "61. What is cache memory?",
    options: ["A. High-speed memory close to the CPU", "B. A network device", "C. A database", "D. An external keyboard"],
    correctAnswer: "A"
  },
  {
    question: "62. Which number system uses only 0 and 1?",
    options: ["A. Decimal", "B. Binary", "C. Hexadecimal", "D. Octal"],
    correctAnswer: "B"
  },
  {
    question: "63. How many bits are in one byte?",
    options: ["A. 4", "B. 8", "C. 16", "D. 32"],
    correctAnswer: "B"
  },
  {
    question: "64. Which of the following is an input device?",
    options: ["A. Monitor", "B. Printer", "C. Keyboard", "D. Speaker"],
    correctAnswer: "C"
  },
  {
    question: "65. Which of the following is an output device?",
    options: ["A. Keyboard", "B. Mouse", "C. Monitor", "D. Scanner"],
    correctAnswer: "C"
  },
  {
    question: "66. What is cybersecurity?",
    options: ["A. Protecting systems, networks, and data", "B. Creating websites", "C. Designing CPUs", "D. Installing printers"],
    correctAnswer: "A"
  },
  {
    question: "67. What is encryption?",
    options: ["A. Converting data into protected form", "B. Deleting data", "C. Increasing RAM", "D. Compressing the CPU"],
    correctAnswer: "A"
  },
  {
    question: "68. What is phishing?",
    options: ["A. A fraudulent attempt to obtain sensitive information", "B. A sorting algorithm", "C. A database model", "D. A backup technique"],
    correctAnswer: "A"
  },
  {
    question: "69. What is malware?",
    options: ["A. Malicious software", "B. Network hardware", "C. Database software", "D. An operating system"],
    correctAnswer: "A"
  },
  {
    question: "70. What is authentication?",
    options: ["A. Verifying a user's identity", "B. Giving permissions", "C. Deleting files", "D. Creating backups"],
    correctAnswer: "A"
  },

  {
    question: "71. What is authorization?",
    options: ["A. Determining what an authenticated user can access", "B. Checking a user's identity", "C. Deleting files", "D. Creating a database"],
    correctAnswer: "A"
  },
  {
    question: "72. What does MFA stand for?",
    options: ["A. Multi-Factor Authentication", "B. Main File Access", "C. Multiple File Authorization", "D. Machine Factor Application"],
    correctAnswer: "A"
  },
  {
    question: "73. What is the primary purpose of a firewall?",
    options: ["A. Filter and control network traffic", "B. Store database records", "C. Write programs", "D. Increase CPU speed"],
    correctAnswer: "A"
  },
  {
    question: "74. What does AI stand for?",
    options: ["A. Artificial Intelligence", "B. Automated Internet", "C. Advanced Information", "D. Artificial Internet"],
    correctAnswer: "A"
  },
  {
    question: "75. What is Machine Learning?",
    options: ["A. Systems learning patterns from data", "B. Manual programming only", "C. A database system", "D. A network protocol"],
    correctAnswer: "A"
  },
  {
    question: "76. Which is a supervised learning algorithm?",
    options: ["A. Linear Regression", "B. K-Means", "C. PCA", "D. Apriori"],
    correctAnswer: "A"
  },
  {
    question: "77. Which algorithm can be used for classification?",
    options: ["A. KNN", "B. Bubble Sort", "C. Dijkstra", "D. Merge Sort"],
    correctAnswer: "A"
  },
  {
    question: "78. What is a dataset?",
    options: ["A. A collection of related data", "B. A CPU", "C. A network cable", "D. An operating system"],
    correctAnswer: "A"
  },
  {
    question: "79. What is overfitting in machine learning?",
    options: ["A. Good training performance but poor unseen-data performance", "B. No training data", "C. Low RAM", "D. Duplicate primary keys"],
    correctAnswer: "A"
  },
  {
    question: "80. What does CNN stand for?",
    options: ["A. Convolutional Neural Network", "B. Computer Network Node", "C. Central Neural Number", "D. Computational Network Name"],
    correctAnswer: "A"
  },

  {
    question: "81. What does NLP stand for?",
    options: ["A. Natural Language Processing", "B. Network Link Protocol", "C. New Logic Program", "D. Node Language Processing"],
    correctAnswer: "A"
  },
  {
    question: "82. What is the main purpose of an operating system?",
    options: ["A. Manage computer hardware and software resources", "B. Create websites only", "C. Replace the CPU", "D. Encrypt all files"],
    correctAnswer: "A"
  },
  {
    question: "83. What is a thread?",
    options: ["A. The smallest unit of execution within a process", "B. A database table", "C. A network cable", "D. A storage device"],
    correctAnswer: "A"
  },
  {
    question: "84. Which scheduling algorithm gives each process a fixed time slice?",
    options: ["A. FCFS", "B. Round Robin", "C. SJF", "D. Priority"],
    correctAnswer: "B"
  },
  {
    question: "85. What is the purpose of a database index?",
    options: ["A. Improve data retrieval speed", "B. Delete data", "C. Encrypt all records", "D. Replace primary keys"],
    correctAnswer: "A"
  },
  {
    question: "86. What does SQL JOIN do?",
    options: ["A. Combines related data from multiple tables", "B. Deletes a table", "C. Creates a password", "D. Restarts the database"],
    correctAnswer: "A"
  },
  {
    question: "87. Which JOIN returns matching rows from both tables?",
    options: ["A. INNER JOIN", "B. LEFT JOIN", "C. RIGHT JOIN", "D. CROSS JOIN"],
    correctAnswer: "A"
  },
  {
    question: "88. What is Big O notation used for?",
    options: ["A. Describing algorithm efficiency", "B. Creating databases", "C. Encrypting networks", "D. Designing websites"],
    correctAnswer: "A"
  },
  {
    question: "89. What is a hash table mainly used for?",
    options: ["A. Fast key-value data access", "B. Drawing graphs", "C. Routing networks", "D. Compiling programs"],
    correctAnswer: "A"
  },
  {
    question: "90. What does VPN stand for?",
    options: ["A. Virtual Private Network", "B. Visual Program Node", "C. Variable Private Number", "D. Virtual Processing Network"],
    correctAnswer: "A"
  },

  {
    question: "91. What is TLS mainly used for?",
    options: ["A. Encrypting communication", "B. Increasing CPU speed", "C. Creating databases", "D. Managing memory"],
    correctAnswer: "A"
  },
  {
    question: "92. What is a software bug?",
    options: ["A. An error or defect in software", "B. A database", "C. A network protocol", "D. A CPU component"],
    correctAnswer: "A"
  },
  {
    question: "93. What is CI/CD commonly used for?",
    options: ["A. Automating software integration and delivery", "B. Managing CPU memory", "C. Encrypting databases", "D. Routing packets"],
    correctAnswer: "A"
  },
  {
    question: "94. What is an API endpoint?",
    options: ["A. A specific URL where an API can be accessed", "B. End of a network cable", "C. A CPU register", "D. A database key"],
    correctAnswer: "A"
  },
  {
    question: "95. What is cloud computing?",
    options: ["A. Delivering computing services over the internet", "B. Repairing clouds", "C. A keyboard type", "D. Local storage only"],
    correctAnswer: "A"
  },
  {
    question: "96. What is Docker used for?",
    options: ["A. Containerizing applications", "B. Managing keyboards", "C. Routing packets", "D. Writing SQL only"],
    correctAnswer: "A"
  },
  {
    question: "97. What does CRUD stand for?",
    options: ["A. Create, Read, Update, Delete", "B. Copy, Run, Upload, Download", "C. Create, Remove, Use, Design", "D. Connect, Read, Upload, Deploy"],
    correctAnswer: "A"
  },
  {
    question: "98. What does ACID describe in databases?",
    options: ["A. Properties of reliable transactions", "B. A network protocol", "C. A programming language", "D. A file system"],
    correctAnswer: "A"
  },
  {
    question: "99. What is software maintenance?",
    options: ["A. Modifying and supporting software after deployment", "B. Only deleting software", "C. Only installing hardware", "D. Writing requirements once"],
    correctAnswer: "A"
  },
  {
    question: "100. What does IDE stand for?",
    options: ["A. Integrated Development Environment", "B. Internet Development Engine", "C. Internal Data Environment", "D. Integrated Database Editor"],
    correctAnswer: "A"
  }
];

module.exports = questions;
