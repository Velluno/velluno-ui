import Categories from './components/Categories.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Newsletter from './components/Newsletter.jsx'
import ValueProps from './components/ValueProps.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories />
        <ValueProps />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}
