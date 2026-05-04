export default function Footer() {
  return (
    <footer className="border-t border-black/10 py-8">
      <div className="mx-auto max-w-6xl px-6 text-center text-sm text-foreground/50">
        &copy; {new Date().getFullYear()} Databiqs. All rights reserved.
      </div>
    </footer>
  );
}
