/*
 * PORTFOLIO DATA — edit ONLY this file to update the Qualification page.
 *
 * - To add a project: add an object to the right company's `projects` array (newest first).
 * - To add a new job: add an object to `companies` (newest company first).
 * - Education, Experience (company -> projects) and Key Projects are all built from this data.
 */
const PORTFOLIO = {

  // Technical Skills — plain text, grouped. Edit freely (no percentages).
  skills: [
    { category: "Languages", items: "C, C++, Bash, SQL" },
    { category: "Operating Systems", items: "Linux, Windows, macOS" },
    { category: "Systems & Networking", items: "DPDK (Linux), TCP/IP networking, kernel programming (kernel modules, system call interception), multithreading, inter-process communication" },
    { category: "Security & Monitoring", items: "eBPF, fanotify, PAM modules, Apple Endpoint Security Framework, file integrity monitoring" },
    { category: "Frameworks & Libraries", items: "Qt, Boost, OpenSSL, libsodium, SQLite, cURL, libcups" },
    { category: "Tools & IDEs", items: "VS Code, Xcode, Git, CMake, Make, GDB, Valgrind, KDB/KGDB" },
    { category: "CS Fundamentals", items: "Data Structures and Algorithms, Operating Systems, Computer Networks" },
    { category: "Currently Learning", items: "Rust" }
  ],

  education: [
    {
      title: "Shree L. R. Tiwari College Of Engineering",
      period: "2019 — 2023",
      description: "Completed a Bachelor of Engineering (BE) in Computer Engineering, gaining expertise in software development, algorithms, and data structures, while working on various projects that enhance my programming skills and practical application of engineering principles."
    },
    {
      title: "Thakur College of Science & Commerce",
      period: "2017 — 2019",
      description: "Developed a foundational understanding of computer science principles and programming languages, including basic coding skills in languages such as C and C++, along with exposure to software development practices."
    },
    {
      title: "Thakur Shyamnarayan Highschool",
      period: "2012 — 2017",
      description: "I demonstrated strong leadership and discipline by representing the student body and effectively organizing various school events."
    }
  ],

  companies: [
    {
      id: "opcito",
      name: "Opcito",
      period: "Nov 2026 — Present",
      location: "Pune",
      roles: [
        {
          title: "Software Engineer",
          period: "12 Nov 2026 — Present",
          description: "Working as a Software Engineer in Pune on a DPDK-based project on Linux, writing functions on Windows in VS Code and integrating them into the Linux DPDK codebase."
        }
      ],
      projects: [
        {
          title: "DPDK-Based Networking Project (Linux)",
          period: "Nov 2026 — Present",
          description: "Working on a DPDK-based project on Linux: developing functions on Windows with VS Code, then integrating them into the Linux DPDK code."
        }
      ]
    },
    {
      id: "escan",
      name: "eScan",
      period: "Aug 2023 — Nov 2026",
      roles: [
        {
          title: "Programmer",
          period: "August 2024 — November 2026",
          description: "Worked as a Software Developer, using C and C++ with Qt for application development on both Linux and macOS, leveraging Xcode on macOS for IDE support, and gaining experience in kernel programming to enhance system-level software performance."
        },
        {
          title: "Trainee Programmer",
          period: "August 2023 — August 2024",
          description: "Worked as a Programmer, specializing in C and C++, developing software applications and enhancing algorithms, while gaining practical experience in problem-solving and code optimization."
        }
      ],
      projects: [
        {
          title: "Two-Factor Authentication for SSH",
          period: "Jul 2026 - Aug 2026",
          description: "Extended the PAM authentication stack with a custom TOTP verification module to add a second factor to SSH login, and built a Qt-based enrollment and management widget inside the macOS security console GUI."
        },
        {
          title: "MW Guardian - Binary Integrity & Execution Gating",
          period: "Feb 2026 - Jul 2026",
          description: "Enforced execution gating on Linux using kernel permission events, validating cryptographic signatures before a binary runs and blocking untrusted ones, with multi-key signing that supports key rotation."
        },
        {
          title: "Printer Control & Content Filter",
          period: "Oct 2025 – Jan 2026",
          description: "Developed macOS printer control system enforcing application-based whitelisting/blacklisting and content scanning for sensitive data during print operations, blocking unauthorized prints based on process and content check status, with comprehensive logging using Endpoint Security framework and libcups."
        },
        {
          title: "ProcMon - Process Monitoring Tool",
          period: "July 2025 - Sept 2025",
          description: "Built lightweight macOS process monitoring solution capturing new executions (scp, rsync, vim) with command-line arguments and process hierarchies using native system calls, eliminating dependencies on Endpoint Security framework."
        },
        {
          title: "File Integrity Monitoring System",
          period: "June 2025 - Aug 2025",
          description: "Created macOS FIM system processing configuration-based watch lists, maintaining metadata (permissions, MD5, size, timestamps) in SQLite, continuously detecting real-time modifications with alerting and audit logging."
        },
        {
          title: "cBackup - Cloud Backup & Monitoring Tool",
          period: "Feb 2025 - May 2025",
          description: "Architected cross-platform backup solution for macOS/Linux monitoring file transfers (USB, scp, rsync, curl, email), automatically creating local backups and synchronizing across cloud services with 10-minute intervals to prevent data loss."
        },
        {
          title: "Content Scanner",
          period: "Sept 2024 - Dec 2024",
          description: "Developed data scanning solution detecting confidential information (PAN, emails) across 12+ file formats (PDF, images, XML, DOCX, archives) using regex patterns, available as shared library and CLI tool."
        },
        {
          title: "System Call Interception Module",
          period: "Mar 2024 - Aug 2024",
          description: "Developed Linux kernel module implementing system call interception with custom hooks for monitoring file operations by extension (creation, renaming, moving), enhancing security against ransomware attacks."
        },
        {
          title: "Vulnerability Checker Application",
          period: "Oct 2023 - Jan 2024",
          description: "Built vulnerability assessment application integrating Qt frontend with C++ backend, utilizing cURL for automated ZIP downloads, XML parsing, and SQLite for efficient vulnerability data storage and scanning workflows."
        }
      ]
    }
  ]
};
