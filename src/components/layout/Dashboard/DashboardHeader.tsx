export default function DashboardHeader() {
  return (
    <header className="bg-gray-800 text-white shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        <h1 className="text-lg font-semibold">Dashboard</h1>
        <nav className="space-x-4 text-sm">
          <a href="/dashboard" className="hover:text-gray-300">
            Home
          </a>
          <a href="/dashboard/settings" className="hover:text-gray-300">
            Settings
          </a>
          <a href="/" className="hover:text-gray-300">
            Go to Site
          </a>
        </nav>
      </div>
    </header>
  );
}
