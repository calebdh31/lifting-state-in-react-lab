const IngredientList = ({ ingredients, onAdd }) => {
  return <ul>
   {ingredients.map((ingredients, index) => (
    <li
      key={index}
      style={{ backgroundColor: ingredients.color}}
      >
        {ingredients.name}
        <button onClick={() => onAdd(ingredients)}>+</button>
    </li>
   ))}
  </ul>;
};

export default IngredientList;