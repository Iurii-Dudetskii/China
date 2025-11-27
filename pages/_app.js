// 1. Импортируем useEffect из React
import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "@/styles/global.scss";
import Head from "next/head";
import { Toaster } from "react-hot-toast";

export default function App({ Component, pageProps }) {
  // 2. Добавляем хук useEffect
  useEffect(() => {
    // 3. Внутри него импортируем JS-бандл Bootstrap
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <>
      <Head>
        <title>Ama ama</title>
        <meta
          name="viewport"
          content="width=device-width, minimum-scale=1.0, maximum-scale=1.0"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:wght@200..1000&display=swap"
          rel="stylesheet"
        />
      </Head>
      <Toaster containerStyle={{ zIndex: 999999 }} />
      <Component {...pageProps} />
    </>
  );
}
