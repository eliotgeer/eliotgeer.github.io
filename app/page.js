import Link from "next/link";
// Sidebar temporarily disabled
// import GuySidebar from "../components/GuySidebar";
import NineBox from "../components/NineBox";
import PortfolioSlideshow from "../components/PortfolioSlideshow";
import ScrollDirection from "../components/ScrollDirection";

const PORTFOLIO_SLIDES = [
  { image: "/assets/BugKidSequenceMini.gif", title: "Bug Kid Game Dev" },
  { image: "/assets/BakeryBreakdownSequenceMini.gif", title: "Bakery Breakdown" },
  { image: "/assets/LilyPadParkSequence.gif", title: "LilyPad Park" },
  { image: "/assets/EscapeARTistsSequence.gif", title: "Escape ARTists" },
  { image: "/assets/DIRTYCOMPUTERSequence.gif", title: "DIRTY COMPUTER" },
  { image: "/assets/ZombieboySequence.gif", title: "Zombieboy" },
];

export default function Home() {
  return (
    <>
      <ScrollDirection />
      <input
        type="checkbox"
        id="reduced-motion"
        className="ReducedMotionToggle"
      />
      <div className="BG BG1" />
      <div className="BG BG2" />
      <div className="BG BG3" />
      <div className="BG BG4" />
      <div className="Menu" />
      <nav className="MenuBar">
        <label htmlFor="reduced-motion" className="ReducedMotionLabel">
          Reduce Motion
        </label>
        <div className="MenuLinks">
          <p>
            <a href="#about">About</a>
          </p>
          <p>
            <a href="#skills">Skills</a>
          </p>
          <p>
            <a href="#experience">Experience</a>
          </p>
          <p>
            <a href="#portfolio">Portfolio</a>
          </p>
          <p>
            <a href="#contact">Contact</a>
          </p>
        </div>
      </nav>
      <div className="PageGrid">
        {/* Sidebar temporarily disabled
        <div className="Sidebar">
          <GuySidebar />
        </div>
        */}
        <div className="FrontPage">
          <div className="Sun" />
          <div className="Clouds" />
          {/* <h1 className="Title">ELIOT GEER</h1> */}
          <div className="Logo" />
          <div className="TextBody">
            {/* <p>
              <Link href="/about/">About this site</Link>
            </p> */}
            <NineBox id="about">
              <h1 className="Title">About</h1>
              <div className="AboutContent">
                <div className="Headshot" />
                <div className="AboutText">
                  <p>
                    I am a senior at{" "}
                    <span className="Highlight">Brown University</span> studying
                    Computer Science (B.A.) and Modern Culture and Media (B.A.)
                    with interests in{" "}
                    <span className="Highlight">game development</span>,{" "}
                    <span className="Highlight">software engineering</span>,{" "}
                    <span className="Highlight">animation</span>, and{" "}
                    <span className="Highlight">marketing</span>!
                  </p>
                </div>
              </div>
              <NineBox id="resume">
                <br></br>
                <p className="ResumeLink">
                  <a
                    href="https://docs.google.com/document/d/e/2PACX-1vRva8bsBZ6Jo-C-4V3P8k-Fk9b5YLKiBNksnBMIXYN2shBWz5D1NyaQyc1bPStlAj-2l18kWnjgChBe/pub"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <br></br>~ RESUME ~<br></br>
                    <br></br>
                  </a>
                </p>
                <br></br>
              </NineBox>
            </NineBox>
            <NineBox id="skills">
              <h1 className="Title">Skills</h1>
              <div className="SkillsList">
                <p className="SkillRow">
                  <span className="SkillCategory">Technical:</span> C++, Java,
                  Python, TypeScript w/ React, OpenGL, JavaFX, Godot (GD
                  Script), Lean
                </p>
                <p className="SkillRow">
                  <span className="SkillCategory">Artistic:</span> Adobe
                  Illustrator, Adobe Premiere Pro, Autodesk Sketchbook, Autodesk
                  Maya, ProCreate, Twine
                </p>
                <p className="SkillRow">
                  <span className="SkillCategory">Organizational:</span> Google
                  Suite, R Studio, Overleaf (LaTeX)
                </p>
              </div>
            </NineBox>
            <NineBox id="experience">
              <h1 className="Title">Experience</h1>
              <div className="StatsRow">
                <div className="StatItem">
                  <span className="StatNumber">HEAD TA</span>
                  <span className="StatLabel">
                    of undergraduate + graduate student 2D Game Engines course
                  </span>
                </div>
                <div className="StatItem">
                  <span className="StatNumber">90+ HOURS</span>
                  <span className="StatLabel">
                    of Social Media / E-Commerce Marketing Research
                  </span>
                </div>
                <div className="StatItem">
                  <span className="StatNumber">100+ MAILING LIST SIGNUPS</span>
                  <span className="StatLabel">
                    for Brown Music Review Student Organization
                  </span>
                </div>
              </div>
              <div className="SeeMore">
                <Link href="/experience/">See More -{">"}</Link>
              </div>
            </NineBox>
            <NineBox id="portfolio">
              <h1 className="Title">Portfolio</h1>
              <PortfolioSlideshow slides={PORTFOLIO_SLIDES} />
              <div className="SeeMore">
                <Link href="/portfolio/">See More -{">"}</Link>
              </div>
            </NineBox>
            <NineBox id="contact">
              <h1 className="Title">Contact</h1>
              <p style={{ textAlign: "center" }}>Get in touch with me!</p>
              <div className="ContactLinks">
                <a
                  href="https://www.linkedin.com/in/eliot-geer/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <div className="LinkedinIcon" />
                </a>
                <a href="mailto:eliot.geer@gmail.com" aria-label="Email">
                  <div className="MailIcon" />
                </a>
              </div>
            </NineBox>
          </div>
        </div>
      </div>
      <div className="MidGround">
        <div className="GuyMed" />
        <div className="Hill" />
      </div>
      <div className="PageEnd">
        <div className="View" />
      </div>
    </>
  );
}
