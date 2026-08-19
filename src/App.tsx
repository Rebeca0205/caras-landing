import Header from './components/header'
import FeaturedSection from './components/featuredSection'
import Testimonials from './components/testimonials'
import Footer from './components/footer'
import { ThemeProvider } from 'styled-components'
import Theme from './theme'
import GlobalStyle from './theme/globalStyles'

function App() {
  return (
    <ThemeProvider theme={Theme}>
      <GlobalStyle/>

      <Header />
      <FeaturedSection/>
      <Testimonials/>
      <Footer/>
      
    </ThemeProvider>
  )
}

export default App
