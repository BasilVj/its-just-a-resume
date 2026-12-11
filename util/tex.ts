
\documentclass[a4paper,10pt]{article}

\usepackage[utf8]{inputenc}
\usepackage[scale=0.85]{geometry}
\usepackage{hyperref}
\usepackage{enumitem}
\usepackage{titlesec}
\usepackage{parskip}
\usepackage{xcolor}
\usepackage{Archivo}
\usepackage[T1]{fontenc}
\usepackage{setspace}
\usepackage{fontawesome5}

\pagestyle{empty}

\titleformat{\section}[block]
{\normalfont\Large\bfseries}{\thesection}{1em}{}

\titlespacing*{\section}{0pt}{10pt}{5pt}

\onehalfspacing

% Adjust margins and page settings
\geometry{
    top=0.4in,
    bottom=0.3in,
    left=0.8in,
    right=0.8in
}

% Set section and subsection formatting
\titleformat{\section}[block]
{\normalfont\Large\bfseries}{\thesection}{1em}{}

\titleformat{\subsection}[runin]
{\normalfont\large\bfseries}{\thesubsection}{1em}{}

% Color settings
\definecolor{mycolor}{RGB}{34, 34, 255}

% Personal information
\newcommand{\fullname}{john doe}
\newcommand{\jobtitle}{React JS Developer}
\newcommand{\email}{johndoe@gmail.com}
\newcommand{\phone}{9167654321}
\newcommand{\linkedin}{https://linkedin.com/in/johndoe}
\newcommand{\github}{https://github.com/johndoe}
\newcommand{\portfolio}{https://johndoe.netlify.app}

\hypersetup{
    pdfborder={0 0 0},
}

\begin{document}

% Header
\begin{center}
    {\huge \textbf{\fullname}} \\
    \vspace{4pt}
    \textit{\large \jobtitle} \\
    \vspace{2pt}
    \href{mailto:\email}{\faEnvelope\ \email} \hspace{1em}
    \href{tel:\phone}{\faPhone\ \phone} \hspace{1em}
    \href{\linkedin}{\faLinkedin\ LinkedIn} \hspace{1em}
    \href{\github}{\faGithub\ GitHub} \hspace{1em}
    \href{\portfolio}{\faGlobe\ Portfolio}
\end{center}

\vspace{0cm}

% Professional Summary
\section*{Professional Summary}

Frontend Developer with 2.3 years of experience in building responsive, scalable web apps using React.js, Next.js, Vite, Angular, Node.js, and TypeScript. Proficient in Shadcn, Material-UI, and Tailwind CSS for delivering polished user interfaces. Holds a Bachelor's degree in Computer Science.

% Skills
\section*{Skills}

\begin{itemize}[left=0pt]
    \item \textbf{Programming Languages:} JavaScript, TypeScript, Python

    \item \textbf{Frontend:} React.js, Next.js, HTML, CSS, Redux.js, Tailwind CSS, Bootstrap, Material UI, GraphQL, Angular.

    \item \textbf{Backend:} Node.js, Express.js, REST API, WebSocket, Prisma, ORM.

    \item \textbf{Databases:} PostgreSQL, Firebase, Appwrite, NoSQL, SQL.

    \item \textbf{Deployment:} Netlify, Render, Vercel.

    \item \textbf{Developer Tools:} VS Code, Git, GitHub, Azure, Figma, NPM, CI/CD pipelines, Version control.

    \item \textbf{Methodologies:} Scrum, Agile, Jira.

    \item \textbf{Soft Skills:} Communication, Analytical skills, Collaboration, Problem-solving, Mentoring, Attention to detail.
\end{itemize}

% Work Experience
\section*{Work Experience}

\noindent \textbf{\large React JS Developer}
\hfill 09/2023 -- \textit{03/2025} \\

company, Mangalore, Karnataka

\begin{itemize}[left=0pt]
    \item Developed data-driven web apps with React.js, Next.js, TypeScript, Material-UI, and RESTful APIs.

    \item Enhanced and optimized applications for performance, ensuring smooth interactions and fast load times.

    \item Wrote clean, maintainable, and well-documented code adhering to modern development practices.
\end{itemize}

\noindent \textbf{\large Software Engineer}
\hfill 03/2025 -- \textit{present} \\

company, Chennai, Tamil Nadu

\begin{itemize}[left=0pt]
    \item Enhanced user experience by adding features and integrating third-party services in an Angular app.

    \item Collaborated with the team to improve app functionality and usability within a legacy codebase.

    \item Collaborated with designers and backend developers to create seamless and user-friendly experiences.
\end{itemize}

% Projects
\section*{Projects}

\noindent \textbf{HermesTrack Expense Tracker}
\hfill
\href{https://github.com/johndoe/expense-tracker}{\small GitHub}
|
\href{https://hermestrack.netlify.app}{\small Live Link}

\begin{itemize}[left=0pt]
    \item Built an expense tracker with CRUD functionality and a dashboard for managing income and expenses.

    \item Technologies Used: Next.js, TypeScript, Firebase, Clerk, Tailwind CSS, Shadcn/ui, Context API.
\end{itemize}

\noindent \textbf{FlavorVerse}
\hfill
\href{https://github.com/johndoe/FlavourVerse}{\small GitHub}
|
\href{https://flavour-verse.vercel.app}{\small Live Link}

\begin{itemize}[left=0pt]
    \item A user-friendly food recipe app that allows users to browse recipes and save favorites for easy access.

    \item Technologies Used: Next.js, Tailwind CSS, JavaScript, Clerk, Redux Toolkit, ES6+, State management.
\end{itemize}

% Certifications
\section*{Certifications}

\begin{itemize}[left=0pt]
    \item \textbf{Certification Name} -- Issuing Organization
    \hfill \textit{Year}

    \item \textbf{Certification Name} -- Issuing Organization
    \hfill \textit{Year}

    \item \textbf{Certification Name} -- Issuing Organization
    \hfill \textit{Year}
\end{itemize}

% Education
\section*{Education}

\noindent \textbf{Bachelor of Computer Applications (BCA)}
\hfill 06/2020 -- 06/2023 \\

Nilgiri College of Arts and Science.

\end{document}
