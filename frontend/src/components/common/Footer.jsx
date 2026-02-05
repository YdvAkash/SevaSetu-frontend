export default function Footer() {
  return (
    <footer className="p-6 text-center bg-transparent">
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-slate-400 text-sm">
        
        {/* Copyright */}
        <p>
          © {new Date().getFullYear()} Digital India – Smart Village Initiative
        </p>

        {/* Separator */}
        <div className="hidden md:block w-1 h-1 bg-slate-300 rounded-full"></div>

        {/* Links */}
        <div className="flex items-center gap-6">
          <a
            href="#"
            className="hover:text-primary transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="hover:text-primary transition-colors"
          >
            Help Desk
          </a>
          <a
            href="#"
            className="hover:text-primary transition-colors"
          >
            System Status
          </a>
        </div>
      </div>
    </footer>
  );
}
