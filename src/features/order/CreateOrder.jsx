import { useState } from "react";
import { Form, redirect, useActionData, useNavigation } from "react-router-dom";
import { createOrder } from "../../services/apiRestaurant";
import Button from "../../ui/Button";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, getCart, getTotalPrice } from "../cart/cartSlice";
import store from "../../store";
import { formatCurrency } from "../../utilis/helpers";
import { fetchAddress } from "../user/userSlice";

// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str,
  );

function CreateOrder() {
  const [withPriority, setWithPriority] = useState(false);
  const {
    username,
    status: addressStatus,
    address,
    position,
    error: errorAddress,
  } = useSelector((state) => state.user);

  const isLoadingAddress = addressStatus === "loading";
  const formState = useActionData();
  const cart = useSelector(getCart);

  const totalPrice = useSelector(getTotalPrice);

  const priority = withPriority ? 0.2 * totalPrice : 0;

  const totalPriceByPriority = totalPrice + priority;
  // const cart = fakeCart;

  // console.log(formState);

  //idle, submitting, loading
  const navigation = useNavigation();

  const isSubmitting = navigation.state === "submitting";

  const dispatch = useDispatch();

  //79FF0F

  return (
    <div className="px-4 py-6">
      <h2 className="mb-8 text-xl font-semibold">Ready to order? Let's go!</h2>

      {/* <Form method="POST" action="/order/new"> */}
      <Form method="POST">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">Full Name</label>
          <input
            type="text"
            name="customer"
            defaultValue={username}
            className="input grow"
          />
        </div>
        {formState?.customer && (
          <i className="sm:42.5 text-red-600 md:ml-42.5">
            {formState.customer}
          </i>
        )}

        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">Phone number</label>
          <div className="grow">
            <input type="tel" name="phone" className="input w-full" />
            {formState?.phone && (
              <i className="text-red-600">{formState.phone}</i>
            )}
          </div>
        </div>

        <div className="relative mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">Address</label>
          <div className="grow">
            <input
              type="text"
              name="address"
              className="input w-full"
              disabled={isLoadingAddress}
              defaultValue={address}
            />

            <input
              type="hidden"
              name="positon"
              value={
                position.longitude && position.latitude
                  ? `${position.latitude}, ${position.longitude}`
                  : ""
              }
            />
          </div>
          {!position.latitude && !position.longitude && (
            <span className="absolute right-0.75">
              <Button
                type="small"
                disabled={isLoadingAddress}
                onClick={(e) => {
                  e.preventDefault();
                  dispatch(fetchAddress());
                }}
              >
                get position
              </Button>
            </span>
          )}
          {addressStatus === "error" && (
            <i className="text-red-600">{errorAddress}</i>
          )}
        </div>

        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            type="checkbox"
            name="priority"
            id="priority"
            className="h-6 w-6 accent-yellow-400 focus:ring focus:ring-yellow-400 focus:ring-offset-2 focus:outline-none"
            value={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority" className="font-medium">
            Want to give your order a priority (20%)?
          </label>
        </div>

        <input type="hidden" name="cart" value={JSON.stringify(cart)} />
        <div>
          <Button disabled={isSubmitting || isLoadingAddress} type="primary">
            {isSubmitting
              ? "Submitting..."
              : `Order Now for ${formatCurrency(totalPriceByPriority)}`}
          </Button>
        </div>
      </Form>
    </div>
  );
}

export async function action({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  // console.log(data);

  const order = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === "true",
  };

  // console.log(order);
  // const errors = {};
  // // console.log(errors);

  // if (!isValidPhone(order.phone))
  //   errors.phone = "Please enter a valid phone number";

  // if (order.customer.length < 3) errors.customer = "Please enter a valid name";

  // if (Object.keys(errors).length) return errors;

  const newOrder = await createOrder(order);
  // console.log(newOrder);

  store.dispatch(clearCart());

  return redirect(`/order/${newOrder.id}`);
}

export default CreateOrder;
