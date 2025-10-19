import React from 'react'

 const Footer = () => {
  return (
    <div>
      <footer className="footer footer-horizontal footer-center bg-slate-900 text-gray-300  p-10 border-t border-gray-700 shadow-lg dark:bg-slate-900 dark:text:white">
        {/* Navigation Links */}
        <nav className="grid grid-flow-col gap-6 text-sm md:text-base font-medium">
          <a className="link link-hover hover:text-blue-400 transition-colors duration-300">About Us</a>
          <a className="link link-hover hover:text-blue-400 transition-colors duration-300">Contact</a>
          <a className="link link-hover hover:text-blue-400 transition-colors duration-300">Jobs</a>
          <a className="link link-hover hover:text-blue-400 transition-colors duration-300">Press Kit</a>
        </nav>

        {/* Social Media Icons */}
        <nav className="mt-6">
          <div className="grid grid-flow-col gap-6">
            {/* Twitter */}
            <a href="#" target="_blank" rel="noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 fill-current hover:fill-blue-500 transition-all duration-300 hover:scale-110" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045C7.628 8.383 3.999 6.423 1.57 3.444c-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
              </svg>
            </a>

            {/* WhatsApp */}
            <a href="https://wa.me/yourwhatsapplink" target="_blank" rel="noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-6 h-6 hover:fill-green-500 transition-all duration-300 hover:scale-110" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12a11.9 11.9 0 0 0 1.641 6L0 24l6.249-1.625A11.978 11.978 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.96 9.96 0 0 1-5.088-1.385l-.364-.216-3.707.963.992-3.62-.236-.374A9.96 9.96 0 0 1 2 12c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm4.9-7.1c-.27-.136-1.6-.789-1.848-.878-.247-.09-.427-.136-.607.136s-.698.878-.855 1.058c-.157.18-.315.202-.585.067-.27-.136-1.14-.419-2.172-1.337-.803-.716-1.345-1.6-1.502-1.87-.157-.27-.017-.416.12-.551.124-.123.27-.315.404-.472.136-.157.18-.27.27-.45.09-.18.045-.337-.022-.473-.068-.136-.607-1.46-.832-2.002-.218-.524-.44-.452-.607-.46l-.518-.009c-.18 0-.472.067-.72.337s-.945.924-.945 2.253c0 1.329.967 2.614 1.102 2.794.136.18 1.9 2.899 4.606 4.067.644.278 1.145.445 1.535.57.644.205 1.23.176 1.694.107.517-.077 1.6-.653 1.826-1.283.225-.63.225-1.17.157-1.283-.067-.112-.247-.18-.517-.315z" />
              </svg>
            </a>

            {/* Instagram */}
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-6 h-6 hover:fill-pink-500 transition-all duration-300 hover:scale-110" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.336 3.608 1.31.975.975 1.248 2.242 1.31 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.335 2.633-1.31 3.608-.975.975-2.242 1.248-3.608 1.31-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.335-3.608-1.31-.975-.975-1.248-2.242-1.31-3.608C2.175 15.747 2.163 15.367 2.163 12s.012-3.584.07-4.85c.062-1.366.335-2.633 1.31-3.608.975-.975 2.242-1.248 3.608-1.31C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.012 7.052.07 5.775.127 4.578.4 3.608 1.37c-.97.97-1.243 2.167-1.3 3.444C2.012 6.094 2 6.504 2 9.763v4.474c0 3.26.012 3.67.07 4.949.057 1.277.33 2.474 1.3 3.444.97.97 2.167 1.243 3.444 1.3 1.28.058 1.689.07 4.949.07s3.67-.012 4.949-.07c1.277-.057 2.474-.33 3.444-1.3.97-.97 1.243-2.167 1.3-3.444.058-1.279.07-1.689.07-4.949V9.763c0-3.259-.012-3.669-.07-4.949-.057-1.277-.33-2.474-1.3-3.444-.97-.97-2.167-1.243-3.444-1.3C15.67.012 15.26 0 12 0zM12 5.838a6.162 6.162 0 1 0 6.162 6.162A6.162 6.162 0 0 0 12 5.838zm0 10.162a4 4 0 1 1 4-4 4.004 4.004 0 0 1-4 4zm6.406-11.845a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-6 h-6 hover:fill-blue-600 transition-all duration-300 hover:scale-110" viewBox="0 0 24 24">
                <path d="M20.447 20.452H17.21v-5.569c0-1.328-.026-3.037-1.852-3.037-1.853 0-2.136 1.447-2.136 2.942v5.664h-3.233V9h3.104v1.561h.045c.433-.818 1.492-1.683 3.07-1.683 3.282 0 3.886 2.16 3.886 4.971v6.603zM5.337 7.433a1.875 1.875 0 1 1 0-3.75 1.875 1.875 0 0 1 0 3.75zM6.812 20.452H3.861V9h2.951v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.225.792 24 1.771 24h20.451C23.205 24 24 23.225 24 22.271V1.729C24 .774 23.205 0 22.225 0z" />
              </svg>
            </a>
          </div>
        </nav>

        {/* Copyright */}
        <aside className="mt-6 text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()} — All rights reserved by{' '}
            <span className="text-blue-400 font-semibold">MR Technology Pvt Ltd</span>
          </p>
        </aside>
      </footer>
    </div>
  )
}
 export default Footer