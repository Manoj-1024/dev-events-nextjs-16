import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import LightRays from "../components/LightRays";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Manoj nextjs project",
  description: "Manoj goona work on nextjs project",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "min-h-screen",
        "antialiased",
        "font-sans",
      )}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <div className="absolute inset-0 top-0 z-[-1] min-h-screen">
          <LightRays
            raysOrigin="top-center"
            raysColor="#5dfeca"
            raysSpeed={0.5}
            lightSpread={0.9}
            rayLength={1.4}
            followMouse={true}
            mouseInfluence={0.1}
            noiseAmount={0}
            distortion={0}
            className="custom-rays"
            pulsating={false}
            fadeDistance={1}
            saturation={1}
          />
        </div>
        {children}
      </body>
    </html>
  );
}
