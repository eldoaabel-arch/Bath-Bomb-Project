import Navbar from '@/app/components/Navbar';
import Hero from '@/app/components/Hero';
import MaterialsTable from '@/app/components/MaterialsTable';
import PropertiesGrid from '@/app/components/PropertiesGrid';
import ChemistrySection from '@/app/components/ChemistrySection';
import LabelDisclaimer from '@/app/components/LabelDisclaimer';
import Footer from '@/app/components/Footer';

export default function Home() {
  return (
    <main style={{ backgroundColor: 'var(--green-deep)' }}>
      <Navbar />
      <Hero />
      <MaterialsTable />
      <PropertiesGrid />
      <ChemistrySection />
      <LabelDisclaimer />
      <Footer />
    </main>
  );
}