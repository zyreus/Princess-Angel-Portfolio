import HeroSection from '../components/home/HeroSection'
import HomeSections from '../components/home/HomeSections'

function Home() {
  return (
    <div className="pb-6 pt-2 md:pb-8 md:pt-3">
      <HeroSection />
      <HomeSections />
    </div>
  )
}

export default Home
