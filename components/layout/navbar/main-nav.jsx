import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { NiagaLinksModernLogo } from '@/components/utils/niagalinks-logo';

const SiteHeader = () => {
  return (
    <>
      <div className="flex mx-4 gap-2">
        <Link href="/" className="items-center space-x-2 md:flex">
          <NiagaLinksModernLogo size="medium" className="hover:opacity-90 transition-opacity" />
        </Link>
      </div>
    </>
  );
};

export default SiteHeader;
