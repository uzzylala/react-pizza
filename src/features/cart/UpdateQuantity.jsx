import Button from "../../ui/Button";
import { useDispatch, useSelector } from "react-redux";
import {
  decreaseItem,
  getCurrentQuantityById,
  increaseItem,
} from "./cartSlice";

function UpdateQuantity({ pizzaId }) {
  const quantity = useSelector(getCurrentQuantityById(pizzaId));
  const dispatch = useDispatch();
  return (
    <div className="flex">
      <Button type="round" onClick={() => dispatch(decreaseItem(pizzaId))}>
        -
      </Button>
      <span className="ml-2 items-center">{quantity}</span>
      <Button type="round" onClick={() => dispatch(increaseItem(pizzaId))}>
        +
      </Button>
    </div>
  );
}

export default UpdateQuantity;
