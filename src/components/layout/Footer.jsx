import React from 'react';
import { Image } from '../ui';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p className="footer-text">BY</p>
      <Image
        src="/images/chata-logo.svg"
        alt="Chata Logo"
        className="footer-logo"
        placeholder="Chata"
      />
    </footer>
  );
};

export default Footer;
