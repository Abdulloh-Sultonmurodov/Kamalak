import { useReducer } from "react";

function reducerFN(state: number, action: { type: string; payload?: any }) {
  switch (action.type) {
    case "DEC":
      return (state -= 1);
    case "INC":
      return (state += 1);
    case "TWO_STEP":
      return (state += 2);
    default: {
      return state;
    }
  }
}

const Counter = () => {
  const [state, dispatch] = useReducer(reducerFN, 0);

  return (
    <div className="flex gap-5">
      <button
        onClick={() => dispatch({ type: "DEC" })}
        className="text-red-500"
      >
        DEC
      </button>
      <button>{state}</button>
      <button
        onClick={() => dispatch({ type: "INC" })}
        className="text-blue-500"
      >
        INC
      </button>
      <button
        onClick={() => dispatch({ type: "TWO_STEP" })}
        className="text-blue-900"
      >
        ADD 2 step
      </button>
    </div>
  );
};

export default Counter;
