import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-surface-container-low dark:bg-surface-dim full-width rounded-t-3xl flat no shadows grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop py-section-padding max-w-container-max mx-auto mt-20">
      <div className="col-span-1 md:col-span-1">
        <div className="font-display-xl text-headline-sm text-primary dark:text-inverse-primary mb-4">
          DignityGifts
        </div>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6">
          © 2024 DignityGifts. All rights reserved.
        </p>
      </div>
      <div className="col-span-1 md:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8">
        <div>
          <h4 className="font-headline-sm text-headline-sm text-on-surface mb-4">روابط سريعة</h4>
          <ul className="space-y-3 font-body-md text-body-md">
            <li><a className="text-on-surface-variant dark:text-on-surface-variant/70 hover:text-primary dark:hover:text-inverse-primary transition-colors" href="#">Privacy Policy</a></li>
            <li><a className="text-on-surface-variant dark:text-on-surface-variant/70 hover:text-primary dark:hover:text-inverse-primary transition-colors" href="#">Terms of Service</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline-sm text-headline-sm text-on-surface mb-4">التطوع</h4>
          <ul className="space-y-3 font-body-md text-body-md">
            <li><a className="text-on-surface-variant dark:text-on-surface-variant/70 hover:text-primary dark:hover:text-inverse-primary transition-colors" href="#">Volunteer Portal</a></li>
            <li><a className="text-on-surface-variant dark:text-on-surface-variant/70 hover:text-primary dark:hover:text-inverse-primary transition-colors" href="#">Careers</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline-sm text-headline-sm text-on-surface mb-4">تواصل معنا</h4>
          <ul className="space-y-3 font-body-md text-body-md">
            <li><a className="text-on-surface-variant dark:text-on-surface-variant/70 hover:text-primary dark:hover:text-inverse-primary transition-colors" href="#">Contact Us</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
