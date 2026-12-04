import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsStrip from './components/StatsStrip'
import FeatureSection, { Underlined } from './components/FeatureSection'
import Pricing from './components/Pricing'
import Sponsors from './components/Sponsors'
import Apps from './components/Apps'
import Testimonials from './components/Testimonials'
import Faq from './components/Faq'
import Cta from './components/Cta'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import {
  NotesVisual,
  CollabVisual,
  ExtensionVisual,
  CustomiseVisual,
  DevicesVisual,
  DataVisual,
} from './components/Visuals'

/**
 * Whitepace — SaaS landing page.
 * Coded from the free Figma Community file "Whitepace — SaaS Landing Page"
 * by Al Razi Siam (CC BY 4.0):
 * https://www.figma.com/community/file/1156860863353724933/whitepace-saas-landing-page
 */
export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />

        {/* v2 addition, not in the Figma file: stats strip right after Hero. */}
        <StatsStrip />

        <FeatureSection
          id="features"
          title={
            <>
              <Underlined>Project</Underlined> Management
            </>
          }
          copy="Images, videos, PDFs and audio files are supported. Create math expressions and diagrams directly from the app. Take photos with the mobile app and save them to a note."
          ctaLabel="Get started with Project Management"
          visual={<NotesVisual />}
        />

        <FeatureSection
          title={
            <>
              Work <Underlined>together</Underlined>
            </>
          }
          copy="With whitepace, share your notes with your colleagues and collaborate them. You can also publish a note to the internet and share the URLs with others."
          ctaLabel="Get started with Work together"
          visual={<CollabVisual />}
          flip
        />

        <FeatureSection
          title={
            <>
              Use as <Underlined>Extension</Underlined>
            </>
          }
          copy="Use the web clipper extension, available on Chrome and Firefox, to save web pages or take screenshots as notes."
          ctaLabel="Get started with the Whitepace extension"
          visual={<ExtensionVisual />}
          interactiveVisual
          dark
        />

        <FeatureSection
          id="solutions"
          title={
            <>
              Customise it to <Underlined>Your Needs</Underlined>
            </>
          }
          copy="Customise the app with plugins, custom themes and multiple text editors (Rich Text or Markdown). Or create your own scripts and plugins using the Extension API."
          ctaLabel="Get started customising Whitepace"
          visual={<CustomiseVisual />}
          interactiveVisual
          flip
        />

        <Pricing />

        <FeatureSection
          title={
            <>
              Your work, <Underlined>everywhere</Underlined> you are.
            </>
          }
          copy="Access your notes from your computer, phone or tablet by synchronising with various services, including whitepace, Dropbox and OneDrive. The app is available on Windows, macOS, Linux, Android and iOS. A terminal app is also available!"
          cta="Try Whitepace free"
          ctaLabel="Try Whitepace free — your work, everywhere you are"
          visual={<DevicesVisual />}
          dark
        />

        <FeatureSection
          title={
            <>
              100% <Underlined>your data</Underlined>
            </>
          }
          copy="The app is open source and your notes are saved to an open format, so you'll always have access to them. Uses End-To-End Encryption (E2EE) to secure your notes and ensure no-one but yourself can access them."
          ctaLabel="Get started with Whitepace"
          visual={<DataVisual />}
          flip
        />

        <Sponsors />
        <Apps />
        <Testimonials />

        {/* v2 addition, not in the Figma file: FAQ just before the final CTA. */}
        <Faq />

        <Cta />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
