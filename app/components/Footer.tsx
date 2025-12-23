export default function Footer() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@shop.example.com";
  const startYear = 2025;
  const currentYear = new Date().getFullYear();
  const yearDisplay = currentYear === startYear ? `${startYear}` : `${startYear} - ${currentYear}`;

  return (
    <footer className="w-full px-6 py-8">
      <div className="max-w-6xl mx-auto glass rounded-3xl px-6 md:px-8 py-8">
        {/* Desktop: 3 columns, Mobile: stacked */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4">
          {/* Left: Get in touch - Hidden on mobile */}
          <div className="hidden md:block text-left">
            <h3 className="text-sm text-gray-900">Get in touch</h3>
            <a
              href={`mailto:${contactEmail}`}
              className="text-xl font-medium text-lime-600 hover:text-lime-700 transition-colors duration-200 inline-flex items-center gap-1"
            >
              {contactEmail}
            </a>
          </div>

          {/* Center: Copyright - Hidden on mobile, shown on desktop */}
          <div className="hidden md:flex text-center flex-col justify-center">
            <p className="text-sm text-gray-600">
              © {yearDisplay} All rights reserved.
            </p>
          </div>

          {/* Right: Version & Created by - Full width on mobile */}
          <div className="text-center md:text-right col-span-1">
            <div className="flex items-center justify-center md:justify-end space-x-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
              <p className="text-sm text-gray-700">
                Built with ❤️ by <span className="font-bold text-xl text-lime-600 font-[family-name:var(--font-dancing-script)]">Vinod Mali</span>
              </p>
            </div>

            {/* Mobile: Copyright and Version in same line */}
            <div className="md:hidden flex items-center justify-center gap-2 text-xs text-gray-400">
              <span>© {yearDisplay}</span>
              <span>•</span>
              <span>v2.0.1</span>
            </div>

            {/* Desktop: Version only */}
            <p className="hidden md:block text-xs text-gray-400">v2.0.1</p>
          </div>
        </div>
      </div>
    </footer>
  );
}