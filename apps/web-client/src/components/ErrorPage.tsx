import { useRouteError, isRouteErrorResponse, useNavigate } from "react-router-dom";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { Background } from "./Background";
import { GlassCard } from "./ui/GlassCard";
import { Button } from "./ui/Button";

interface ErrorPageProps {
  error?: Error;
  resetErrorBoundary?: () => void;
}

export const ErrorPage = ({ error: propError, resetErrorBoundary }: ErrorPageProps) => {
  const routeError = useRouteError();
  const navigate = useNavigate();

  // Determine the error source (Router vs Global Boundary)
  let errorMessage = "An unexpected error occurred.";
  let errorDetails = "";
  let is404 = false;

  if (isRouteErrorResponse(routeError)) {
    // It's a Router Error (404, 401, 503 from loaders)
    if (routeError.status === 404) {
      errorMessage = "Page Not Found";
      errorDetails = "The ledger page you are looking for does not exist.";
      is404 = true;
    } else {
      errorMessage = routeError.statusText;
      errorDetails = routeError.data?.message || "Route validation failed.";
    }
  } else if (propError) {
    // It's a React Crash
    errorMessage = "System Malfunction";
    errorDetails = propError.message;
  } else if (routeError instanceof Error) {
    // Generic JS Error caught by Router
    errorMessage = "Application Crash";
    errorDetails = routeError.message;
  }

  const handleRetry = () => {
    if (resetErrorBoundary) {
      resetErrorBoundary();
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 text-white overflow-hidden">
      <Background />
      
      <GlassCard className="max-w-lg w-full text-center p-10 border-red-500/20 shadow-[0_0_50px_rgba(239,68,68,0.1)]">
        <div className="mb-6 flex justify-center">
          <div className="p-4 bg-red-500/10 rounded-full border border-red-500/20">
            <AlertTriangle size={48} className="text-red-400" />
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-2 text-white">{errorMessage}</h1>
        <p className="text-gray-400 mb-8">{errorDetails}</p>

        {/* Developer Logs (Only visible in Dev Mode) */}
        {import.meta.env.DEV && !is404 && (
          <div className="mb-8 p-4 bg-black/40 rounded-lg text-left overflow-auto max-h-40 border border-white/5">
            <p className="text-xs font-mono text-red-300">
              {propError?.stack || (routeError as Error)?.stack || "No stack trace available."}
            </p>
          </div>
        )}

        <div className="flex gap-4 justify-center">
          <Button onClick={() => navigate("/")} variant="ghost">
            <Home className="mr-2 h-4 w-4" /> Go Home
          </Button>
          
          {!is404 && (
            <Button onClick={handleRetry} variant="neon" className="border-red-500/50 hover:bg-red-500/20 hover:border-red-500">
              <RefreshCw className="mr-2 h-4 w-4" /> Try Again
            </Button>
          )}
        </div>
      </GlassCard>
    </div>
  );
};