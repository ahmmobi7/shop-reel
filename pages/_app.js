export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <script async src="//www.instagram.com/embed.js"></script>
      <script async src="https://www.tiktok.com/embed.js"></script>
    </>
  )
}