import { gallery } from '@/content/home'
import { dresses, outdoorAlbum, studioAlbum } from '@/lib/images'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GalleryTabs } from './GalleryTabs'

export function Gallery() {
  return (
    <section id="album" className="bg-ivory py-18 lg:py-30">
      <div className="container-lux">
        <SectionHeading
          title={gallery.title}
          text={gallery.text}
          align="center"
          className="max-w-[44rem]"
        />
        <GalleryTabs studio={studioAlbum} outdoor={outdoorAlbum} dresses={dresses} />
      </div>
    </section>
  )
}
