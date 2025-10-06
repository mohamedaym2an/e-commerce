import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-8">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-4">
          {/* اسم الموقع */}
          <div className="text-center md:text-left">
            <span className="font-bold text-lg">Route</span>
            <p className="text-sm text-gray-500">© {new Date().getFullYear()} Root. All rights reserved.</p>
          </div>

          {/* أيقونات السوشيال (روابط تجريبية #) */}
          <div className="flex items-center gap-3">
            <a href="#" aria-label="Facebook" className="p-2 rounded-full hover:bg-gray-100 transition">
              {/* Facebook */}
              <svg className="w-5 h-5 text-gray-700" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07C1.86 17.06 5.86 21.13 10.63 21.95v-6.95H8.3v-2.98h2.33V9.8c0-2.3 1.37-3.57 3.47-3.57.99 0 2.03.18 2.03.18v2.23h-1.14c-1.12 0-1.47.7-1.47 1.42v1.69h2.5l-.4 2.98h-2.1v6.95C18.14 21.13 22 17.06 22 12.07z" />
              </svg>
            </a>

            

            <a href="#" aria-label="Instagram" className="p-2 rounded-full hover:bg-gray-100 transition">
              {/* Instagram */}
              <svg className="w-5 h-5 text-gray-700" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2c1.65 0 3 1.35 3 3v10c0 1.65-1.35 3-3 3H7c-1.65 0-3-1.35-3-3V7c0-1.65 1.35-3 3-3h10zM12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9zm0 2a2.5 2.5 0 11.001 5.001A2.5 2.5 0 0112 9.5zM17.5 6a.75.75 0 100 1.5A.75.75 0 0017.5 6z"/>
              </svg>
            </a>

            <a href="#" aria-label="LinkedIn" className="p-2 rounded-full hover:bg-gray-100 transition">
              {/* LinkedIn */}
              <svg className="w-5 h-5 text-gray-700" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.94 8.5H4.38V20h2.56V8.5zM5.66 6.97c-.82 0-1.36-.56-1.36-1.26 0-.72.56-1.27 1.4-1.27.84 0 1.36.55 1.36 1.27 0 .7-.52 1.26-1.4 1.26zM20 20h-2.56v-5.6c0-1.33-.48-2.24-1.68-2.24-.92 0-1.47.62-1.71 1.22-.09.22-.11.53-.11.85V20H10.4s.03-9.84 0-10.84h2.56v1.54c.34-.53.95-1.28 2.3-1.28 1.68 0 2.95 1.1 2.95 3.46V20z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
