
const Ingredient = (props) => {
    const {index, name, color, moveBtn} = props
    return (
        <>
            <li key={index} style={{ backgroundColor: color }}>
                {name}
                {moveBtn}
            </li>
        </>
    );
};

export default Ingredient;