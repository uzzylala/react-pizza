import { formatCurrency } from "../../utilis/helpers";
import Button from "../../ui/Button";
import { useDispatch, useSelector } from "react-redux";
import { addItem, getCurrentQuantityById } from "../cart/cartSlice";
import DeletePizzaItem from "../cart/deletePizzaItem";
import UpdateQuantity from "../cart/UpdateQuantity";

function MenuItem({ pizza }) {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;
  const dispatch = useDispatch();

  const currentItemSelected = useSelector(getCurrentQuantityById(id));

  // console.log(showCurrentItem);

  function handleClick() {
    const newObj = {
      pizzaId: id,
      name,
      quantity: 1,
      unitPrice,
      totalPrice: unitPrice * 1,
    };
    dispatch(addItem(newObj));
  }

  return (
    <li className="flex gap-4 py-2">
      <img
        src={imageUrl}
        alt={name}
        className={`h-24 ${soldOut ? "opacity-70 grayscale" : ""}`}
      />
      <div className="flex grow flex-col pt-0.5">
        <p className="font-medium">{name}</p>
        <p className="text-sm text-stone-500 capitalize italic">
          {ingredients.join(", ")}
        </p>
        <div className="mt-auto flex items-center justify-between">
          {!soldOut ? (
            <p className="text-sm">{formatCurrency(unitPrice)}</p>
          ) : (
            <p className="text-sm font-medium text-stone-500 uppercase">
              Sold out
            </p>
          )}

          {currentItemSelected > 0 && (
            <div className="flex items-center gap-1 sm:gap-5">
              <UpdateQuantity pizzaId={id} />
              <DeletePizzaItem pizzaId={id} />
            </div>
          )}
          {!soldOut && !currentItemSelected && (
            <>
              <Button type="small" onClick={handleClick}>
                Add T0 CART
              </Button>
            </>
          )}
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
