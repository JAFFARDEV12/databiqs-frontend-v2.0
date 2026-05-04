import Button from "@/components/Button";

export default function HeroSection() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <h1 className="max-w-2xl text-5xl font-bold tracking-tight">
        Welcome to <span className="underline decoration-wavy">Databiqs</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-foreground/60">
        A modern Next.js starter with Tailwind CSS. Replace this section with
        your own content.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Button>Get Started</Button>
        <Button variant="outline">Learn More</Button>
      </div>
    </section>
  );
}
