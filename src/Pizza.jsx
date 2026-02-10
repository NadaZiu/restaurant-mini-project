import sfpizza from './assets/image.jpeg'
import vpizza from './assets/image2.png'
import ppizza from './assets/image3.png'

import './pizza.css'
function Pizza(){
    return(
        <>
      <div className="pizzaPhotos">
  <div className="pizzaItem">
    <img src={sfpizza} alt="Seafood Pizza" />
    <h3>Seafood Pizza</h3>
    <h4>40$</h4>
  </div>

  <div className="pizzaItem">
    <img src={vpizza} alt="Vegetarian Pizza" />
    <h3>Vegetarian Pizza</h3>
    <h4>30$</h4>
  </div>

  <div className="pizzaItem">
    <img src={ppizza} alt="Pepperoni Pizza" />
    <h3>Pepperoni Pizza</h3>
    <h4>35$</h4>
  </div>
</div>

        
        </>
        
    )
}
export default Pizza;