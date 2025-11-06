// src/components/BurgerStack/BurgerStack.jsx

import Ingredient from "../Ingredient/Ingredient";

const BurgerStack = (props) => {
    const burger = props.stack.map((ingredient, index) => {
        const moveBtn = <button onClick={() => props.removeFromBurger(index)}>X</button>;
        return (
            <Ingredient 
                key={index} 
                {...ingredient} 
                moveBtn={moveBtn}
            />
        );
    });

    return (
        <ul>
            { props.stack.length ? burger : <li>No Ingredients</li>}
        </ul>
    );
};

export default BurgerStack;