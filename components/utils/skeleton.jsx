import React from 'react';

const Skeleton = ({ className = '', variant = 'default', width = 'auto', height = 'auto' }) => {
  const baseClasses = 'animate-pulse rounded-md bg-gray-200';
  
  let variantClasses = '';
  switch (variant) {
    case 'circle':
      variantClasses = 'rounded-full';
      break;
    case 'rectangle':
      variantClasses = 'rounded-md';
      break;
    case 'text':
      variantClasses = 'rounded-md h-4';
      break;
    case 'avatar':
      variantClasses = 'rounded-full';
      break;
    case 'button':
      variantClasses = 'rounded-md h-10';
      break;
    default:
      variantClasses = '';
  }

  const style = {
    width: width !== 'auto' ? width : undefined,
    height: height !== 'auto' ? height : undefined,
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses} ${className}`}
      style={style}
      aria-hidden="true"
    />
  );
};

export default Skeleton;