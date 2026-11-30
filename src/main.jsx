import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowUpRight, Cpu, CircuitBoard, Code2, Download, ExternalLink, Github, Linkedin, Mail, Menu, RadioTower, Trophy, X, Zap, ChevronRight, GraduationCap, BriefcaseBusiness, FileBadge, Wrench } from 'lucide-react';
import './style.css';

const A='/assets/';
const projects=[
 {n:'01',title:'Low-Power Vedic Multiplier',tag:'VLSI · Digital Design',desc:'Designed a high-speed multiplier architecture using the Urdhva Tiryakbhyam Vedic mathematics algorithm. Developed and verified the design in Verilog HDL, with simulation, synthesis, FPGA implementation and power/timing analysis.',stack:['Verilog HDL','FPGA','Digital Logic','Simulation'],image:null,featured:true},
 {n:'02',title:'Multi-Constellation GNSS for Drones',tag:'Embedded Systems · Navigation',desc:'Designed a GNSS switching concept integrating GPS and NavIC with fallback logic for continuity in weak-signal environments. Simulated system behaviour in MATLAB and built the drone circuit architecture in Proteus.',stack:['GPS','NavIC','MATLAB','Proteus'],image:'images/drone-workshop.webp'},
 {n:'03',title:'SheRide — Women’s Safety Service App',tag:'Social Impact · IIT Jammu',desc:'A women-only cab service concept featuring verified female drivers, real-time tracking and SOS support through a dedicated app and website, designed to improve confidence in daily and corporate travel.',stack:['Mobile App','Real-time Tracking','SOS','Safety'],image:'images/iit-jammu.webp'},
 {n:'04',title:'IoT Smart Dustbin',tag:'IoT · Amity University',desc:'Built a smart waste-segregation concept that detects waste type, measures weight and temperature, and automatically routes waste into four bins while sending live data to an IoT platform.',stack:['Arduino','Sensors','IoT','Automation'],image:'images/amity-hackathon.webp'}
];
const awards=[
 ['2nd Place','INNOVOTRONICS National Hardware Hackathon','Amity University · IoT Smart Dustbin'],
 ['3rd Place','IDE Bootcamp 2025','IIT Jammu · SheRide women’s safety app'],
 ['Finalist','Smart India Hackathon (SIH)','College-level innovation team'],
 ['Winner','Inno Quest','Dronacharya College of Engineering']
];
const certificates=[
 ['Oracle Cloud Infrastructure 2025 — AI Foundations Associate','Cloud-Certificate.pdf','Oracle · Sep 2025'],
 ['NPTEL — Electronic Systems Design: Hands-on Circuits & PCB Design','NPTEL-Electronic-Systems-Design.pdf','IIT Madras · Elite · 61%'],
 ['NPTEL — The MOS Transistor Modeling','NPTEL-MOS-Transistor-Modeling.pdf','IIT Kharagpur · Jan–Apr 2026'],
 ['NPTEL — Introduction to Internet of Things','NPTEL-Introduction-to-IoT.pdf','IIT Kharagpur · Jul–Oct 2025'],
 ['NIELIT — VLSI for Beginners','NIELIT-VLSI-for-Beginners.pdf','NIELIT · Jun 2025'],
 ['e-Yantra — ROS Technical Session','eYantra-ROS-Workshop.pdf','IIT Bombay · Aug 2024'],
 ['WEN Bootcamp 3.0','WEN-Bootcamp-3.0.pdf','Wadhwani Foundation · Oct 2025'],
 ['Infosys — Internet of Things 101','Infosys-IoT-101.pdf','Infosys · Feb 2025'],
 ['Infosys — Python Fundamentals, Part 1','Infosys-Python-Fundamentals.pdf','Infosys · Feb 2025'],
 ['Simplilearn — Introduction to IoT','Simplilearn-Introduction-to-IoT.pdf','SkillUp · Mar 2025'],
 ['National Road Safety Hackathon 2025','National-Road-Safety-Hackathon-2025.pdf','NHAI & HOAI'],
 ['Opswizard — Fortune 2026','Fortune-2026-Opswizard.pdf','Delhi Technological University · Apr 2026'],
 ['Orchathon 2k25','Orchathon-2k25.pdf','NKOCET · Team Hack Infinity']
];
function App(){
 const [menu,setMenu]=useState(false);
 const [showAll,setShowAll]=useState(false);
 const [active,setActive]=useState('All');
 const visible=showAll?certificates:certificates.slice(0,6);
 const nav=[['About','#about'],['Experience','#experience'],['Projects','#projects'],['Achievements','#achievements'],['Certificates','#certificates']];
 return <div className="site">
  <header className="topbar"><a className="brand" href="#"><span className="brand-mark">AY<span>.</span></span><span>ARUN YADAV<small>ENGINEERING PORTFOLIO</small></span></a>
   <button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button>
   <nav className={menu?'nav open':'nav'}>{nav.map(([n,h])=><a key={n} href={h} onClick={()=>setMenu(false)}>{n}</a>)}<a className="nav-contact" href="#contact">Let’s talk <ArrowUpRight size={14}/></a></nav>
  </header>
  <main>
   <section className="hero wrap">
    <div className="hero-copy"><div className="eyebrow"><span className="pulse"></span> OPEN TO LEARNING & OPPORTUNITIES</div>
     <p className="hero-pre">Hello, I’m</p><h1>Arun <span>Yadav.</span></h1>
     <h2>Electronics & Communication Engineer<br/><em>building at the intersection of</em><br/>VLSI, embedded systems & innovation.</h2>
     <p className="hero-desc">I’m an ECE undergraduate at Dronacharya College of Engineering, interested in semiconductor design, digital systems and hardware that solves real-world problems.</p>
     <div className="hero-actions"><a className="btn primary" href="#projects">Explore my work <ArrowUpRight size={16}/></a><a className="btn secondary" href="/assets/certificates/Arun-Yadav-Resume.pdf" target="_blank">View résumé <Download size={15}/></a></div>
     <div className="socials"><a href="https://www.linkedin.com/in/arun-yadav-2979262b0" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a href="mailto:arunkumar28122003@gmail.com"><Mail size={16}/> Email</a><span className="social-sep"></span><span>Gurugram, India</span></div>
    </div>
    <div className="hero-visual"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-photo"><img src={A+'images/arun-profile.jpg'} alt="Arun Yadav portrait"/></div><div className="photo-label"><span className="tiny-dot"></span> ECE / VLSI ENTHUSIAST</div><div className="float-card float-top"><Cpu size={18}/><span>Digital design<small>Verilog · FPGA</small></span></div><div className="float-card float-bottom"><RadioTower size={18}/><span>Hardware systems<small>IoT · GNSS · PCB</small></span></div><div className="hero-index">01 / 05</div></div>
    <a href="#about" className="scroll-hint"><ArrowDown size={14}/> SCROLL TO EXPLORE</a>
   </section>
   <section id="about" className="section wrap"><div className="section-head"><span className="kicker">01 — ABOUT</span><h2>Curious by nature.<br/><span>Engineer by practice.</span></h2></div><div className="about-grid"><div className="about-text"><p className="lead">I’m an Electronics & Communication Engineering student with a strong interest in how chips, circuits and connected devices come to life.</p><p>From exploring VLSI design and transistor modelling to building IoT prototypes and drone navigation systems, I enjoy learning by making, testing and improving. I’m especially interested in semiconductor technology, low-power digital design and embedded hardware.</p><p>Beyond projects, I’ve represented my college at innovation events, earned recognition at national-level competitions and conducted hands-on learning sessions for juniors.</p><a className="text-link" href="mailto:arunkumar28122003@gmail.com">Connect with me <ArrowUpRight size={15}/></a></div><div className="stats-grid"><div className="stat"><strong>7.65</strong><span>Current CGPA</span></div><div className="stat"><strong>04</strong><span>Featured projects</span></div><div className="stat"><strong>02</strong><span>Hackathon podiums</span></div><div className="stat"><strong>2023—27</strong><span>B.Tech journey</span></div></div></div></section>
   <section id="experience" className="section section-alt"><div className="wrap"><div className="section-head"><span className="kicker">02 — EXPERIENCE</span><h2>Learning where <span>systems move.</span></h2></div><div className="timeline"><div className="timeline-mark"><BriefcaseBusiness size={19}/></div><div className="timeline-content"><div className="timeline-meta"><span>JUNE 2026 — JULY 2026</span><span className="tag">INDUSTRIAL EXPERIENCE</span></div><h3>Engineering Department · JBM Group</h3><p className="muted">Gurugram, Haryana</p><p>Gained hands-on exposure to installation and commissioning of a new robotic BIW weld line. Worked around industrial robots, servo weld guns, welding transformers, PLCs, sensors, fixtures and safety systems.</p><ul><li>Supported line preparation, layout, cable and pneumatic installation.</li><li>Observed safety verification, trial production and equipment commissioning.</li><li>Participated in dismantling and dispatch of existing robotic weld-line equipment.</li></ul></div></div><div className="timeline second"><div className="timeline-mark"><GraduationCap size={19}/></div><div className="timeline-content"><div className="timeline-meta"><span>AUG 2023 — PRESENT</span><span className="tag">EDUCATION</span></div><h3>B.Tech · Electronics & Communication Engineering</h3><p className="muted">Dronacharya College of Engineering · Gurugram</p><p>Building a foundation in electronics, communication systems, circuit design and digital hardware. Current CGPA: <b>7.65 / 10</b>.</p></div></div></div></section>
   <section id="projects" className="section wrap"><div className="section-head"><span className="kicker">03 — SELECTED WORK</span><h2>Ideas turned into <span>working systems.</span></h2><p className="section-sub">A selection of academic and competition projects across VLSI, embedded systems and IoT.</p></div><div className="project-grid">{projects.map(p=><article className={'project-card '+(p.featured?'featured':'')} key={p.n}><div className="project-image">{p.image?<img src={A+p.image} alt={p.title}/>:<div className="chip-art"><CircuitBoard size={80}/><span>VEDIC × MULTIPLIER</span></div>}<span className="project-number">{p.n}</span></div><div className="project-body"><span className="kicker">{p.tag}</span><h3>{p.title}</h3><p>{p.desc}</p><div className="chips">{p.stack.map(s=><span key={s}>{s}</span>)}</div></div></article>)}</div><div className="gallery-strip"><div><span className="kicker">BEYOND THE DESK</span><h3>Build. Share. Repeat.</h3><p>Hardware showcases, team collaboration and peer workshops.</p></div><div className="gallery-images"><img src={A+'images/robotics-project.webp'} alt="Robotics hardware project"/><img src={A+'images/team-work.webp'} alt="Team collaboration"/><video src={A+'images/drone-workshop.mp4'} poster={A+'images/drone-workshop.webp'} controls preload="metadata" aria-label="Drone technology workshop video"></video></div></div></section>
   <section id="achievements" className="section section-alt"><div className="wrap"><div className="section-head"><span className="kicker">04 — RECOGNITION</span><h2>Milestones that <span>keep me moving.</span></h2></div><div className="awards-grid">{awards.map((a,i)=><div className="award" key={a[1]}><div className="award-icon"><Trophy size={19}/></div><div><span className="kicker">{a[0]}</span><h3>{a[1]}</h3><p>{a[2]}</p></div><span className="award-no">0{i+1}</span></div>)}</div><div className="roles"><span className="kicker">CAMPUS CONTRIBUTIONS</span><div><span>Student Coordinator</span><b>e-Yantra Lab</b></div><div><span>Workshop Resource Person</span><b>Drone Technology & GNSS</b></div><div><span>Sports</span><b>State-level Football · Volleyball Champion</b></div></div></div></section>
   <section id="certificates" className="section wrap"><div className="section-head cert-head"><div><span className="kicker">05 — CERTIFICATIONS</span><h2>Always in <span>learning mode.</span></h2></div><p className="section-sub">Selected credentials and participation certificates. Open any item to view the original PDF.</p></div><div className="cert-grid">{visible.map((c,i)=><a className="cert-card" key={c[1]} href={A+'certificates/'+c[1]} target="_blank" rel="noreferrer"><div className="cert-icon"><FileBadge size={20}/></div><div><h3>{c[0]}</h3><p>{c[2]}</p></div><ArrowUpRight size={16} className="cert-arrow"/></a>)}</div><button className="view-all" onClick={()=>setShowAll(!showAll)}>{showAll?'Show fewer':'View all certificates'} <ChevronRight size={16}/></button></section>
   <section id="contact" className="contact-section"><div className="wrap contact-inner"><span className="kicker">LET’S BUILD SOMETHING</span><h2>Have a project or<br/><span>an opportunity?</span></h2><p>I’m always happy to connect with people working on VLSI, electronics, embedded systems and hardware innovation.</p><a className="btn primary" href="mailto:arunkumar28122003@gmail.com">Get in touch <Mail size={16}/></a><div className="contact-links"><a href="mailto:arunkumar28122003@gmail.com">arunkumar28122003@gmail.com <ArrowUpRight size={14}/></a><a href="https://www.linkedin.com/in/arun-yadav-2979262b0" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a><span>+91 90506 87928</span></div></div></section>
  </main>
  <footer className="footer wrap"><a className="brand" href="#"><span className="brand-mark">AY<span>.</span></span><span>ARUN YADAV<small>ENGINEERING PORTFOLIO</small></span></a><span>Designed with curiosity · © {new Date().getFullYear()} Arun Yadav</span><a href="#">Back to top ↑</a></footer>
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
