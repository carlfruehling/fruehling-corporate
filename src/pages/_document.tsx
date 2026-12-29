import Document, { Html, Head, Main, NextScript } from "next/document";

export default class LandingDocument extends Document {
  render() {
    return (
      <Html lang="de-DE">
        <Head />
        <body className={this.props.__NEXT_DATA__.props.pageProps?.site}>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
