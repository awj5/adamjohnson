import { SquareArrowOutUpRight } from "lucide-react";
import awj5 from "./assets/awj5.png";
import gitHub from "./assets/github.svg";
import linkedIn from "./assets/linkedin.svg";
import instagram from "./assets/instagram.svg";

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="flex max-w-4xl flex-col items-center gap-8 px-6 py-16 md:flex-row md:items-start">
        <img src={awj5} className="h-[250px] w-72 shrink-0" alt="Koala illustration" />

        <div className="flex flex-col gap-8 [&_strong]:font-semibold [&>p]:text-center md:[&>p]:text-left [&>p>a]:underline [&>p>a]:underline-offset-2">
          <hgroup className="text-center md:text-left">
            <h1 className="text-3xl font-bold">Adam Johnson</h1>
            <h2 className="text-xl font-medium">Product Engineer</h2>
          </hgroup>

          <p>I&apos;m a product engineer and founder with experience across agencies, big tech, and startups.</p>

          <p>
            I started{" "}
            <a
              href="https://www.behance.net/moodboard/214297837/Monolith-(2006-2016)"
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>Monolith</strong>
            </a>
            , a digital studio in NYC, where we built websites and apps for <strong>Adidas</strong>,{" "}
            <strong>Supreme</strong>, and <strong>Kanye West</strong>. After that, I spent six years at {" "}
            <strong>Apple</strong> across Software and Services, including as Product QA Manager for{" "}
            <strong>Apple Music</strong>, <strong>Apple TV</strong>, and the <strong>App Store</strong>.
          </p>

          <p>
            More recently, I led the Digital Product team at the <strong>Powerhouse Museum</strong> through a full
            rebrand and website rebuild, then joined <strong>Exceptional ALIEN</strong> as Head of Product and
            Technology.
          </p>

          <p>
            In 2024 I founded{" "}
            <a href="https://howswork.app/" target="_blank" rel="noopener noreferrer">
              <strong>HowsWork</strong>
            </a>
            , a B2B SaaS platform that gives employees a safe, anonymous way to speak up.
          </p>

          <a
            href="https://www.behance.net/adamwjohnson5"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-lg bg-black px-4 py-3 font-medium text-white transition-opacity duration-300 ease-in-out hover:opacity-50 focus:opacity-50 active:opacity-25 md:w-fit md:py-2"
          >
            View some of my work <SquareArrowOutUpRight size={20} />
          </a>

          <div className="flex justify-center gap-6 md:justify-start md:gap-5 [&_img]:size-6">
            <a href="https://github.com/awj5" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <img src={gitHub} alt="GitHub" />
            </a>

            <a
              href="https://www.linkedin.com/in/adamwjohnson5/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <img src={linkedIn} alt="LinkedIn" />
            </a>

            <a
              href="https://www.instagram.com/adamwjohnson5/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <img src={instagram} alt="Instagram" />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
