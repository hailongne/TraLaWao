import { useContext } from "react";
import { Link } from "react-router-dom";
import { ProductContext } from "../contexts/ProductContext";
import { Product } from "../interfaces/Product";
import { CartItem } from "../interfaces/Cart";
import { AuthContext } from "../contexts/AuthContext";
import Banner from "../components/Banner/Banner";
import BannerFooter from "../components/Banner/BannerFooter";

const Home = () => {
  const { state } = useContext(ProductContext);
  const { user } = useContext(AuthContext);
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const addToCart = (product: Product) => {
    const index = cart.findIndex(
      (item: CartItem) => item.product.id === product.id
    );
    if (index === -1) {
      // Khi sản phẩm chưa có trong giỏ hàng, thì thêm sản phẩm vào giỏ hàng với quantity = 1
      cart.push({ product, quantity: 1 });
    } else {
      // Khi sản phẩm định mua đã có trong giỏ hàng, thì tìm sản phẩm đó và cập nhật quantity lên 1
      cart[index].quantity++;
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Add to cart successfully");
  };
  return (
    <>
      <Banner />
      <div className="row m-5 ">
        <h1 className="text-center text-dark">Các Sản Phẩm Của Chúng Tôi</h1>
        {state.products.map((item) => (
          <div key={item.id} className="col-md-3 m-5 border">
            <Link
              to={`/product-detail/${item.id}`}
              style={{ textDecoration: "none", color: "black" }}
            >
              <img
                width="100%"
                src={item.thumbnail}
                alt={item.title}
                className="img-fluid"
              />
            </Link>
            <Link
              to={`/product-detail/${item.id}`}
              style={{ textDecoration: "none", color: "black" }}
            >
              <h5 className="mt-2 text-center">{item.title}</h5>
            </Link>
            <div className="d-flex justify-content-between align-items-center mt-4 m-2">
              <td className="text-danger font-weight-bold mb-2">
                {new Intl.NumberFormat("vi-VN", {
                  style: "currency",
                  currency: "VND",
                }).format(item.price)}
              </td>
              <button
                className="btn btn-info mb-2"
                onClick={
                  user?.email
                    ? () => addToCart(item)
                    : () => {
                        alert("Bạn phải đăng nhập để thực hiện tính năng này!");
                      }
                }
              >
                Thêm Vào Giỏ Hàng
              </button>
            </div>
          </div>
        ))}
      </div>
      <BannerFooter />
    </>
  );
};

export default Home;
