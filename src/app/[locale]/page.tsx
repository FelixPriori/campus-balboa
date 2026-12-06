import Main from '@/app/_layout/main'
import { getHomePage, getPageMetaDataByPageSlug } from '@/app/_lib/api'
import { buildPageMetaData } from '@/app/_assets/data/buildPageMetaData'
import LanguageSwitcher from '@/app/_components/LanguageSwitcher'
import CampusLogo from '@/app/_assets/svgs/campus-logo'
import { Locale, SITE_URL } from '@/i18n'
import { getDictionary } from '@/app/dictionaries'
import sectionsRenderer, { Hero } from '../_sections'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { draftMode } from 'next/headers'
import { buildOrganizationSchema, buildWebSiteSchema } from './schemas'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props) {
  const locale = (await params).locale as Locale
  const { isEnabled: preview } = await draftMode()
  const [metaData, dict] = await Promise.all([
    getPageMetaDataByPageSlug(locale, locale, preview),
    getDictionary(locale),
  ])
  const page = metaData?.items?.[0]?.pageMetaData

  if (page) {
    return {
      title: page.title,
      description: page.description,
      alternates: {
        canonical: `${SITE_URL}/${locale}`,
        languages: {
          fr: `${SITE_URL}/fr`,
          en: `${SITE_URL}/en`,
          'x-default': `${SITE_URL}/fr`,
        },
      },
      openGraph: {
        type: 'website',
        siteName: 'Campus Balboa',
        images: page.image?.url
          ? [
              {
                url: page.image.url,
                alt: page.image.title ?? '',
                width: page.image.width ?? undefined,
                height: page.image.height ?? undefined,
              },
            ]
          : [],
        title: page.title,
        url: `${SITE_URL}/${locale}`,
        locale: locale === 'fr' ? 'fr_CA' : 'en_CA',
        description: page.description,
      },
    }
  }

  return buildPageMetaData({ locale, dictionary: dict })
}

export default async function Home({ params }: Props) {
  const locale = (await params).locale as Locale
  const { isEnabled: preview } = await draftMode()
  const [pageData, dict] = await Promise.all([
    getHomePage(locale, locale, preview),
    getDictionary(locale),
  ])

  if (!pageData?.sectionsCollection) {
    return notFound()
  }

  return (
    <div className="landing">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildOrganizationSchema(locale)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildWebSiteSchema()) }}
      />
      <nav className="app-nav" aria-label={dict.Navigation.mainAriaLabel}>
        <Link href={`/${locale}`} aria-label={dict.Navigation.homeAriaLabel}>
          <CampusLogo />
        </Link>
        <a href="#main-content" className="skip-link">
          {dict.Navigation.skipToMain}
        </a>
        <LanguageSwitcher locale={locale} />
      </nav>
      <Hero {...pageData?.hero} />
      <Main>
        {pageData?.sectionsCollection?.items
          .filter((s): s is NonNullable<typeof s> => s !== null)
          .map(async (s) => await sectionsRenderer(s, locale, preview))}
      </Main>
    </div>
  )
}
