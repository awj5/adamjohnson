import { SquareArrowOutUpRight, Mail } from "lucide-react";
import adam from "./assets/adam.jpg";
import gitHub from "./assets/github.svg";
import linkedIn from "./assets/linkedin.svg";
import instagram from "./assets/instagram.svg";

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="flex max-w-4xl flex-col items-center gap-8 px-6 py-16 md:flex-row md:items-start">
        <img src={adam} className="w-64 shrink-0" alt="Portrait of Adam by Craig Redman" />

        <div className="flex flex-col gap-8 [&_strong]:font-semibold [&>p]:text-center md:[&>p]:text-left">
          <hgroup className="text-center md:text-left">
            <h1 className="text-4xl font-bold">Adam Johnson</h1>
            <h2 className="text-xl font-medium">Product Engineer</h2>
          </hgroup>

          <p>
            I&apos;m a Sydney-based product engineer with experience across agencies, big tech, and startups. I sit
            between design and engineering, shaping what gets built and why, then writing the code to ship it.
          </p>

          <p>
            I&apos;ve worked in-house at <strong>Apple</strong> and the <strong>Powerhouse Museum</strong>, and with
            clients across arts and culture, including <strong>Jeffrey Deitch</strong>, <strong>Doug Aitken</strong>,{" "}
            <strong>V Magazine</strong>, <strong>Craig &amp; Karl</strong> and <strong>Supreme</strong>.
          </p>

          <div className="flex flex-col gap-4 md:flex-row [&>*]:flex [&>*]:h-12 [&>*]:items-center [&>*]:justify-center [&>*]:gap-2 [&>*]:rounded-full [&>*]:bg-black [&>*]:px-5 [&>*]:text-white [&>*]:transition-opacity [&>*]:duration-300 [&>*]:ease-in-out [&>*]:hover:opacity-50 [&>*]:focus:opacity-50 [&>*]:active:opacity-25 md:[&>*]:h-10 md:[&>*]:w-fit">
            <a href="https://www.behance.net/adamwjohnson5" target="_blank" rel="noopener noreferrer">
              View some of my work <SquareArrowOutUpRight size={20} />
            </a>

            <button
              type="button"
              onClick={() => {
                const user = ["a", "d", "a", "m"].join("");
                const domain = ["adamjohnson", "org"].join(".");
                window.location.href = `mailto:${user}@${domain}`;
              }}
            >
              Email me <Mail size={20} />
            </button>
          </div>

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

          <p className="text-sm text-neutral-400">Portrait by Craig Redman</p>
        </div>
      </div>
    </main>
  );
}

export default App;
