import GiftBoxBuilder from '@/components/GiftBoxBuilder';
import SectionHeading from '@/components/SectionHeading';

export default function BuildABox() {
  return (
    <div className="container-x py-10">
      <SectionHeading
        eyebrow="Custom gift boxes"
        title={<>Build Your Kerala Box</>}
        subtitle="Pick a size, fill it with your favourite Kerala snacks and sweets, choose an occasion and add a note. We’ll wrap it like it’s from home."
      />
      <div className="mt-10">
        <GiftBoxBuilder />
      </div>
    </div>
  );
}
