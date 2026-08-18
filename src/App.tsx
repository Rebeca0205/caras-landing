import Header from './components/header'
import SuscriptionForm from './components/suscriptionForm'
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
      {/* <SuscriptionForm/> */}
      <FeaturedSection/>
      <Testimonials/>
      <Footer/>
      
    </ThemeProvider>
  )
}

export default App
