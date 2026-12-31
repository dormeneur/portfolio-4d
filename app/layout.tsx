import type { Metadata } from 'next'
import { Chakra_Petch, IBM_Plex_Sans } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { BackgroundCube } from '@/components/background-cube'
import { SITE_URL } from '@/lib/constants'
import './globals.css'

// drawn by a Bangkok foundry: chamfered corners that match the cube, and real
// Thai glyphs for the scramble effect
const display = Chakra_Petch({
  subsets: ['latin', 'thai'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
})
const body = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Aditya Bharti | Software Developer',
    template: '%s',
  },
  description: 'Computer Science student specializing in AI Systems, Mobile Development, and Blockchain. Open to internships and collaborations.',
  keywords: ['Aditya Bharti', 'Software Developer', 'Flutter', 'AI', 'Blockchain', 'Portfolio'],
  authors: [{ name: 'Aditya Bharti' }],
  // served from public/ — app/icon.png would compile to a dynamic route Pages can't run
  icons: { icon: '/icon.png' },
  openGraph: {
    title: 'Aditya Bharti | Software Developer',
    description: 'Computer Science student specializing in AI Systems, Mobile Development, and Blockchain.',
    type: 'website',
    images: ['/hero.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-background antialiased flex flex-col" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange={false}
        >
          <BackgroundCube />
          <Navbar />
          <main className="page-transition flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
