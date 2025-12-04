import Hero from '@/components/Hero'
import AboutContent from '@/components/AboutContent'
import ServicesContent from '@/components/ServicesContent'
import AdvantagesContent from '@/components/AdvantagesContent'
import ContactContent from '@/components/ContactContent'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <AboutContent />
      <ServicesContent />
      <AdvantagesContent />
      <ContactContent />
    </div>
  )
}

