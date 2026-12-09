import { Copyright } from "lucide-react";
import { FaFacebook, FaInstagram, FaEnvelope, FaPhone } from "react-icons/fa";
import { Link } from "react-router-dom";

const Listitem = ({
  icon: Icon,
  children,
}: {
  icon: React.ElementType;
  children: React.ReactNode;
}) => (
  <li className="flex min-w-0 max-w-full items-start gap-2 sm:items-center">
    <Icon className="mt-1 h-4 w-4 flex-shrink-0 sm:mt-0" />
    <span className="min-w-0 break-words">{children}</span>
  </li>
);

function Footer() {
  const getYear = new Date().getFullYear();
  return (
    <footer className="relative w-full overflow-x-hidden bg-[url('/images/footer-bg.jpg')] bg-cover bg-bottom py-10 sm:py-12">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/60"
      ></div>

      <div className="relative z-10 mx-auto w-full max-w-7xl space-y-8 px-4 sm:space-y-10 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center py-2">
          <h3 className="break-words text-center text-4xl font-bold leading-tight text-gray-300/50 sm:text-6xl md:text-8xl lg:text-9xl">
            Regina Nostra
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div className="flex min-w-0 flex-col items-center space-y-3 md:items-start">
            <img
              src="/images/logo.png"
              alt="Regina Nostra Logo"
              className="h-28 w-auto max-w-full object-contain sm:h-32"
            />
            <h2 className="text-center text-lg font-bold text-gray-100 md:text-left">
              Inspirando Excellentiam
            </h2>
          </div>

          <div className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-8 font-medium text-gray-100 lg:grid-cols-3 lg:gap-8">
            <div>
              <ul className="space-y-3">
                <li>
                  <Link to="/about">About</Link>
                </li>
                <li>
                  <Link to="/academics">Academics</Link>
                </li>
                <li>
                  <Link to="/admission">Admission</Link>
                </li>
                <li>
                  <Link to="/gallery">Gallery</Link>
                </li>
                <li>
                  <Link to="/pay-fees">Pay School Fees</Link>
                </li>
              </ul>
            </div>

            <div>
              <ul className="space-y-3">
                <li>
                  <Link to="/privacy-policy">Privacy Policy</Link>
                </li>
                <li>
                  <Link to="/terms">Terms of Use</Link>
                </li>
                <li>
                  <Link to="/faq">FAQ</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
                <li>
                  <Link to="/login">Login</Link>
                </li>
              </ul>
            </div>

            <div>
              <ul className="col-span-2 flex min-w-0 flex-col items-start space-y-3 lg:col-span-1">
                <Listitem icon={FaInstagram}>
                  reginanostraschools
                </Listitem>
                <Listitem icon={FaFacebook}>
                  Regina Nostra
                </Listitem>
                <Listitem icon={FaEnvelope}>
                  reginanostraschools@gmail.com
                </Listitem>
                <Listitem icon={FaPhone}>
                  07039265542, 09157736602
                </Listitem>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-5">
          <ul className="flex flex-col items-center gap-3 text-center text-sm font-medium text-gray-100 sm:flex-row sm:flex-wrap sm:justify-center md:justify-end">
            <li className="flex max-w-full items-center justify-center gap-1">
              <Copyright className="h-5 w-5 flex-shrink-0" />
              <span>{getYear} Regina Nostra Schools. All rights reserved</span>
            </li>
            <li>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms">Terms of Use</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
