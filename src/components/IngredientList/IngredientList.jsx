const IngredientList = ({ ingredient, onAdd }) => {
  return <ul>
   {ingredient.map(ingredient.stack)}
  </ul>;
};

export default IngredientList;