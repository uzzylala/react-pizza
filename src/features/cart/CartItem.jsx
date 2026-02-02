import Button from "../../ui/Button";
import { formatCurrency } from "../../utilis/helpers";
import DeletePizzaItem from "./deletePizzaItem";
import UpdateQuantity from "./UpdateQuantity";

function CartItem({ item }) {
  const { pizzaId, name, quantity, totalPrice } = item;

  return (
    <li className="py-3 sm:flex sm:items-center sm:justify-between">
      <p className="mb-1 sm:mb-0">
        {quantity}&times; {name}
      </p>
      <div className="flex items-center space-x-3">
        <p className="text-sm font-bold sm:gap-6">
          {formatCurrency(totalPrice)}
        </p>
        <UpdateQuantity pizzaId={pizzaId} quantity={quantity} />
        <DeletePizzaItem pizzaId={pizzaId} />
      </div>
    </li>
  );
}

export default CartItem;
