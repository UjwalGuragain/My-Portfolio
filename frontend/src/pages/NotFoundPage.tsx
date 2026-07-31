import { Seo } from "../components/Seo";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-4xl items-center justify-center px-4 py-16 text-center">
      <Seo title="Page Not Found | Ujwal Guragain" description="The page you requested was not found." noIndex canonical="https://ujwalguragain.com.np" />
      <div className="space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-300">404</p>
        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">Page not found</h1>
        <p className="mx-auto max-w-xl text-slate-300">The page you requested does not exist. Return to the home page to continue exploring the portfolio.</p>
        <Link to="/" className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white">Go home</Link>
      </div>
    </div>
  );
}
