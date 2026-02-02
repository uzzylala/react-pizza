import { useDispatch } from "react-redux";
import { removeItem } from "./cartSlice";
import Button from "../../ui/Button";

function DeletePizzaItem({ pizzaId }) {
  const dispatch = useDispatch();

  function handleDelete() {
    dispatch(removeItem(pizzaId));
  }
  return (
    <Button type="small" onClick={handleDelete}>
      delete
    </Button>
  );
}

export default DeletePizzaItem;
