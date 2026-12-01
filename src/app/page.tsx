import { Hero } from "@/components/home/Hero";
import { BrandTrust } from "@/components/home/BrandTrust";
import { Categories } from "@/components/home/Categories";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Solutions } from "@/components/home/Solutions";
import { WhyKapssn } from "@/components/home/WhyKapssn";
import { Services } from "@/components/home/Services";
import { MadeInIndia } from "@/components/home/MadeInIndia";
import { EnquiryCta } from "@/components/home/EnquiryCta";
import { ConsultationCta } from "@/components/home/ConsultationCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandTrust />
      <Categories />
      <FeaturedProducts />
      <Solutions />
      <WhyKapssn />
      <Services />
      <MadeInIndia />
      <EnquiryCta />
      <ConsultationCta />
    </>
  );
}
