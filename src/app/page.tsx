import { Header } from '@/components/site/header';
import { Footer } from '@/components/site/footer';
import { HomeClient } from '@/components/site/home-client';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HomeClient />
      </main>
      <Footer />
    </>
  );
}
