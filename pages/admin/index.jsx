import LinksEditor from '../../components/core/admin-panel/links-editor';
import Layout from '@/components/layout/Layout';
import useMediaQuery from '@/hooks/use-media-query';
import Head from 'next/head';
import AIChatWidget from '@/components/ai/AIChatWidget';
import ProfileAnalyzer from '@/components/ai/ProfileAnalyzer';

const Admin = () => {
  const { isMobile } = useMediaQuery();

  return (
    <>
      <Head>
        <title>Librelinks | Admin</title>
      </Head>
      <Layout>
        <div className="w-full lg:basis-3/5 pl-4 pr-4 border-r overflow-scroll">
          <div className="max-w-[640px] mx-auto mt-6 mb-4">
            <ProfileAnalyzer />
          </div>
          <LinksEditor />
          {isMobile && <div className="h-[40px] mb-24" />}
        </div>
        <AIChatWidget />
      </Layout>
    </>
  );
};

export default Admin;
