import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#09090B] px-6 text-[#F4F4F5]">
      <div className="max-w-md rounded-lg border border-white/[0.08] bg-[#111114] p-8 text-center">
        <div className="mono-label text-[#71717A]">HTTP 404</div>
        <h1 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#F4F4F5]">
          Route not found
        </h1>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          The requested path does not exist on this portfolio.
        </p>
        <a
          href="/"
          className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-zinc-100 px-5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white"
        >
          Return to Portfolio
        </a>
      </div>
    </div>
  );
};

export default NotFound;
