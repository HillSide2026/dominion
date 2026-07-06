import Link from 'next/link';
import { FlowSignalLogo } from '@/components/brand/flowsignal-logo';

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-[100dvh]">
      <div className="max-w-md space-y-8 p-4 text-center">
        <div className="flex justify-center">
          <FlowSignalLogo lockup imageClassName="w-44" />
        </div>
        <h1 className="text-4xl font-semibold text-brand-ink">
          Page Not Found
        </h1>
        <p className="text-base text-brand-text">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>
        <Link
          href="/"
          className="mx-auto flex max-w-48 justify-center rounded-md border border-brand-border bg-white px-4 py-2 text-sm font-medium text-brand-text shadow-sm hover:bg-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-secondary focus:ring-offset-2"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
