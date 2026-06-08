"use client";

import { ContainerScroll } from "@/src/components/ui/Hero";
import { Button } from "@/src/components/ui/button";
import { ArrowRight } from "lucide-react";
import Text3 from "@/src/components/ui/typography/Text3";
import { Text2 } from "@/src/components/ui/typography/Text2";
import Example from "@/src/components/motion/SlideUp";
import TapButton from "@/src/components/motion/TapButton";
import { HoverLift } from "@/src/components/motion/HoverLift";
import { SpotlightCard } from "@/src/components/motion/SpotlightCard";

export default function Page() {
  return (
    <>
      <section className="flex flex-col items-center gap-5 text-center">
        <div className="flex gap-3">
          <p>
            400,000+ <span className="text-sm text-gray-400">USERS</span>
          </p>
          <p>
            500,000+ <span className="text-sm text-gray-400">ANALYSES</span>
          </p>
        </div>
        <div>
          <h1 className="font-serif text-[28px]">
            Your Hair. Managed. Maintained. Quickly.
          </h1>
        </div>
        <Text2>
          Analyze your type 4 hair across 100+ metrics, get a personalized plan,
          and track your progress over time.
        </Text2>
        <div className="flex flex-col gap-5 pt-5">
          <Button className="scale-125 rounded-full p-5">
            Start Your Journey <ArrowRight />
          </Button>

          <Button variant="secondary">See how it works</Button>
        </div>
        <Text3>For those serious about self-improvement.</Text3>
        <video
          src="videos/Drake - Janice STFU.mp4"
          autoPlay
          muted
          playsInline
          className="rounded-2xl"
        />
      </section>
      <section className="flex flex-col items-center gap-5 text-center">
        <p>Commitment pays off</p>
        <h2>See What's Possible</h2>
        <p>2.5 years of real commitment, every step tracked.</p>
        <div className="flex">
          <div className="flex flex-col">
            <p>Insert image slideshow</p>
            <p>insert slider</p>
            <Button variant="secondary">Before</Button>
            <Button variant="secondary">After</Button>
          </div>
          <div className="flex-col">
            <div>
              <p>5.1 - 7.42</p>
              <p>Overall facial score over 2.5 years</p>
            </div>
            <div>
              <p>Just the beginning</p>
              <p className="text-gray-500">Month 0 - 8</p>
            </div>
            <div>
              <p>
                The people who get results aren't gifted — they're committed.
              </p>
              <p className="text-gray-500">
                They track every change, follow the data, and stay the course.
                FaceIQ Labs gives them the system to do it — and the clarity to
                never waste effort.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
