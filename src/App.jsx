import './App.css'
import profilepic from './assets/avatar.png'
function App() {
  return (
    <div className="main">
      <div className="box">
        <img src={profilepic} alt="Moumita Patra" className="profile-photo" />
        <h1> Hi,I'm Moumita Patra</h1>
        <h2> B.Sc Computer Science Student</h2>
        <p>
          I’m Moumita Patra, a passionate and self-motivated aspiring web developer.
I have a strong foundation in C, C++, JavaScript, HTML, CSS, and Data Structures.
Currently, I am learning React.js and building projects to improve my skills.
I enjoy creating responsive and user-friendly web applications.
My goal is to become a skilled full-stack developer and work on real-world projects.
        </p>
        
        <h3>Technical Skills</h3>
        <div className="tags">
          <span>C</span>
          <span>C++</span>
          <span>HTML5</span>
          <span>CSS3</span>
          <span>JavaScript</span>
          <span>React.js</span>
          <span>Vite</span>
          <span>Git</span>
          <span>GitHub</span>
        </div>

        <h3>Industrial Training Project</h3>
        <div className="project">
          <h4>Personal Portfolio Website</h4>
          <p>
            this is my first react project built during my industrial training 2026.
            I learned component-based architecture,jsx,and responsive design while building this. 
          </p>
          <p><b>Technologies used::</b> React.js, Vite, CSS3</p>
        </div>

        <h3>Contact</h3>
        <p><b>Email:</b> moumitapatra721467@gmail.com</p>
        <a href="https://github.com/moumitapatra721467" target="_blank" rel="noreferrer">
          View GitHub Profile
        </a>
      </div>
    </div>
  )
}

export default App