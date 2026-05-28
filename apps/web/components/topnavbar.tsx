'use client';

export default function TopNavbar() {
  return (
    <header className="sticky top-0 z-50 w-full" style={{ background: 'rgba(255, 255, 255, 0.7)', backdropFilter: 'blur(8px)' }}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center gap-10">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 no-underline">
          <div className="flex w-8 h-8 justify-center items-center rounded-lg" style={{ backgroundColor: 'var(--color-primary)' }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10.833 8.33333V2.5L3.33301 11.6667H9.16634V17.5L16.6663 8.33333H10.833V8.33333" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <span className="block text-xl font-bold leading-tight" style={{ color: 'var(--color-primary)' }}>FocusBee</span>
            <div className="text-xs font-medium leading-tight text-gray-400">Learn. Focus. Grow.</div>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex gap-8 items-center flex-1 justify-center">
          <a href="#features" className="text-sm font-medium transition-colors hover:text-blue-500" style={{ color: '#4B5563' }}>Features</a>
          <a href="#how-it-works" className="text-sm font-medium transition-colors hover:text-blue-500" style={{ color: '#4B5563' }}>How It Works</a>
          <a href="#pricing" className="text-sm font-medium transition-colors hover:text-blue-500" style={{ color: '#4B5563' }}>Pricing</a>
          <div className="flex items-center gap-1 text-sm font-medium cursor-pointer transition-colors hover:text-blue-500" style={{ color: '#4B5563' }}>
            <span>Resources</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M12.6673 6L8.00065 10.6667L3.33398 6" stroke="#4B5563" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </nav>

        {/* Right Actions */}
        <div className="flex gap-10 items-center">
          <a href="/login" className="text-sm font-medium transition-colors hover:text-blue-500" style={{ color: '#4B5563' }}>Log in</a>
          <a href="/signup" className="px-5 py-2 text-sm font-semibold text-white rounded-full transition-opacity hover:opacity-90" style={{ backgroundColor: 'var(--color-primary)' }}>Start Free</a>
        </div>
      </div>
    </header>
  );
}
