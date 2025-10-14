import React from 'react';
import TemplateRemixer from '@/components/templates/TemplateRemixer';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import useCurrentUser from '@/hooks/useCurrentUser';

/**
 * Template Remixer Page
 * Browse and customize templates for any business type
 */
const TemplatesPage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { data: currentUser } = useCurrentUser();

  // Redirect to login if not authenticated
  React.useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login?from=/templates');
    }
  }, [status, router]);

  const handleApplyTemplate = (templateData) => {
    // Redirect to admin after applying template
    router.push('/admin');
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading templates...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Template Remixer | NIAGALINKS</title>
        <meta 
          name="description" 
          content="Choose from 20+ professional templates for your business. Fully customizable and ready to use." 
        />
      </Head>
      
      <TemplateRemixer 
        currentUser={currentUser}
        onApplyTemplate={handleApplyTemplate}
      />
    </>
  );
};

export default TemplatesPage;
