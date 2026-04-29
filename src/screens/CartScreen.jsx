import "./CartScreen.css";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";

// Components
import CartItem from "../components/CartItem";

// Actions
import { addToCart, removeFromCart } from "../redux/actions/cartActions";
import useLogin from "../utils/hooks/useLogin";
const logger = console;

const CartScreen = () => {
logger.debug('>>> Entering CartScreen()');
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);

logger.debug(`CartScreen(): cart.id → ${cart?.id}`);
  const { loginInfo } = useLogin();

  const { cartItems } = cart;

  const qtyChangeHandler = (id, qty) => {
	logger.debug(`>>> Entering qtyChangeHandler(id=${id},qty=${qty})`);
    dispatch(addToCart(id, qty));
	logger.debug(`<<< Exiting qtyChangeHandler(id=${id},qty=${qty})`);
  };

  const removeFromCartHandler = (item) => {
	logger.debug(`>>> Entering removeFromCartHandler(item=${item})`);
    dispatch(removeFromCart({ pId: item.product, _id: item._id }));
	logger.debug(`<<< Exiting removeFromCartHandler(item=${item})`);
  };

  const getCartCount = () => {
	logger.debug('>>> Entering getCartCount()');
	logger.debug('<<< Exiting getCartCount()');
    return cartItems.reduce((qty, item) => Number(item.qty) + qty, 0);
  };

  const getCartSubTotal = () => {
	logger.debug('>>> Entering getCartSubTotal()');
	logger.debug('<<< Exiting getCartSubTotal()');
    return cartItems
      .reduce((price, item) => price + item.price * item.qty, 0)
      .toFixed(2);
  };

  const handleProceedBtn = () => {
	logger.debug('>>> Entering handleProceedBtn()');
    alert("Functionality pending please stay tune, will be add soon.");
	logger.debug('<<< Exiting handleProceedBtn()');
  };

  if (loginInfo.loading) return <h1>Loading.....</h1>;
  else if (!loginInfo.loading && loginInfo.isLogin)
	logger.debug('<<< Exiting CartScreen()');
    return (
      <>
        <div className="cartscreen">
          <div className="cartscreen__left">
            <h2>Shopping Cart</h2>

            {cartItems.length === 0 ? (
              <div>
                Your Cart Is Empty <Link to="/">Go Back</Link>
              </div>
            ) : (
              cartItems.map((item) => (
                <CartItem
                  key={item.product}
                  item={item}
                  qtyChangeHandler={qtyChangeHandler}
                  removeHandler={() => removeFromCartHandler(item)}
                />
              ))
            )}
          </div>

          <div className="cartscreen__right">
            <div className="cartscreen__info">
              <p>Subtotal ({getCartCount()}) items</p>
              <p>${getCartSubTotal()}</p>
            </div>
            <div>
              <button
                title="Functionality need to be add."
                onClick={handleProceedBtn}
              >
                Proceed To Checkout
              </button>
            </div>
          </div>
        </div>
      </>
    );
};

export default CartScreen;
