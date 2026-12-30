const articles = [
    {
        title: "Introduction",
        description: "A brief introduction to this series of articles to tell my journey towards AI software development",
        date: "2026-09-09",
        updatedate: "2026-09-08",
        url: "articles/article-0.html"

    },
    {
        title: "Starting a project ",
        description: "Exploring boiler plate and setup differences between JavaScript and Python projects.",
        date: "2026-09-01",
        updatedate: "2026-09-08",
        url: "articles/article-1.html",
        img: "JS_Python_handshake.png",
        imgAlt: "JavaScript and Python Handshake"
    },
    {
        title: "Python Virtual Environments",
        description: "Why do you need a virtual environment for python?",
        date: "2026-09-01",
        updatedate: "2026-09-08",
        url: "articles/article-2.html",
        img: "Python.png",
        imgAlt: "Python Logo happy face"
    },
    {
        title: "Syntax ",
        description: "Comparing syntax differences between Python and JavaScript.",
        date: "2026-09-08",
        updatedate: null,
        url: "articles/article-3.html",
        img: "JS_Python_handshake.png",
        imgAlt: "JavaScript and Python Handshake"
    },
    {
        title: "Data Structures ",
        description: "Comparing data structure differences between Python and JavaScript.",
        date: "2026-09-08",
        updatedate: null,
        url: "articles/article-4.html",
        img: "JS_Python_handshake.png",
        imgAlt: "JavaScript and Python Handshake"
    },
    {
        title: "Flow Control",
        description: "Comparing Flow Control differences between Python and JavaScript.",
        date: "2026-09-11",
        updatedate: null,
        url: "articles/article-5.html",
        img: "JS_Python_handshake.png",
        imgAlt: "JavaScript and Python Handshake"
    },
    {
        title: "Functions",
        description: "Functions in Python ",
        date: "2026-09-15",
        updatedate: null,
        url: "articles/article-6.html",
        img: "JS_Python_handshake.png",
        imgAlt: "JavaScript and Python Handshake"
    },
    {
        title: "OOP",
        description: "OOP in Python ",
        date: "2026-09-18",
        updatedate: null,
        url: "articles/article-7.html",
        img: "JS_Python_handshake.png",
        imgAlt: "JavaScript and Python Handshake"
    },
    {
        title: "Modules - packages",
        description: "Modules and packages in Python",
        date: "2026-09-18",
        updatedate: null,
        url: "articles/article-8.html",
        img: "JS_Python_handshake.png",
        imgAlt: "JavaScript and Python Handshake"
    },
    {
        title: "Error handling",
        description: "Error handling in Python",
        date: "2026-09-18",
        updatedate: null,
        url: "articles/article-9.html",
        img: "JS_Python_handshake.png",
        imgAlt: "JavaScript and Python Handshake"
    },
    {
        title: "Async",
        description: "Async in Python",
        date: "2026-09-29",
        updatedate: null,
        url: "articles/article-10.html",
        img: "JS_Python_handshake.png",
        imgAlt: "JavaScript and Python Handshake"
    },
    {
        title: "Files",
        description: "Files in Python",
        date: "2026-09-29",
        updatedate: null,
        url: "articles/article-11.html",
        img: "JS_Python_handshake.png",
        imgAlt: "JavaScript and Python Handshake"
    },
    {
        title: "REST APIs",
        description: "REST APIs in Python",
        date: "2026-09-30",
        updatedate: null,
        url: "articles/article-12.html",
        img: "JS_Python_handshake.png",
        imgAlt: "JavaScript and Python Handshake"
    }
    ,
    {
        title: "n8n",
        description: "n8n with Docker",
        date: "2026-10-22",
        updatedate: null,
        url: "articles/article-13.html",
        img: "n8n-docker.png",
        imgAlt: "n8n with Docker"
    },
    {
        title: "LM Studio and Pi",
        description: "Local LLMs with LM Studio and Pi",
        date: "2026-10-30",
        updatedate: null,
        url: "articles/article-14.html",
        img: "Pi_and_LM_Studio_Handshake.png",
        imgAlt: "LM Studio and Pi"
    },
    {
        title: "Qwen3.8 27B and GPT-OSS-20B",
        description: "a recap of LM studio settings I used",
        date: "2026-11-04",
        updatedate: null,
        url: "articles/article-15.html",
        img: "overheated_macbook.png",
        imgAlt: "overheated_macbook"
    }
    ,
    {
        title: "AI Engineering and Sandboxed Environments",
        description: "Enabling yolo mode safely with sandboxed environments",
        date: "2026-11-28",
        updatedate: null,
        url: "articles/article-16.html",
        img: "sandbox.png",
        imgAlt: "claude code in a sandbox"
    },

    {
        title: "Claude Agent Sdk",
        description: "Programming with the Claude Agent Sdk",
        date: "2026-12-13",
        updatedate: null,
        url: "articles/article-17.html",
        img: "harness.png",
        imgAlt: "claude codein a harness"
    },
    {
        title: "Agents Harnessing and Harness engineering",
        description: "Building the Scaffolding of AI agents",
        date: "2026-12-13",
        updatedate: "2026-12-14",
        url: "articles/article-18.html",
        img: "harness.png",
        imgAlt: "claude code in a harness"
    },
    {
        title: "Agents running in parallel",
        description: "Enlisting multiple agents to run in parallel and communicate with each other",
        date: "2026-12-14",
        updatedate: "null",
        url: "articles/article-19.html",
        img: "harness.png",
        imgAlt: "claude code in a harness"
    }
    ,
    {
        title: "AWS aidlc v2",
        description: "AWS aidlc v2 and the new features it brings to the table",
        date: "2026-12-28",
        updatedate: "null",
        url: "articles/article-20.html",
        img: "harness.png",
        imgAlt: "claude code in a harness"
    },
    {
        title: "Workflow for big repos",
        description: "How to prepare and start working with a big repo",
        date: "2026-12-30",
        updatedate: "null",
        url: "articles/article-21.html",
        img: "harness.png",
        imgAlt: "claude code in a harness"
    }
];

//const articleList = document.getElementById("article-list");
const articleList = document.querySelector('#article-list');

articles.forEach(article => {
    const card = document.createElement("div");
    card.className = "article-card";

    card.innerHTML = `
        <h2>${article.title}</h2>
        <p>${article.description}</p>
        ${article.img ? `<img class="article-image" src="${article.img}" alt="${article.imgAlt}" class="article-image">` : ''}
        <small>${article.date}</small>
        ${article.updatedate ? `<small>Last updated: ${article.updatedate}</small>` : ''}
    
        ${article.url ? `<a href="${article.url}" class="read-more">Read More →</a>` : ''}

    `;

    articleList.appendChild(card);
});
