import { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ProductContext } from "../contexts/ProductContext";
import { Link } from "react-router-dom";
import { Product } from "../interfaces/Product";
import { CartItem } from "../interfaces/Cart";
import { AuthContext } from "../contexts/AuthContext";

const ProductDetail = () => {
  const { id } = useParams();

  const { getDetail, state } = useContext(ProductContext);

  if (id) {
    useEffect(() => {
      getDetail(id);
    }, [id]);
  }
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
    <div className="m-5">
      {state.selectedProduct && (
        <div className="row">
          <div className="col-md-6">
            <img
              src={state.selectedProduct.thumbnail}
              alt={state.selectedProduct.title}
              width={600}
            />
          </div>
          <div className="col-md-6">
            <h1>{state.selectedProduct.title}</h1>
            <h6>({state.selectedProduct.brand})</h6>
            <br />
            <h4 className="text-danger ">
              {new Intl.NumberFormat("vi-VN", {
                style: "currency",
                currency: "VND",
              }).format(state.selectedProduct.price)}
            </h4>
            <br />
            <h6>{state.selectedProduct.description}</h6>
            <div>{state.selectedProduct.intro}</div>
            <br />
            <div>Còn lại: {state.selectedProduct.stock} sản phẩm</div>
            <div>Đánh Giá: {state.selectedProduct.rating}/5 </div>
            <br />
            <button
              className="btn btn-info "
              onClick={
                user?.email
                  ? () => addToCart(state.products)
                  : () => {
                      alert("Bạn phải đăng nhập để thực hiện tính năng này!");
                    }
              }
            >
              Thêm Vào Giỏ Hàng
            </button>
            <Link to={"/"} className="btn btn-info ms-4">
              Quay Lại
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
