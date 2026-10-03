import Kamar from '../components/Kamar'
import "../styles/Kamar.css"

const BedPage = () => {
  return (
    <div>
        <section className="dashboard-section">
            <h2 className="section-title">Ketersediaan Kamar</h2>
    
            <div className="section-panel">
              <Kamar />
            </div>
        </section>
    </div>
  )
}

export default BedPage