import './App.css'
import Header from './components/Header'
import ProductGrid from './components/ProductGrid'
import products from './data/products'

function App() {
  return (
    <div>
      <Header />
      <ProductGrid products={products} />
    </div>
  )
}

export default App