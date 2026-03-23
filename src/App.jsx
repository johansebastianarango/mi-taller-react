import About from './componets/About'
import Menu from './componets/Menu'
import Ours from './componets/Ours'
import Rooms from './componets/Rooms'
import Footer from './componets/Footer'

export default function App() {
  return (
    <>
      <Menu />

      <div
        className="w3-container w3-content"
        style={{ maxWidth: "1400px", marginTop: "80px" }}
      >
        <div className="w3-row">

          <About />
          <Rooms />
          <Ours />

        </div>
      </div>

      <Footer />
    </>
  )
}