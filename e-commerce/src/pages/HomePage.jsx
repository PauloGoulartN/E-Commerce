import Header from "../components/Header";
import Hero from "../components/Hero";
import SaleTicker from "../components/SaleTicker";
import ProductGrid from "../components/ProductGrid";
import Categories from "../components/Categories";
import Banner from "../components/Banner";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
import Toast from "../components/Toast";
import { PRODUTOS, CATEGORIAS } from "../data/produtos";
import { useOutOfView } from "../hooks/useOutOfView";
import { useToast } from "../hooks/useToast";

/** Página inicial: landing + vitrine de produtos. */
export default function HomePage() {
  // true quando o hero (id="hero") já saiu da tela
  const heroFora = useOutOfView("hero");
  const { toast } = useToast();

  return (
    <>
      <div className="announce">Frete grátis acima de R$ 299 · Parcele em até 10x sem juros</div>

      <Header solidoAoRolar={heroFora} />

      <main>
        <Hero />

        <SaleTicker items={["Liquidação termina em breve"]} href="#produtos" />

        <ProductGrid produtos={PRODUTOS} />

        <Categories categorias={CATEGORIAS} />

        <Banner />

        <SaleTicker
          variant="dark"
          speed="30s"
          repeat={2}
          items={["Frete grátis acima de R$ 299", "Troca grátis em 30 dias", "10x sem juros"]}
        />

        <Newsletter />
      </main>

      <Footer />

      <Toast message={toast.mensagem} visible={toast.visivel} />
    </>
  );
}
