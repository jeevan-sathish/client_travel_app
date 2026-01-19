import {
  Instagram,
  Facebook,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-4">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">
            PSN Travels
          </h2>
          <p className="text-sm text-gray-400">
            PSN Travels helps you explore the world with comfort,
            safety, and unforgettable experiences. Your journey
            begins with us.
          </p>
        </div>

        {/* QUICK LINKS */}
        {/* <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Packages</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div> */}

        {/* CONTACT INFO */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Contact Us
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <MapPin size={16} />
              Bengaluru, India
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} />
              +91 6363933909
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} />
               pabhi63639@gmail.com
            </li>
          </ul>
        </div>

        {/* SOCIAL MEDIA */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Follow Us
          </h3>
          <div className="flex gap-4">
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-indigo-600 transition"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-indigo-600 transition"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-indigo-600 transition"
            >
              <Twitter size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-800 text-center py-4 text-sm">
        © {new Date().getFullYear()} PSN Travels. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
