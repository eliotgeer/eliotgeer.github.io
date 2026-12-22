import Link from "next/link";
import Script from "next/script";
import NineBox from "../../components/NineBox";
import ProjectCard from "../../components/ProjectCard";
import ScrollDirection from "../../components/ScrollDirection";

export const metadata = {
  title: "Portfolio",
};

export default function Portfolio() {
  return (
    <>
      <ScrollDirection />
      <nav className="MenuBar SubPageNav">
        <NineBox id="home-nav">
          <Link href="/">Home</Link>
        </NineBox>
      </nav>
      <div className="TextBody SubPageBody">
        <h1 className="Title">Portfolio</h1>
        <NineBox id="cs-gamedev">
          <h1 className="Title">Software + Game Development</h1>
          <div className="ProjectList">
            <ProjectCard
              image="/assets/BugKidSequenceMini.gif"
              thumbnail="/assets/bugkidicon.jpg"
              title="Bug Kid Game Dev"
            >
              <p>© An ongoing solo game development and marketing project</p>
              <h2 className="Subtitle">Marketing + Reach</h2>
              <div className="TweetRow" suppressHydrationWarning>
                <div className="TweetItem">
                  <blockquote className="twitter-tweet">
                    <p lang="en" dir="ltr">
                      Early morning snooping 🥸🎑
                      <a href="https://x.com/hashtag/pixelart?src=hash&amp;ref_src=twsrc%5Etfw">
                        #pixelart
                      </a>{" "}
                      <a href="https://x.com/hashtag/gamedev?src=hash&amp;ref_src=twsrc%5Etfw">
                        #gamedev
                      </a>{" "}
                      <a href="https://x.com/hashtag/indiegame?src=hash&amp;ref_src=twsrc%5Etfw">
                        #indiegame
                      </a>{" "}
                      <a href="https://t.co/5UPykC3Oqn">
                        pic.twitter.com/5UPykC3Oqn
                      </a>
                    </p>
                    &mdash; Bug Kid (@BugKidGameDev){" "}
                    <a href="https://x.com/BugKidGameDev/status/2093635752093794776?ref_src=twsrc%5Etfw">
                      August 29, 2026
                    </a>
                  </blockquote>
                </div>
                <div className="TweetItem">
                  <blockquote className="twitter-tweet">
                    <p lang="en" dir="ltr">
                      Nice catch! ✌️🦋
                      <a href="https://x.com/hashtag/pixelart?src=hash&amp;ref_src=twsrc%5Etfw">
                        #pixelart
                      </a>{" "}
                      <a href="https://x.com/hashtag/gamedev?src=hash&amp;ref_src=twsrc%5Etfw">
                        #gamedev
                      </a>{" "}
                      <a href="https://x.com/hashtag/indiegame?src=hash&amp;ref_src=twsrc%5Etfw">
                        #indiegame
                      </a>{" "}
                      <a href="https://t.co/IPiUUfmgij">
                        pic.twitter.com/IPiUUfmgij
                      </a>
                    </p>
                    &mdash; Bug Kid (@BugKidGameDev){" "}
                    <a href="https://x.com/BugKidGameDev/status/2101371731159969800?ref_src=twsrc%5Etfw">
                      September 19, 2026
                    </a>
                  </blockquote>
                </div>
                <p>© Generated 66k+ impressions within 3 weeks</p>
              </div>
              <Script
                src="https://platform.x.com/widgets.js"
                strategy="lazyOnload"
              />
              <p>
                © Implemented dynamic day-night cycle and node-based NPC
                scheduling systems, pixel-perfect 2D-illusion rendering in Godot
                3D, custom orthographic framebuffer lighting
              </p>
              <h2 className="Subtitle">Rendering Pipeline</h2>
              <img
                className="DetailImage"
                src="/assets/editorView.png"
                alt="Editor View"
              />
              <p>3D Editor View</p>
              <img
                className="DetailImage"
                src="/assets/renderedView.png"
                alt="Game View"
              />
              <p>2D Game View</p>
              <video
                className="DetailImage"
                controls
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Bug Kid camera rotation demo"
              >
                <source src="/assets/camRotDemo.mov" type="video/mp4" />
              </video>
              <p>Camera Rotation Effect</p>
              <video
                className="DetailImage"
                controls
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Bug Kid 3d lighting demo"
              >
                <source src="/assets/3DLighting.mov" type="video/mp4" />
              </video>
              <p>3D Dynamic Lighting Effect</p>
              <h2 className="Subtitle">NPC Scheduling</h2>
              <video
                className="DetailImage"
                controls
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Bug Kid NPC Scheduling Demo"
              >
                <source src="/assets/NPCSchedule.mov" type="video/mp4" />
              </video>
              <p>NPC Scheduling</p>
              <p>
                © NPC's react to the game's in-game clock using a time-point
                scheduling system
              </p>
              <p>
                © They can have different dialogue or behaviors depending on
                their schedule and the time of day!
              </p>
              <div className="ImageRow">
                <img
                  className="DetailImage"
                  src="/assets/ScheduleNodes.png"
                  alt="Nodes"
                />
                <img
                  className="DetailImage"
                  src="/assets/EngineTools.png"
                  alt="Nodes"
                />
              </div>
              <p>Node-Based Design</p>
              <p>
                © Utilizes Godot's engine tool scripting for a custom in-engine
                design pipeline
              </p>
            </ProjectCard>
            <ProjectCard image="/assets/GitHappens.png" title="Git Happens">
              <p>
                © Collaboratively practiced the software development lifecycle
                in a 4-person team, utilizing TypeScript w/ React and Java to
                develop a GitHub simulation web application as a potential
                future teaching tool
              </p>
              <p>
                © Implemented command parsing, handling, and and helped
                conceptualize high-level program architecture
              </p>
              <p>
                © Developed skills pertaining to frontend, backend, and
                cloud-based database integration with Google Firebase, as well
                as unit, end-to-end, and integration testing using Playwright
                and LLM-generated datasets
              </p>
            </ProjectCard>
            <ProjectCard
              image="/assets/BakeryBreakdownSequenceMini.gif"
              title="Bakery Breakdown"
            >
              <p>
                © Engineered a game engine with Java and JavaFX for use in
                multiple 2D game projects, supporting sprite-based graphics,
                collisions, tilemaps, window resizing, enemy AI decisionmaking,
                and customizable UI elements
              </p>
              <p>
                © Developed an interactive, time-based cooking simulation by
                applying custom game engine functionality
              </p>
              <p className="SeeMore">
                <a
                  href="https://browncsci1950n.github.io/videos/CSCI1950N_Fall2025_FinalProjects.mp4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ~ See Demo ~
                </a>
              </p>
            </ProjectCard>
            <ProjectCard image="/assets/mip.png" title="mipmages">
              <p>
                © Implemented tangent-space normal mapping, realtime depth-based
                fog, and instanced rendering in C++ with OpenGL
              </p>
              <iframe
                width="560"
                height="315"
                src="https://www.youtube.com/embed/zPgt44rmHqQ?si=rD4W2hSm0HSAfbqY&amp;start=10"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
              <p className="SeeMore">
                <a
                  href="https://youtu.be/zPgt44rmHqQ?si=bFbc8IfAPY8xFVgB&t=10"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ~ See Demo ~
                </a>
              </p>
            </ProjectCard>
            <ProjectCard
              image="/assets/LilyPadParkSequence.gif"
              title="LilyPad Park"
            >
              <p>
                © Conceptualized, designed, illustrated, and implemented an
                original 2D game world with a project partner in Godot
              </p>
              <p>
                © Created NPC dialogue and quest systems, menus, text boxes, and
                UI
              </p>
              <div className="ItchEmbed">
                <iframe frameBorder="0" src="https://itch.io/embed/3877804">
                  <a href="https://eliotgeer.itch.io/lilypad-park">
                    LilyPad Park by Eliot Geer
                  </a>
                </iframe>
              </div>
              <p className="SeeMore">
                <a
                  href="https://eliotgeer.itch.io/lilypad-park"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ~ Play Demo ~
                </a>
              </p>
            </ProjectCard>
          </div>
        </NineBox>
        <NineBox id="research-marketing">
          <h1 className="Title">2D Design</h1>
          <div className="ProjectList">
            <ProjectCard
              image="/assets/MITMH.PNG"
              title="MIT Mystery Hunt (2027)"
            >
              <p>
                © Developed posters and event assets in Maya, Photoshop, Adobe
                Illustrator, Aseprite, and Autodesk Sketchbook
              </p>
              <img
                className="DetailImage"
                src="/assets/MITMHPosterQR.png"
                alt="MIT Mystery Hunt"
              />
              <p>© Promotional poster for MIT campus display</p>
              <p>© Created in Autodesk Sketchbook</p>
              <p className="SeeMore">
                <a
                  href="https://mitmh2027.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ~ Event Site ~
                </a>
              </p>
              <p className="SeeMore">
                <a
                  href="https://en.wikipedia.org/wiki/MIT_Mystery_Hunt"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ~ Event Background ~
                </a>
              </p>
            </ProjectCard>
            <ProjectCard
              image="/assets/MITMH.PNG"
              title="MIT Mystery Heist (2025)"
            >
              <img
                className="DetailImage"
                src="/assets/MysteryHeist.JPG"
                alt="MIT Mystery Hunt"
              />
              <p>
                © Promotional logos, designs, and assets for MIT Mystery Hunt
                2025
              </p>
              <p>© Created in Autodesk Sketchbook</p>
              <p className="SeeMore">
                <a
                  href="https://mitmysteryheist.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ~ Event Site ~
                </a>
              </p>
              <p className="SeeMore">
                <a
                  href="https://en.wikipedia.org/wiki/MIT_Mystery_Hunt"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ~ Event Background ~
                </a>
              </p>
            </ProjectCard>
            <ProjectCard
              image="/assets/musicalforum.jpeg"
              title="Brown Musical Forum"
            >
              <img
                className="DetailImage"
                src="/assets/Company.PNG"
                alt="Brown Musical Forum"
              />
              <p>© Promotional assets for Brown Musical Forum</p>
              <p>© Created in Adobe Illustrator and Autodesk Sketchbook</p>
            </ProjectCard>
          </div>
        </NineBox>
        <NineBox id="animation-film">
          <h1 className="Title">Animation + Film</h1>
          <div className="ProjectList">
            <ProjectCard
              image="/assets/EscapeARTistsSequence.gif"
              title="Escape ARTists"
            >
              <div className="VideoEmbed">
                <iframe
                  src="https://youtube.com/embed/m8iRvxH66Ck"
                  title="Escape ARTists"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <p>
                © Collaboratively planned and produced an over 5-minute 3D
                animation short film Modeled, shaded, and lit a complex 3D
                museum scene in Autodesk Maya and edited the film in Adobe
                Premiere Pro
              </p>
            </ProjectCard>
            <ProjectCard
              image="/assets/DIRTYCOMPUTERSequence.gif"
              title="DIRTY COMPUTER"
            >
              <div className="VideoEmbed">
                <iframe
                  src="https://www.youtube.com/embed/mQ6FieaCeRE"
                  title="DIRTY COMPUTER"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <p>
                © Created for MCM 0750G: Sonic Visions: The Art of Music Video
                Making as an editing study
              </p>
              <p>© Edited in Premiere Pro</p>
            </ProjectCard>
            <ProjectCard
              image="/assets/ZombieboySequence.gif"
              title="Zombieboy"
            >
              <div className="VideoEmbed">
                <iframe
                  src="https://youtube.com/embed/auWuIrwUrZU"
                  title="Zombieboy (Pixel Animation)"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <p>
                © Created for MCM 0750G: Sonic Visions: The Art of Music Video
                Making as an animation study
              </p>
              <p>© Animated in Aseprite and edited in Premiere Pro</p>
            </ProjectCard>
          </div>
        </NineBox>
      </div>
    </>
  );
}
