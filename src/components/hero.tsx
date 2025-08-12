import { Mail, Download, Linkedin, Github } from "lucide-react";
import profileImage from "@assets/image_1754993040178.png";
import { motion } from "framer-motion";
import resumeFile from "@/assets/Anant-Singh-Full-Stack.docx";




import React from "react";
import heroPic from "@/assets/image_1754993040178.png";

export default function HeroSection() {
  return (
    <section className="bg-[radial-gradient(70%_50%_at_80%_20%,_rgba(0,132,255,.06),_transparent_60%)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 md:pt-24 pb-12 md:pb-20">
        <header className="flex flex-col-reverse md:flex-row items-center gap-10">
          {/* Left */}
          <div className="w-full md:w-1/2">
            <p className="text-sm text-muted-foreground mb-3">Hi, I'm</p>

            <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-tight mb-4 text-foreground">
              <span className="bg-gradient-to-r from-[#2AA5FF] via-[#45C1FF] to-[#7BD5FF] bg-clip-text text-transparent">
                Anant
              </span>{" "}
              <span className="bg-gradient-to-r from-[#2AA5FF] via-[#45C1FF] to-[#7BD5FF] bg-clip-text text-transparent">
                Singh
              </span>
            </h1>

            <p className="text-lg text-muted-foreground mb-6">
              Full Stack Software Engineer 
            </p>

            <p className="text-[15px] leading-7 text-muted-foreground mb-8 max-w-xl">
              Results-driven Software Engineer with a Master’s in Electronics &
              Computer Engineering. Specialized in delivering scalable web
              applications, optimizing performance, and cloud infrastructure.
            </p>

            <div className="flex items-center gap-4">
             <a
      href="mailto:sanant0325@gmail.com?subject=Hello%20Anant&body=Hi%20Anant%2C%0A"
      className="group inline-flex items-center gap-3 rounded-[28px] px-6 py-3
                 bg-blue-600 text-white border border-blue-600
                 hover:bg-blue-700 transition"
    >
      <Mail size={18} aria-hidden />
      <span>Get In Touch</span>
    </a>
              {/* <a
                href="/Anant-Singh-Full-Stack.docx"
                download
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Download Resume
              </a> */}
              <a
                 href="/Anant-Singh-Resume.docx"   // change to .pdf if you prefer
                download
                  className="
                    group inline-flex items-center gap-3
                    rounded-[28px] px-6 py-3
                    border border-blue-500/80
                    bg-blue-50/40
                    text-blue-600 font-semibold
                    shadow-[inset_0_0_0_1px_rgba(59,130,246,0.15)]
                    transition
                    hover:bg-blue-50
                    hover:border-blue-500
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60
                  "
               >
              <Download
                size={20}
                className="transition group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              <span>Download Resume</span>
            </a>
            </div>
          </div>

              
              
            

          {/* Right – photo with gradient ring */}
          {/* Right – circular photo with gradient ring */}
{/* Right – circular photo with gradient ring */}
<motion.div
  className="relative flex items-center justify-center"
  animate={{ y: [0, -8, 0] }} // floating motion
  transition={{
    duration: 5,
    repeat: Infinity,
    ease: "easeInOut",
  }}
>
  {/* Gradient ring hugging the image */}
  <div className="rounded-full p-[6px] bg-gradient-to-br from-[#9AD9FF] to-[#67C6FF]">
    <img
      src={heroPic}
      alt="Anant Singh"
      className="block w-[360px] h-[360px] md:w-[420px] md:h-[420px] object-cover rounded-full"
    />
  </div>

  {/* Rotating outer glow */}
  <motion.div
    className="absolute -z-10 h-[170%] w-[170%] rounded-full blur-3xl opacity-40
               bg-[conic-gradient(from_0deg_at_50%_50%,_#C8E7FF_0deg,_#6EC8FF_140deg,_#C8E7FF_360deg)]"
    animate={{ rotate: 360 }}
    transition={{
      duration: 15, // slower spin
      repeat: Infinity,
      ease: "linear",
    }}
  />
</motion.div>




        </header>
      </div>
    </section>
  );
}
