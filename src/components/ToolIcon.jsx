import React, { useState } from 'react';
import { getToolDomain, CATEGORY_ICONS } from '../utils/domainUtils';
import { BRAND_SVGS, getToolColorTheme } from '../utils/brandIcons';

export default function ToolIcon({ name = '', category = 'Productivity', url = '', icon = '', size = 'md', className = '' }) {
  const [loadStage, setLoadStage] = useState(0); // 0: unavatar, 1: duckduckgo, 2: brand SVG/monogram

  const cleanName = name.toLowerCase().trim();
  const domain = getToolDomain(name, url);

  const sizeClasses = {
    sm: 'w-8 h-8 rounded-lg p-1',
    md: 'w-12 h-12 rounded-xl p-1.5',
    lg: 'w-16 h-16 rounded-2xl p-2',
    xl: 'w-20 h-20 rounded-2xl p-2.5'
  };

  const imgSizes = {
    sm: 'w-6 h-6',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
    xl: 'w-15 h-15'
  };

  const currentContainer = sizeClasses[size] || sizeClasses.md;
  const currentImgSize = imgSizes[size] || imgSizes.md;

  // Derive stylized initials if fallback is reached
  const words = name.replace(/[^a-zA-Z0-9\s]/g, '').split(/\s+/).filter(Boolean);
  const initials = words.length > 1 
    ? (words[0][0] + words[1][0]).toUpperCase() 
    : (name.substring(0, 2) || 'AI').toUpperCase();

  const colorTheme = getToolColorTheme(name, category);
  const categoryConfig = CATEGORY_ICONS[category] || CATEGORY_ICONS['Productivity'];
  const IconComponent = categoryConfig.icon;

  // If explicit icon passed or at stage 0/1
  let imgSrc = '';
  if (icon && !icon.includes('google.com')) {
    imgSrc = icon;
  } else if (loadStage === 0) {
    imgSrc = `https://unavatar.io/${domain}`;
  } else if (loadStage === 1) {
    imgSrc = `https://icons.duckduckgo.com/ip3/${domain}.ico`;
  }

  const handleImageError = () => {
    setLoadStage(prev => prev + 1);
  };

  // If stage 2 or higher (failed network images), show dedicated brand SVG or stylized brand badge
  if (loadStage >= 2 || !imgSrc) {
    if (BRAND_SVGS[cleanName]) {
      return (
        <div className={`${currentContainer} shrink-0 select-none ${className}`}>
          {BRAND_SVGS[cleanName]}
        </div>
      );
    }

    return (
      <div className={`${currentContainer} bg-gradient-to-br ${colorTheme} border shadow-md flex items-center justify-center font-black tracking-tight shrink-0 select-none relative overflow-hidden group-hover:scale-105 transition-transform ${className}`}>
        <IconComponent className="w-full h-full absolute opacity-20 transform -rotate-12 scale-125 pointer-events-none" />
        <span className="relative z-10 font-extrabold text-white drop-shadow-md">
          {initials}
        </span>
      </div>
    );
  }

  return (
    <div className={`${currentContainer} bg-[#11111d] border border-white/15 shadow-md flex items-center justify-center shrink-0 relative overflow-hidden group-hover:border-violet-500/50 transition-all ${className}`}>
      <img
        src={imgSrc}
        alt={`${name} icon`}
        className={`${currentImgSize} object-contain rounded-lg transition-transform group-hover:scale-110`}
        loading="lazy"
        onError={handleImageError}
      />
    </div>
  );
}
