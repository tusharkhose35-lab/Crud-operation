import React, { useReducer } from 'react';

const initialState = {
  item: 0,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "Add":
      return { item: state.item + 1 };
    case "Remove":
      return { item: state.item - 1 };
    case "Reset":
      return { item: initialState.item };
    default:
      return state;
  }
};

const Hookas = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      <li>{state.item}</li>
      <button onClick={() => dispatch({ type: "Add" })}>Add</button>
      <button onClick={() => dispatch({ type: "Remove" })}>Remove</button>
      <button onClick={() => dispatch({ type: "Reset" })}>Reset</button>
    </>
  );
};

export default Hookas;
