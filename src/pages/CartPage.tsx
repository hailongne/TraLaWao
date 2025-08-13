import { useContext, useEffect, useState } from "react";
import { CartItem } from "../interfaces/Cart";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const [totalPrice, setTotalPrice] = useState(0);
  const [showQRCode, setShowQRCode] = useState(true);
  const { user } = useContext(AuthContext);
  const nav = useNavigate();
  useEffect(() => {
    if (cart.length > 0) {
      const total = cart.reduce((acc: number, item: CartItem) => {
        return acc + item.product.price * item.quantity;
      }, 0);
      setTotalPrice(Math.round(total * 100) / 100);
    }
  }, []);

  const handlePayment = () => {
    const bill = { user, cart, totalPrice };
    localStorage.setItem("bill", JSON.stringify(bill));
    localStorage.removeItem("cart");
    setShowQRCode(false);
    alert("Thanh toan thanh cong!");
    nav("/order");
  };
  return (
    <div className="m-5 ">
      <h1 className="m-5 text-black">Giỏ Hàng</h1>
      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Tên Sản Phẩm</th>
            <th>Giá</th>
            <th>Số Lượng</th>
            <th>Thành Tiền</th>
          </tr>
        </thead>
        <tbody>
          {cart.length > 0 ? (
            cart.map((item: CartItem, index: number) => (
              <tr key={index}>
                <td>{item.product.title}</td>
                <td>
                  {new Intl.NumberFormat("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  }).format(item.product.price)}
                </td>
                <td>{item.quantity}</td>
                <td>
                  {new Intl.NumberFormat("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  }).format(item.product.price * item.quantity)}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="text-center">
                Giỏ hàng trống!
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <h3 className="mt-4 text-end">
        Tổng Đơn Hàng:{" "}
        {new Intl.NumberFormat("vi-VN", {
          style: "currency",
          currency: "VND",
        }).format(totalPrice)}
      </h3>
      <div className="mt-3 text-end">
        <button
          className="btn btn-primary mt-5"
          onClick={() => handlePayment()}
        >
          Thanh Toán
        </button>
        {showQRCode && (
          <img src="qr.png" width={100} className="mt-3" alt="QR Code" />
        )}
      </div>
    </div>
  );
};

export default CartPage;
