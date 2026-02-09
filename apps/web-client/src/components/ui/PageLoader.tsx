import { Loader2 } from "lucide-react";

export const PageLoader = () => (
  <div className="flex h-[50vh] w-full items-center justify-center">
    <div className="flex flex-col items-center gap-4 text-gray-500">
      <Loader2 className="h-8 w-8 animate-spin text-neon-blue" />
      <p className="text-sm font-medium animate-pulse">Loading resources...</p>
    </div>
  </div>
);