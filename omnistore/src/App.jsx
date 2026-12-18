import './App.css'
import Header from './components/Header'
import ProductGrid from './components/ProductGrid'
import Footer from './components/Footer'
import products from './data/products'

function App() {
  return (
    <div>
      <Header />
      <ProductGrid products={products} />
      <Footer />
    </div>
  )
}

export default App