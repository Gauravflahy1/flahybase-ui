import dynamic from 'next/dynamic';
import AppFooter from '@/components/Footer';

const NavigationBar = dynamic(() => import('@/components/mainNavigationBar'), {
  ssr: false,
});

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-white font-futura">
      <header className="!h-[70px] w-full bg-white shadow-sm">
        <NavigationBar />
      </header>

      <main className="flex-grow bg-white border-b">
        {children}
      </main>

      <footer className="bg-white">
        <AppFooter />
      </footer>
    </div>
  );
};

export default Layout;
