// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "*Equal contribution; &amp;dagger;Corresponding author.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/assets/pdf/hanzhang_shen_cv.pdf";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "news-i-joined-encode-lab-at-westlake-university-today-as-a-visiting-student-advised-by-huan",
          title: 'I joined ENCODE Lab at Westlake University today as a visiting student, advised...',
          description: "",
          section: "News",},{id: "news-awarded-the-adrian-knight-prize-in-computer-science-by-robinson-college-university-of-cambridge",
          title: 'Awarded the Adrian Knight Prize in Computer Science by Robinson College, University of...',
          description: "",
          section: "News",},{id: "news-elected-as-a-junior-scholar-of-robinson-college-university-of-cambridge",
          title: 'Elected as a Junior Scholar of Robinson College, University of Cambridge.',
          description: "",
          section: "News",},{id: "news-i-am-joining-solutions-ai-team-at-meta-london-today-as-a-software-engineer-intern",
          title: 'I am joining Solutions AI team at Meta London today as a software...',
          description: "",
          section: "News",},{id: "news-awarded-the-g-research-undergraduate-prize",
          title: 'Awarded the G-Research Undergraduate Prize.',
          description: "",
          section: "News",},{id: "news-awarded-the-adrian-knight-prize-in-computer-science-by-robinson-college-university-of-cambridge",
          title: 'Awarded the Adrian Knight Prize in Computer Science by Robinson College, University of...',
          description: "",
          section: "News",},{id: "news-i-graduated-from-cambridge-with-a-bachelor-s-degree-in-computer-science",
          title: 'I graduated from Cambridge with a bachelor’s degree in Computer Science.',
          description: "",
          section: "News",},{id: "news-i-m-starting-my-m-s-in-computer-science-at-uiuc-advised-by-prof-fan-lai",
          title: 'I’m starting my M.S. in Computer Science at UIUC, advised by Prof. Fan...',
          description: "",
          section: "News",},{id: "news-our-paper-triaxialkv-has-been-accepted-to-neurips-2026",
          title: 'Our paper TriAxialKV has been accepted to NeurIPS 2026!',
          description: "",
          section: "News",},{id: "news-our-paper-cacheflow-has-been-accepted-to-iclr-2027",
          title: 'Our paper CacheFlow has been accepted to ICLR 2027!',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%73%68%65%6E%68%61%6E%7A%68%61%6E%67@%6F%75%74%6C%6F%6F%6B.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=rJIXMG0AAAAJ", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/hanzhangshen03", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/hanzhang-shen-747629224", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
