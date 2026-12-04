import "@styles/global.css";
import Header from "@/components/Header";
import Container from "@/components/Container";
export default function App({Component, pageProps}) {
  return (
    <>
      <Header />
      <Container>
        <Component {...pageProps} />
      </Container>
    </>
  );
}
