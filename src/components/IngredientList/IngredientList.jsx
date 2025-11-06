// src/components/IngredientList/IngredientList.jsx

import Ingredient from "../Ingredient/Ingredient";

const IngredientList = (props) => {
    return (
        <ul>
            {props.availableIngredients.map((ingredient, index) => {
                const moveBtn = <button onClick={() => props.addToBurger(ingredient)}>+</button>;
                return (
                    <Ingredient 
                        key={index} 
                        {...ingredient} 
                        moveBtn={moveBtn}
                    />
                );
            })}
        </ul>
    );
};

export default IngredientList;
