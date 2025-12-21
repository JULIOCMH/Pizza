import { pizzas } from './pizzas.js';
import CardPizza from './CardPizza.jsx';

const Pizzas = () => {
    return(
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', padding: '20px' }}>
            {pizzas.map(pizza => (
                <CardPizza key={pizza.id} pizza={pizza} />
            ))}
        </div>
    )
}
export default Pizzas