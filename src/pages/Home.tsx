import { Seo, schoolJsonLd } from '../components/common/Seo'
import { Hero } from '../components/sections/home/Hero'
import { Welcome } from '../components/sections/home/Welcome'
import { WhyChoose } from '../components/sections/home/WhyChoose'
import { AcademicsOverview } from '../components/sections/home/AcademicsOverview'
import { FacilitiesPreview } from '../components/sections/home/FacilitiesPreview'
import { BeyondAcademics } from '../components/sections/home/BeyondAcademics'
import { PrincipalMessage } from '../components/sections/home/PrincipalMessage'
import { AdmissionsCta } from '../components/sections/home/AdmissionsCta'
import { NewsPreview } from '../components/sections/home/NewsPreview'
import { GalleryPreview } from '../components/sections/home/GalleryPreview'
import { Testimonials } from '../components/sections/home/Testimonials'
import { FinalCta } from '../components/sections/home/FinalCta'
import { school } from '../data/school'

const jsonLd = [schoolJsonLd()]

export default function Home() {
  return (
    <>
      <Seo
        description={`${school.name} is a CBSE school in ${school.city}, ${school.state}, nurturing curious minds, strong values and all-round development. Explore academics, campus life and admissions.`}
        jsonLd={jsonLd}
      />
      <Hero />
      <Welcome />
      <WhyChoose />
      <AcademicsOverview />
      <FacilitiesPreview />
      <BeyondAcademics />
      <PrincipalMessage />
      <AdmissionsCta />
      <NewsPreview />
      <GalleryPreview />
      <Testimonials />
      <FinalCta />
    </>
  )
}
