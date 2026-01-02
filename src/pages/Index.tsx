import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Books from "@/components/Books";
import Partner from "@/components/Partner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>ENT Ministry International | Building Spiritual Literacy in Children</title>
        <meta 
          name="description" 
          content="ENT Ministry International is an interdenominational ministry dedicated to serving children, teens, and adults through spiritual education, Bible clubs, and total development programs." 
        />
        <meta name="keywords" content="ENT Ministry, children ministry, Bible club, spiritual education, Nigeria, Christian ministry" />
        <link rel="canonical" href="https://entministryintl.org" />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <About />
          <Programs />
          <Books />
          <Partner />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
