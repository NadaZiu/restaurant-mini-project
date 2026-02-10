import beefsan from './assets/image5.png'
import chicksan from './assets/image6.jpeg'
import vegsan from './assets/image4.png'
import './sandwich.css'
function Sandwich(){

    
    return(
        <>
       <div className='sandPhotos'>
        <div className="sandPhotos">
  <div className="sandItem">
    <img src={beefsan} alt="Beef Sandwich" />
    <h3>Beef Sandwich</h3>
  </div>

  <div className="sandItem">
    <img src={chicksan} alt="Chicken Sandwich" />
    <h3>Chicken Sandwich</h3>
  </div>

  <div className="sandItem">
    <img src={vegsan} alt="Vegetable Sandwich" />
    <h3>Veggie Sandwich</h3>
  </div>
</div>

       </div>

        
        </>
        
    )
}
export default Sandwich;