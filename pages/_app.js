import Script from 'next/script'

export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" />

    </>
  )
}