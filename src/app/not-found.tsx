import { Button } from "@/components/ui/Button";
import { Emblem } from "@/components/ui/Emblem";

export default function NotFound() {
  return (
    <main
      id="main"
      className="flex min-h-[80vh] flex-col items-center justify-center px-5 py-32 text-center"
    >
      <Emblem className="h-14 w-14" />
      <p className="mt-8 font-display text-[0.68rem] tracking-[0.32em] uppercase text-gold">
        404
      </p>
      <h1 className="mt-4 font-display text-4xl text-cream">This chamber is empty.</h1>
      <p className="mt-4 max-w-md text-sm text-mist">
        The page you asked for is not in the House. Return to the hall, or open the menu.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Button href="/">Return to the House</Button>
        <Button href="/menu" variant="ghost">
          View Menu
        </Button>
      </div>
    </main>
  );
}
