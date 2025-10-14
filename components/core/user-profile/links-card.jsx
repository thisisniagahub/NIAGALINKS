import Image from 'next/image';
import { useState } from 'react';

const LinkCard = (props) => {
  const isTransparent = props.buttonStyle.includes('bg-transparent');
  const hasShadowProp = props.buttonStyle.includes('shadow');
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageErrored, setImageErrored] = useState(false);

  const style = {
    background: isTransparent ? 'transparent' : props.theme.secondary,
    display: props.archived ? 'none' : 'flex',
    border: `1.5px solid ${props.theme.neutral}`,
    boxShadow: hasShadowProp ? `5px 5px 0 0 ${props.theme.neutral}` : '',
  };

  return (
    <a
      href={props.url}
      onClick={props.registerClicks}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center ${props.buttonStyle} hover:scale-105 transition-all border mb-3 w-full sm:w-64 md:w-72 lg:w-96 xl:w-3/4 2xl:w-3/5 max-w-3xl lg:p-1 lg:mb-6`}
      style={style}
    >
      <div className="flex text-center w-full">
        <div className="w-10 h-10 relative">
          {props.image && !imageErrored ? (
            <>
              {!imageLoaded && (
                <div className="absolute inset-0 bg-gray-200 rounded-full animate-pulse" />
              )}
              <Image
                className={`rounded-full ${imageLoaded ? 'opacity-100' : 'opacity-0 absolute inset-0'}`}
                alt={props.title}
                src={props.image}
                width={40}
                height={40}
                onLoad={() => setImageLoaded(true)}
                onError={() => {
                  setImageLoaded(true);
                  setImageErrored(true);
                }}
                unoptimized // Next.js optimization sometimes conflicts with our loading patterns
              />
            </>
          ) : props.image && imageErrored ? (
            <div className="flex items-center justify-center w-full h-full bg-gray-200 rounded-full">
              <span className="text-xs text-gray-500">No Image</span>
            </div>
          ) : null}
        </div>
        <h2
          style={{ color: props.theme.accent }}
          className="text-[13px] flex justify-center items-center font-semibold w-full text-gray-700 -ml-10 lg:text-lg"
        >
          {props.title}
        </h2>
      </div>
    </a>
  );
};

export default LinkCard;
