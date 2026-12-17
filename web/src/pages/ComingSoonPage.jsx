import { Link } from 'react-router-dom';
import { ConvergeLogo } from '../components/Icons';

export default function ComingSoonPage({ title, description, stepLabel }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#07070b] px-4 text-center text-[#f5f3ee]">
      <div className="glass-panel max-w-md rounded-3xl p-8">
        <div className="mx-auto flex justify-center">
          <ConvergeLogo className="h-12 w-12" />
        </div>
        <span className="font-mono-meta mt-5 inline-block rounded-full border border-[#ff5a36]/30 bg-[#ff5a36]/10 px-3 py-1 text-[11px] font-medium text-[#ff8a65]">
          {stepLabel}
        </span>
        <h1 className="font-display mt-4 text-2xl font-bold">{title}</h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#9b9ba6]">{description}</p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center justify-center rounded-xl bg-[#ff5a36] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#ff6d4d]"
        >
          Back to Landing Page
        </Link>
      </div>
    </div>
  );
}
