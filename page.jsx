import fs from "fs";
import path from "path";
import Header from "../(components)/Header";
import Footer from "../(components)/Footer";
import ClientTransition from "../(components)/ClientTransition";
import Cart from "./Cart";
export default function Page() {
  const lang = "ar";
  const t = JSON.parse(fs.readFileSync(path.join(process.cwd(), "i18n", `${lang}.json`), "utf8"));
  return (<>
    <Header t={t} lang={lang} />
    <ClientTransition>
      <main className="pt-20">
        <Cart t={t} />
      </main>
    </ClientTransition>
    <Footer />
  </>);
}
