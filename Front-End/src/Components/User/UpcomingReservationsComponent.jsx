import '../../styles/User/upComing.css'

export const UpcomingReservationsComponent = () => {

    
  return (
    <div className='upcoming-container'>

        <div className='next-reser-container'>
            <div className='next-reservation'>
                <h3>Tu próxima escapada</h3>
                <h2>Suite océano</h2>
                <p>Lavelle grand resort</p>
            </div>            
            <button className='upc-confirm-btn'>Confirmada</button>            
        </div>

        <div className='upc-details-container'>
            <div className='upc-details'>
                <p>Llegada</p>
                <h2>28 marzo 2027</h2>
                <p>Desde las 3:00 pm</p>
            </div>

            <div className='upc-details'>
                <p>Salida</p>
                <h2>1 abril 2027</h2>
                <p>Hasta las 12:00 pm</p>
            </div>

            <div className='upc-details'>
                <p>Tu estancia</p>
                <h2>2 adultos</h2>
                <p>4 noches - 1 suite</p>
            </div>
        </div>

        <div className='upc-reference-container'>
            <div className='upc-reference'>                
                <h4>Referencia de reserva</h4>
                <p>LV-2027-0456</p>
            </div>
            <button className='upc-check-button'>Ver reserva</button>
        </div>
    </div>
  )
}
 