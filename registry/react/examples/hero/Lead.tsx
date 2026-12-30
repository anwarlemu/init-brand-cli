import { Hero } from '@/react/components/site/Hero'
import { SiteHeader } from '@/react/components/site/SiteHeader'
import { HOME } from '@/lib/pages/home'

export default function Lead() {
  return (
    <Hero title={HOME.hero.title} text={HOME.hero.text} actions={HOME.hero.actions}><SiteHeader ground="clear" /></Hero>
  )
}
