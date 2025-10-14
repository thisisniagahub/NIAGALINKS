import {useRouter} from 'next/router';
import Preview from '../shared/profile-preview/preview';
import PreviewBtn from '../shared/profile-preview/preview-btn';
import Navbar from './navbar/navbar';
import ErrorBoundary from '../shared/ErrorBoundary';

const Layout = ({children}) => {
  const router = useRouter();

  return (
    <ErrorBoundary>
      <section className="fixed overflow-hidden">
        <Navbar showName={false} isHomePage={false} />
        <main className="bg-[#F9FAFB] flex flex-row h-screen z-0 ">
          {children}
          {router.pathname != '/admin/analytics' && (
            <div className="hidden lg:my-auto lg:block lg:basis-2/5 pl-4">
              <Preview />
            </div>
          )}

          <PreviewBtn />
        </main>
      </section>
    </ErrorBoundary>
  );
};

export default Layout;
