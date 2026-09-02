import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, AlertCircle } from "lucide-react";

export const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404: Page not found for route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="text-center max-w-md space-y-4">
        <div className="inline-flex p-4 rounded-full bg-destructive/10 text-destructive mb-2">
          <AlertCircle className="h-10 w-10" />
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight">404</h1>
        <h2 className="text-xl font-semibold">Page Not Found</h2>
        <p className="text-sm text-muted-foreground">
          Sorry, the page at <code className="bg-muted px-1.5 py-0.5 rounded text-xs">{location.pathname}</code> could not be found.
        </p>
        <div className="pt-2">
          <Button asChild className="gap-2">
            <Link to="/">
              <Home className="h-4 w-4" />
              Return to Dashboard
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;

