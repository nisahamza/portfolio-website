'use client'
import { useRouter } from "next/navigation"
import { TypeAnimation } from 'react-type-animation';
import { BiArrowToBottom } from "react-icons/bi";
import Button from '@/components/ui/button.component';

export default function Hero() {
  const router = useRouter();
  return (
    <section id="hero" className="flex min-h-screen bg-porto-secondary">
      <img
        src="/abstract_1.svg"
        className="absolute top-0 md:left-0 h-50  w-auto z-0 pointer-events-none"
      />
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-4 w-full">
        <div className="flex flex-col gap-2 md:m-25 m-2">
          <p className="text-3xl font-bold">Hi!, I&apos;m</p>
          <h1 className="text-3xl font-bold text-porto-primary">Femilia Zahrotun Nisa</h1>
          <div className="flex flex-row gap-3"> 
            <span className="h-8 w-1 bg-porto-primary"></span>
            <TypeAnimation
              sequence={[
                'Software Developer',
                1000,
                'Passionate About Front-End',
                1000,
                'Web Development Enthusiast',
                1000
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-3xl"
            />
          </div>

          <p className="w-115 text-justify">
            A Software Engineering graduate passionate about
            creating intuitive, responsive, and user-friendly web interfaces.
            Committed to continuous growth, exploring emerging technologies,
            and delivering well-crafted solutions.
          </p>

          <div className="flex flex-row gap-2">
            <Button
              type="button"
              variant="primary"
              prefix={<BiArrowToBottom size={25} />}
            >
              <a href="/CV - Femilia Zahrotun Nisa.pdf" download={"/CV - Femilia Zahrotun Nisa.pdf"}>
                Download CV
              </a>
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => router.push("#Contact")}
            >
              Contact Me
            </Button>
          </div>
        </div>
        <img 
            src="/images/profile.png" 
            alt="profile Picture"
            className="h-85 md:h-100 w-fit rounded-full items-center right-50"
          />
      </div>
    </section>
  )
}