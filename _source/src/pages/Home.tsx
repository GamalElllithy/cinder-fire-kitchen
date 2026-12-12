import { Hero } from '../sections/Hero'
import { BrandIntro } from '../sections/BrandIntro'
import { SignatureDish } from '../sections/SignatureDish'
import { FireMethods } from '../sections/FireMethods'
import { MenuPreview } from '../sections/MenuPreview'
import { KineticBand } from '../sections/KineticBand'
import { Seasonal } from '../sections/Seasonal'
import { People } from '../sections/People'
import { TodaysFire } from '../sections/TodaysFire'
import { Space } from '../sections/Space'
import { ReservationCta } from '../sections/ReservationCta'

export default function Home() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <SignatureDish />
      <FireMethods />
      <KineticBand />
      <MenuPreview />
      <Seasonal />
      <People />
      <TodaysFire />
      <Space />
      <ReservationCta />
    </>
  )
}
