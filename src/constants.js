// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";
import nodejsLogo from "./assets/tech_logo/nodejs.png";
import expressjsLogo from "./assets/tech_logo/express.png";
import mysqlLogo from "./assets/tech_logo/mysql.png";
import mongodbLogo from "./assets/tech_logo/mongodb.png";
import cLogo from "./assets/tech_logo/c.png";
import pythonLogo from "./assets/tech_logo/python.png";
import typescriptLogo from "./assets/tech_logo/typescript.png";
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import figmaLogo from "./assets/tech_logo/figma.png";

// Experience Section Logos
import gametosa_logo from "./assets/company_logo/gametosa_logo.png";
import pinnacle from "./assets/company_logo/pinnacle_logo.png";
import forever from "./assets/company_logo/forever.jpg";
import gameonix from "./assets/company_logo/gameonix.png";

// Education Section Logos
import brainware from "./assets/education_logo/brainware_logo.png";
import deulpara from "./assets/education_logo/deulpara_logo.png";

// // Project Section Logo's
// import githubdetLogo from './assets/work_logo/github_det.png';
import image from './assets/project_logo/image.png';
import Nova from './assets/project_logo/nova.png';
import life from './assets/project_logo/lifelogix.jpg'
import weather from './assets/project_logo/weather.png'

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node JS", logo: nodejsLogo },
      { name: "Express JS", logo: expressjsLogo },
      { name: "MySQL", logo: mysqlLogo },
      { name: "MongoDB", logo: mongodbLogo },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "C", logo: cLogo },
      { name: "Python", logo: pythonLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "TypeScript", logo: typescriptLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Figma", logo: figmaLogo },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: gameonix,
    role: "Front-end Developer",
    company: "Gameonix Esports & Gaming",
    date: "May 2025 - present",
    desc: "At Gameonix, I am responsible for crafting responsive and user-centric web interfaces for gaming and esports platforms. My role involves converting design concepts into clean, scalable code using React.js and Tailwind CSS. I collaborate closely with designers and backend developers to deliver seamless UI/UX experiences, implement dynamic components, and ensure cross-browser compatibility. Additionally, I work with PHP for integrating APIs and handling backend interactions when needed.",
    skills: ["HTML", "CSS", "javaScript", "React.js", "php", "tailwind CSS"],
  },
  {
    id: 1,
    img: gametosa_logo,
    role: "Front-end Developer",
    company: "Gametosa pvt.Ltd",
    date: "April 2024 - may 2024",
    desc: "Contributed to the frontend development of a new portal using the MERN stack, primarily leveraging React and Tailwind CSS for efficient and responsive UI design. Collaborated closely with the team to implement features using HTML, CSS, and JavaScript. Proactively explored new technologies to enhance development efficiency and application quality.",
    skills: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "MongoDb"],
  },
  {
    id: 2,
    img: pinnacle,
    role: "Python Developer",
    company: "Pinnacle Labs",
    date: "september 2024 - november 2024",
    desc: "Contributed as a Python Developer Intern by developing a Python-based project to optimize internal workflows and enhance operational efficiency. Utilized tools such as NumPy, Pandas, and Jupyter Notebook to solve technical challenges and streamline data processing. Supported improved customer query handling through automation and data-driven solutions.",
    skills: ["HTML", "CSS", "python"],
  },
  {
    id: 3,
    img: forever,
    role: "marketing Intern",
    company: "Forever living products",
    date: "September 2021 - August 2022",
    desc: "Worked as a Marketing Intern, contributing to brand development and online presence through strategic content creation and digital marketing efforts. Collaborated with the team to design and implement engaging marketing campaigns, leveraging tools like social media, email marketing, and basic design platforms. Assisted in analyzing campaign performance to improve outreach and engagement.Gain leadership quality.",
    skills: ["canva", "Figma", "Google Analytics"],
  },
];

export const education = [
  {
    id: 0,
    img: brainware,
    school: "Brainware University",
    date: "Aug 2022 - July 2026(present)",
    grade: "8.37 SGPA",
    desc: "I have completed my Bachelor's degree (B.TECH) in Computer Science and Engineering from Brainware University, Barasat. During my time at BWU, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at BWU University has been instrumental in shaping my technical abilities and professional growth.",
    degree:
      "Bachelor of Technology in Computer Science And Engineering Specialisation in Data Science = B.TECH CSE (DS) ",
  },
  {
    id: 1,
    img: deulpara,
    school: "Deulpara B.N vidyanakitan, Hooghly",
    date: "Jan 2020 - Feb 2022",
    grade: "89.87%",
    desc: "I completed my 12th class in the Pure Science stream, where I studied key subjects such as Physics, Chemistry, and Mathematics. During this time, I developed a strong foundation in scientific concepts and analytical thinking, which helped shape my interest in technology and computing. I achieved 89% marks, reflecting my dedication and consistent academic performance. The rigorous curriculum and practical experiments enhanced my problem-solving skills and prepared me well for higher studies in the field of computer science. This phase was crucial in building the base for my subsequent education and professional growth.",
    degree: "WBCHSE(XI-XII) PCMB With Computer",
  },
  {
    id: 2,
    img: deulpara,
    school: "Deulpara B.N vidyanakitan, Hooghly",
    date: "Jan 2015 - Feb 2020",
    grade: "79.78%",
    desc: "I completed my class 10 education from Deulpara B.N vidyanakitan, Hooghly, under the WBBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with bio, geography and computer.",
    degree: "WBBSE(X) - All Sub with Computer",
  },
  // {
  //   id: 3,
  //   img: vpsLogo,
  //   school: "Vatsalya Public School Govardhan, Mathura",
  //   date: "Apr 2015 - March 2016",
  //   grade: "87.5%",
  //   desc: "I completed my class 10 education from Vatsalya Public School, Govardhan, under the CBSE board, where I studied Science with Computer.",
  //   degree: "CBSE(X), Science with Computer Application",
  // },
];

export const projects = [
  {
    id: 0,
    title: "NOVA AI ",
    description:
      "Nova AI is a human-assistance API that enables smart, natural interactions between users and systems. It automates tasks, adapts to user behavior, and improves over time with machine learning. Ideal for customer service, productivity, and virtual assistants.",
      image: Nova,
    tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
    github:"none",
    webapp: "https://raktimvirtualassistance.netlify.app/",
  },
  {
    id: 1,
    title: "Car price prediction",
    description:
      "This project focuses on predicting car prices using advanced machine learning regression models. Leveraging algorithms like LightGBM and CatBoost, the model analyzes key features such as brand, year, mileage, engine type, and more to deliver accurate price estimates. The project is built using Python with libraries including scikit-learn, pandas, and matplotlib, and developed within a Jupyter Notebook environment. It includes thorough data preprocessing, feature engineering, and model evaluation. This end-to-end data science project demonstrates practical skills in regression analysis and machine learning. Ideal for showcasing applied ML in real-world scenarios like automotive pricing. ",
    //   image: csprepLogo,
    tags: [
      "python",
      "html",
      "css",
      "React js",
      "python lib's",
      "jupyter-notebook",
    ],
    github: "https://github.com/Raktim-2003/Car-Price-Prediction",
    webapp: "https://csprep.netlify.app/",
  },
  {
    id: 2,
    title: "LifeLogix",
    description:
      "LifeLogix is a MERN-based full-stack health app that helps users track, log, and visualize vitals like blood pressure, sugar levels, and heart rate. It includes medication reminders and trend analysis through interactive charts, offering a secure, user-friendly health dashboard.",
    image: life ,
    tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/Raktim-2003/LifeLogix",
    webapp: "https://movie-recommendation-app-jet.vercel.app/",
  },
  {
    id: 3,
    title: "weather Application",
    description:
      "An efficient and customizable NPM package for validating email addresses. Built using React.js and Node.js, it provides robust validation features to help developers ensure that email inputs meet required formats and standards.",
     image: weather ,
    tags: ["React JS", "Html", "Tailwind CSS", "JavaScript","CSS","API",],
    github: "https://github.com/Raktim-2003/Weather_application",
    webapp: "https://raktim-weatherapplication.netlify.app",
  },
  {
    id: 4,
    title: "Task Reminder Chrome Extension Tool",
    description:
      "A productivity-boosting Chrome extension designed to help users manage and remember their daily tasks. Built using JavaScript, it offers a simple interface with reminders and task notifications to keep users on track.",
    // image: ,
    tags: ["JavaScript", "Chrome Extension", "HTML", "CSS"],
      // github: "https://github.com/codingmastr/Task-Reminder-Tool",
      // webapp: "chrome://extensions/?id=kngheeibjnnidhfoomkpnbeghackheci",
  },
  {
    id: 5,
    title: "Webverse Digital",
    description:
      "The official website for Webverse Digital, a creative digital marketing agency. Built using HTML, CSS, and JavaScript, it features visually appealing animations and a clean design to showcase the agency's services.",
    // image: ,
    tags: ["HTML", "CSS", "JavaScript", "Framer Motion"],
    //   github: "https://github.com/codingmastr/Webverse-Digital",
    //   webapp: "https://webversedigital.com/",
  },
  {
    id: 6,
    title: "Coding Master",
    description:
      "An ed-tech platform where users can access tech and coding-related blogs, notes, interview questions, e-books, and premium content with payment integration. Built with full-stack technologies for a seamless learning experience.",
    // image: ,
    tags: ["React JS", "Node.js", "MongoDB", "Express", "Payment Integration"],
    //   github: "https://codingmasterweb.in/",
    //   webapp: "https://codingmasterweb.in/",
  },
  {
    id: 7,
    title: "Image Search App",
    description:
      "A React.js-based image search application that allows users to search and download high-quality images from the web. Built using external APIs to ensure a vast library of results for various queries.",
    image: image ,
    tags: ["React JS", "API", "Search Feature", "CSS", "Javascript"],
      github: "https://github.com/Raktim-2003/Image-Search-Engine",
      webapp: "https://raktimimage.netlify.app/",
  },
  {
    id: 8,
    title: "Image Background Remover",
    description:
      "An efficient background removal app built with React.js and API integration. Users can upload any image, remove the background, and download the transparent version for further use.",
    // image: removebgLogo,
    tags: ["React JS", "API", "Image Processing", "HTML", "CSS", "Javascript"],
    //   github: "https://github.com/codingmastr/Image-Background-Remover",
    //   webapp: "https://removeyourbg.netlify.app/",
  },
];




