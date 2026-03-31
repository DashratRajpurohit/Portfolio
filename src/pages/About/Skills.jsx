import "./Skills.css";

import {
FaHtml5,
FaCss3Alt,
FaJs,
FaReact,
FaGitAlt,
FaGithub,
FaFigma,
FaNodeJs,
FaGitlab
} from "react-icons/fa";

import {
SiC,
SiCplusplus,
SiMongodb,
SiExpress,
SiNetlify,
SiVercel,
SiCanva,
SiRender,
SiSketchup
} from "react-icons/si";

function Skills(){

const skills = [
  { id: "c", Icon: SiC, label: "C" },
  { id: "cpp", Icon: SiCplusplus, label: "C++" },
  { id: "html5", Icon: FaHtml5, label: "HTML5" },
  { id: "css3", Icon: FaCss3Alt, label: "CSS3" },
  { id: "js", Icon: FaJs, label: "JavaScript" },
  { id: "react", Icon: FaReact, label: "React" },
  { id: "nodejs", Icon: FaNodeJs, label: "Node.js" },
  { id: "express", Icon: SiExpress, label: "Express" },
  { id: "mongodb", Icon: SiMongodb, label: "MongoDB" },
  { id: "git", Icon: FaGitAlt, label: "Git" },
  { id: "github", Icon: FaGithub, label: "GitHub" },
  { id: "gitlab", Icon: FaGitlab, label: "GitLab" },
  { id: "figma", Icon: FaFigma, label: "Figma" },
  { id: "canva", Icon: SiCanva, label: "Canva" },
  { id: "sketchup", Icon: SiSketchup, label: "SketchUp" },
  { id: "netlify", Icon: SiNetlify, label: "Netlify" },
  { id: "vercel", Icon: SiVercel, label: "Vercel" },
  { id: "render", Icon: SiRender, label: "Render" },
];

return(

<div className="skills">
<div className="skills-slider">
<div className="skills-track">

  {[...skills, ...skills].map((skill, index) => (
    <skill.Icon key={`${skill.id}-${index}`} title={skill.label} aria-label={skill.label} />
  ))}

</div>

</div>

</div>

)

}

export default Skills;
