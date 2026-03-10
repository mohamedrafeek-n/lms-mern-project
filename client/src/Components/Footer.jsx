import React from "react";
import { BsFacebook, BsInstagram, BsLinkedin, BsTwitter } from "react-icons/bs";

export default function Footer() {
  const curDate = new Date();
  const year = curDate.getFullYear();
  return (
    <footer className="py-12 md:px-16 px-3 bg-slate-100 dark:bg-gray-900 flex md:flex-row flex-col md:justify-between justify-center items-center gap-4">
      <span className="md:text-xl  text-lg font-[600] text-gray-700 dark:text-white">
        Rafi LMS {year} | All Right Reserved
      </span>
     <div className="flex gap-5 items-center">

  {/* Email */}
  <a
    href="mailto:mohamedrafeek00319@gmail.com"
    className="md:text-3xl text-xl text-gray-900 dark:text-slate-50 hover:text-gray-500"
  >
    📧
  </a>

  {/* Contact */}
  <a
    href="tel:+916384584674"
    className="md:text-3xl text-xl text-gray-900 dark:text-slate-50 hover:text-gray-500"
  >
    📞
  </a>

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/mohamed-rafeek-n-023200322"
    target="_blank"
    className="md:text-3xl text-xl text-gray-900 dark:text-slate-50 hover:text-gray-500"
  >
    <BsLinkedin />
  </a>

  {/* Location */}
  <a
    href="https://maps.google.com/?q=Tamil+Nadu+India"
    target="_blank"
    className="md:text-3xl text-xl text-gray-900 dark:text-slate-50 hover:text-gray-500"
  >
    📍
  </a>

</div>
    </footer>
  );
}
