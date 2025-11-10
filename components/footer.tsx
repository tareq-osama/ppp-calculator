import { PppExplainer } from "./ppp-explainer";

export function Footer() {
  return (
    <footer className="border-t mt-12">
      <div className="container mx-auto px-4 py-8">
        <PppExplainer />
        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} PPP Calculator. Built with Next.js & shadcn/ui.
          </p>
        </div>
      </div>
    </footer>
  );
}

