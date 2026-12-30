import { SiteFooter } from '@/react/components/site/SiteFooter'
import { HOME } from '@/lib/pages/home'

export default function Footer() {
  return (
    <div className="bg-foot pt-10"><SiteFooter legal={HOME.footer.legal} links={HOME.footer.links} /></div>
  )
}
