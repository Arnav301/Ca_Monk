export const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="font-bold text-lg text-gray-900">CA MONK</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#tools"
              className="text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors"
            >
              Tools
            </a>
            <a
              href="#practice"
              className="text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors"
            >
              Practice
            </a>
            <a
              href="#events"
              className="text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors"
            >
              Events
            </a>
            <a
              href="#job-board"
              className="text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors"
            >
              Job Board
            </a>
            <a
              href="#points"
              className="text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors"
            >
              Points
            </a>
          </div>

          {/* Profile Button */}
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-2 px-6 rounded-lg transition-all shadow-md hover:shadow-lg">
            Profile
          </button>
        </div>
      </div>
    </nav>
  );
};
