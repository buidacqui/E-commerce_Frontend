import { api } from "../../config/apiConfig";
import { 
  GET_CART_REQUEST,
  GET_CART_SUCCESS,
  GET_CART_FAILURE,
  REMOVE_CART_ITEM_REQUEST,
  REMOVE_CART_ITEM_SUCCESS,
  REMOVE_CART_ITEM_FAILURE,
  UPDATE_CART_ITEM_REQUEST,
  UPDATE_CART_ITEM_SUCCESS,
  UPDATE_CART_ITEM_FAILURE,
  ADD_ITEM_TO_CART_FAILURE, 
  ADD_ITEM_TO_CART_REQUEST, 
  ADD_ITEM_TO_CART_SUCCESS } from "./ActionType";
import axios from "axios";
import { API_BASE_URL } from "../../config/apiConfig";

// ==========================
// LẤY GIỎ HÀNG (GET CART)
// ==========================
export const getCart = () => async (dispatch) => {
  dispatch({ type: GET_CART_REQUEST });

  try {
    const { data } = await api.get("/api/cart/"); // ✅ backend của bạn dùng endpoint này
    dispatch({ type: GET_CART_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: GET_CART_FAILURE,
      payload: error.response?.data?.message || "Không lấy được giỏ hàng",
    });
  }
};





// ==========================
// THÊM SẢN PHẨM VÀO GIỎ
// ==========================
export const addItemToCart = (reqData) => async (dispatch, getState) => {
  const token = localStorage.getItem("jwt");

  dispatch({ type: ADD_ITEM_TO_CART_REQUEST });

  if (token) {
    try {
      await api.put("/api/cart/add", reqData); // ✅ đúng với backend CartController
      dispatch({ type: ADD_ITEM_TO_CART_SUCCESS });
      dispatch(getCart()); // ✅ cập nhật lại giỏ hàng từ server
    } catch (error) {
      dispatch({
        type: ADD_ITEM_TO_CART_FAILURE,
        payload: error.response?.data?.message || "Lỗi thêm giỏ hàng!",
      });
    }
  } else {
    // ✅ Guest mode
    let guestCart = JSON.parse(localStorage.getItem("guest_cart")) || [];

    const index = guestCart.findIndex(
      (item) =>
        item.id === reqData.productId && item.size === reqData.size
    );

    if (index !== -1) {
      guestCart[index].quantity += reqData.quantity || 1;
    } else {
      guestCart.push({
        id: reqData.productId,
        size: reqData.size,
        quantity: reqData.quantity || 1,
        price: reqData.price || 0,
        product: reqData.product,
      });
    }

    localStorage.setItem("guest_cart", JSON.stringify(guestCart));
    dispatch({ type: "GUEST_CART_UPDATED", payload: guestCart });
  }
};







export const removeCartItem = (cartItemId) => async (dispatch) => {
  dispatch({ type: REMOVE_CART_ITEM_REQUEST });

  try {
    const { data } = await api.delete(`/api/cartitem/${cartItemId}`);
    dispatch({ type: REMOVE_CART_ITEM_SUCCESS, payload: cartItemId });
  } catch (error) {
    dispatch({ type: REMOVE_CART_ITEM_FAILURE, payload: error.message });
  }
};

export const updateCartItem = (reqData) => async (dispatch) => {
  dispatch({ type: UPDATE_CART_ITEM_REQUEST });

  try {
    const { data } = await api.put(`/api/cartitem/${reqData.cartItemId}`, reqData.data);
    dispatch({ type: UPDATE_CART_ITEM_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: UPDATE_CART_ITEM_FAILURE, payload: error.message });
  }
};


export const mergeGuestCartToServer = () => async (dispatch, getState) => {
  const guestCart = JSON.parse(localStorage.getItem("guest_cart")) || [];
  const token = localStorage.getItem("jwt");

  if (!token || guestCart.length === 0) return;

  try {
    for (const item of guestCart) {
      await api.put("/api/cart/add", {
        productId: item.productId || item.id,
        size: item.size,
        quantity: item.quantity
      });
    }
    localStorage.removeItem("guest_cart"); // ✅ Xóa giỏ local khi đồng bộ xong
  } catch (error) {
    console.error("Lỗi đồng bộ giỏ hàng:", error);
  }
};
