import { Link } from 'react-router-dom';
import { ConvergeLogo } from '../components/Icons';

export default function ComingSoonPage({ title, description, stepLabel }) {
  return (
    <div className="bg-swiss-grid flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center text-[#09090b]">
      <div className="max-w-md rounded-3xl border border-zinc-200 bg-white p-8 shadow-[0_20px_50px_rgba(9,9,11,0.08)]">
        <div className="mx-auto flex justify-center">
          <ConvergeLogo className="h-12 w-12" />
        </div>
        <span className="font-mono-meta mt-5 inline-block rounded-full border border-[#0052ff]/25 bg-[#0052ff]/10 px-3 py-1 text-[11px] font-semibold text-[#0052ff]">
          {stepLabel}
        </span>
        <h1 className="font-display mt-4 text-2xl font-extrabold">{title}</h1>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">{description}</p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center justify-center rounded-xl bg-[#0052ff] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0040cc]"
        >
          Back to Landing Page
        </Link>
      </div>
    </div>
  );
}
