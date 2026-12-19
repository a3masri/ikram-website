import HeroSection from '@/components/hero/HeroSection';

export default function Page() {
  return (
    <main>
      <HeroSection locale="ar" theme="dark" primaryHref="/signup" secondaryHref="#how-it-works" />
    </main>
  );
}
