import React from 'react';
import BannerVideo from './BannerVideo';

export default function PageBanner({ children }) {
  return (
    <div className="page-banner">
      <BannerVideo />
      <div className="page-banner-content container">
        {children}
      </div>
    </div>
  );
}
