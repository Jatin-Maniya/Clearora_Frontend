export const metadata = {
  title: "PlayKovo Verification | Clearora Cleaning Service",
  description: "Site ownership verification page for Clearora.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PlayKovoVerifyPage() {
  return (
    <div className="bg-clearora-bg min-h-[60vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full bg-white rounded-2xl border border-neutral-gray/15 p-8 shadow-sm text-center space-y-4">
        <h1 className="font-display font-bold text-2xl text-primary-navy">
          PlayKovo Site Verification
        </h1>
        <p className="text-sm text-neutral-gray">
          Verification code for clearora-frontend.vercel.app:
        </p>
        <p className="font-mono text-sm text-primary-navy bg-clearora-bg border border-neutral-gray/15 rounded-lg px-4 py-3 break-all select-all">
          playkovo-verification=7d6a9d5c78a348a1b52217d0d80856d4
        </p>
      </div>
    </div>
  );
}
