import React from 'react';
import Skeleton from './skeleton';

const ProfileSkeleton = () => {
  return (
    <div 
      className="h-[100vh] w-[100vw] flex items-center justify-center"
      style={{ background: '#FFFFFF' }} // Default light background
    >
      <div className="max-w-3xl w-full px-8 py-16">
        {/* Avatar skeleton */}
        <div className="flex justify-center mb-6">
          <Skeleton variant="circle" width={70} height={70} className="lg:w-[96px] lg:h-[96px]" />
        </div>
        
        {/* Name skeleton */}
        <div className="flex justify-center mb-4">
          <Skeleton variant="text" width={120} height={24} className="mb-2" />
        </div>
        
        {/* Bio skeleton */}
        <div className="flex justify-center mb-8">
          <Skeleton variant="text" width={200} height={20} />
        </div>
        
        {/* Social icons skeleton */}
        <div className="flex justify-center gap-4 mb-12">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} variant="circle" width={35} height={35} />
          ))}
        </div>
        
        {/* Links skeleton */}
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex justify-center">
              <Skeleton variant="button" width="100%" height={50} className="max-w-md" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileSkeleton;