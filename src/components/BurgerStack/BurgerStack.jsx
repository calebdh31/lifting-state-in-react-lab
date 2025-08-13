const BurgerStack = ({ingredients, onRemove}) => {
  return <ul>
    {ingredients.map((ingredients, index) => (
      <li
      key={index}
      style={{backgroundColor: ingredients.color}}
      >
        {ingredients.name}
        <button onClick={() => onRemove(index)}>x</button>
      </li>
    ))}
    </ul>;
};

export default BurgerStack;