"use client";

import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { Section } from "@/components/section";
import { Footer } from "@/components/footer";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <Section className="pt-16 pb-8 lg:pt-20 lg:pb-12">
        <div className="text-center space-y-6 relative z-10">
          <div className="flex justify-center mb-6 h-48 sm:h-56 md:h-64 lg:h-80 overflow-hidden p-4">
            <img
              src="/assets/logo-stack.svg"
              alt="Ethereum House logo"
              className="w-auto h-full object-contain transition-transform hover:scale-105"
            />
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter">
            Work for Ethereum in Buenos Aires
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Open, community-run space for contributors and teams.
          </p>
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-muted text-base font-medium">
            Opening October 2025
          </div>
          <div className="pt-4">
            <Button
              size="lg"
              asChild
              className="group focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:bg-primary/90 transition-all duration-300 shadow-md hover:shadow-lg rounded-full px-8 py-3 text-lg font-semibold"
            >
              <a
                href="https://tally.so/r/wkpOLd"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                Participate
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>
        </div>
      </Section>

      {/* Section Separator */}
      <div className="relative h-56 sm:h-72 md:h-96 lg:h-[40rem] overflow-hidden">
        <div className="flex items-center justify-center pointer-events-none h-full">
          <img
            src="/assets/hero-key-background.svg"
            className="w-[60rem] h-[60rem] lg:w-[80rem] lg:h-[80rem] object-cover opacity-60"
            alt="Decorative key background"
          />
        </div>
      </div>

      {/* About Section */}
      <div className="bg-muted/20 py-6 transition-opacity duration-500 opacity-0 [animation:fadeIn_1s_ease-in-out_forwards]">
        <Section id="about" className="space-y-6 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-center">
            About
          </h2>
          <div className="prose prose-invert mx-auto">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ethereum House Buenos Aires is a community-run co-working and
              event space for people contributing to Ethereum.
            </p>
          </div>
          <div className="space-y-3 max-w-md mx-auto">
            {[
              { label: "Where", value: "Buenos Aires, Argentina" },
              { label: "When", value: "October - November 2025" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-muted-foreground text-base"
              >
                <img
                  src="/assets/eth-diamond-purple.svg"
                  alt="bullet point"
                  className="w-4 h-4"
                />
                <strong>{item.label}:</strong> {item.value}
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* Themes Section */}
      <Section
        id="themes"
        className="py-6 transition-opacity duration-500 opacity-0 [animation:fadeIn_1s_ease-in-out_forwards_0.2s]"
      >
        <div className="space-y-6 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-center">
            Themes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              "Protocol Research",
              "Core Development",
              "Layer 2 Solutions",
              "DeFi Innovation",
              "Developer Tooling",
              "Community Building",
            ].map((theme, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-muted-foreground text-base p-3 rounded-lg bg-background/50 hover:bg-muted/50 transition-colors"
              >
                <img
                  src="/assets/eth-diamond-purple.svg"
                  alt="bullet point"
                  className="w-4 h-4"
                />
                {theme}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* The Space Section */}
      <div className="bg-muted/20 py-6 transition-opacity duration-500 opacity-0 [animation:fadeIn_1s_ease-in-out_forwards_0.4s]">
        <Section id="space" className="space-y-6 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-center">
            The Space
          </h2>
          <div className="space-y-3">
            {[
              "High-speed internet and reliable power",
              "Dedicated workstations and meeting rooms",
              "Event space for talks and workshops",
              "Kitchen and common areas",
              "24/7 access for residents",
            ].map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-muted-foreground text-base p-3 rounded-lg bg-background/50 hover:bg-muted/50 transition-colors"
              >
                <img
                  src="/assets/eth-diamond-purple.svg"
                  alt="bullet point"
                  className="w-4 h-4"
                />
                {feature}
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* Code of Conduct Section */}
      <div className="bg-muted/20 py-6 transition-opacity duration-500 opacity-0 [animation:fadeIn_1s_ease-in-out_forwards_0.6s]">
        <Section id="code-of-conduct" className="space-y-6 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-center">
            Code of Conduct
          </h2>
          <div className="prose prose-invert mx-auto space-y-6">
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-muted-foreground text-base">
                <img
                  src="/assets/eth-diamond-purple.svg"
                  alt="bullet point"
                  className="w-4 h-4 mt-1.5"
                />
                <p>
                  We are committed to providing a welcoming, inclusive, and
                  harassment-free environment for everyone, regardless of
                  gender, sexual orientation, disability, physical appearance,
                  body size, race, or religion.
                </p>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground text-base">
                <img
                  src="/assets/eth-diamond-purple.svg"
                  alt="bullet point"
                  className="w-4 h-4 mt-1.5"
                />
                <p>
                  We expect all participants to respect privacy, maintain
                  professional conduct, and uphold the values of the Ethereum
                  community.
                </p>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground text-base">
                <img
                  src="/assets/eth-diamond-purple.svg"
                  alt="bullet point"
                  className="w-4 h-4 mt-1.5"
                />
                <p>
                  Harassment, discrimination, or disruptive behavior will not be
                  tolerated.
                </p>
              </li>
            </ul>
          </div>
        </Section>
      </div>

      {/* Contact Section */}
      <Section
        id="contact"
        className="py-6 transition-opacity duration-500 opacity-0 [animation:fadeIn_1s_ease-in-out_forwards_0.8s]"
      >
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">
            Connect
          </h2>
          <div className="flex justify-center items-center gap-6">
            <a
              href="mailto:ethereumargentina@gmail.com"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-sm p-3 bg-background/50 hover:bg-muted/50"
              aria-label="Email"
            >
              <Mail className="w-8 h-8" />
            </a>
            <a
              href="https://x.com/EtherArgentina"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-sm p-3 bg-background/50 hover:bg-muted/50"
              aria-label="X (Twitter)"
            >
              <img src="/assets/x.png" className="w-8 h-8" alt="X logo" />
            </a>
            <a
              href="https://t.me/ethereumargentina"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-sm p-3 bg-background/50 hover:bg-muted/50"
              aria-label="Telegram"
            >
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
            </a>
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
