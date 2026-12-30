import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100svh-7rem)] w-full items-center justify-center px-4">
      <div className="flex w-full max-w-md flex-col items-center justify-center gap-4 rounded-2xl border border-border/50 bg-background/40 px-6 py-10 text-center shadow-md shadow-black/5 backdrop-blur-xl backdrop-saturate-150">
        <p className="font-mono text-sm text-muted-foreground">404</p>
        <h1 className="text-2xl font-bold">Page not found</h1>
        <p className="text-sm text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Button asChild>
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    </div>
  );
}
