import axios from "axios";
import { API_BASE_URL } from "../../config/apiConfig";
import {
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
  REGISTER_REQUEST,
  GET_USER_REQUEST,
  GET_USER_SUCCESS,
  GET_USER_FAILURE,
  LOGOUT,
  CLEAR_AUTH_ERROR,
} from "../Auth/ActionType";
import { mergeGuestCartToServer, addItemToCart, getCart } from "../Cart/Action";
import { jwtDecode } from "jwt-decode"; // nhớ import



const jwt = localStorage.getItem("jwt");
// === Action creators ===
const registerRequest = () => ({
  type: REGISTER_REQUEST,
});

const registerSuccess = (user) => ({
  type: REGISTER_SUCCESS,
  payload: user,
});

const registerFailure = (error) => ({
  type: REGISTER_FAILURE,
  payload: error,
});

export const register = (userData) => async (dispatch) => {
  dispatch(registerRequest());

  try {
    // Gọi API đăng ký
    const response = await axios.post(`${API_BASE_URL}/auth/signup`, userData);
    const user = response.data;

    // Lưu token nếu có
    if (user.jwt) {
      localStorage.setItem("jwt", user.jwt);
    }
    console.log("user",user)
    // Dispatch thành công
    dispatch(registerSuccess(user,jwt   ));
  }  catch (error) {
    // ✅ Lấy đúng thông báo từ backend
    const message = error.response?.data?.message || "Đăng ký thất bại! Vui lòng thử lại.";
    
    dispatch(registerFailure(message)); // ✅ Truyền đúng message
  }
};

const loginRequest = () => ({
  type: LOGIN_REQUEST,
});

const loginSuccess = (user) => ({
  type: LOGIN_SUCCESS,
  payload: user,
});

const loginFailure = (error) => ({
  type: LOGIN_FAILURE,
  payload: error,
});

export const login = (userData, navigate) => async (dispatch) => {
  dispatch(loginRequest());

  try {
    const response = await axios.post(`${API_BASE_URL}/auth/signin`, userData);
    const user = response.data;

    // ✅ Lưu token
    if (user.jwt) {
      localStorage.setItem("jwt", user.jwt);

      const decoded = jwtDecode(user.jwt);
      const authorities = decoded.authorities || "";
      const rawRole = decoded.role || decoded.roles;
      const role =
        rawRole === "ROLE_ADMIN"
          ? "ADMIN"
          : rawRole === "ROLE_USER"
          ? "USER"
          : rawRole;

      // ✅ Điều hướng đúng role
      setTimeout(() => {
        if (authorities.includes("ROLE_ADMIN")) {
          navigate("/admin");
        } else {
          navigate("/");
        }
      }, 100);
    }

    // ✅ Lưu thông tin user vào Redux
    dispatch(loginSuccess({ jwt: user.jwt, user: user.user }));
    
    // ✅ Gọi merge giỏ hàng
    await dispatch(mergeGuestCartToServer());

    // ✅ Gọi getCart để cập nhật UI
    dispatch(getCart());
    

    // ✅ Đồng bộ giỏ hàng sau khi đã lấy user thành công
    const guestCart = JSON.parse(localStorage.getItem("guest_cart")) || [];
    if (guestCart.length > 0) {
      for (const item of guestCart) {
        if (!item) continue;
        const productId = item.id || item.product?.id;
        if (!productId) continue;

        const dataToSend = {
          productId,
          size: item.size || "default",
          quantity: item.quantity || 1,
        };
        await dispatch(addItemToCart(dataToSend));
      }

      // ✅ Xóa cart local và merge server
      localStorage.removeItem("guest_cart");
      dispatch(mergeGuestCartToServer());
    }

  } catch (error) {
    const message =
      error.response?.data?.message || "Đăng nhập thất bại! Vui lòng thử lại.";
    dispatch(loginFailure(message));
  }
};




const getUserRequest = () => ({
  type: GET_USER_REQUEST,
});

const getUserSuccess = (user) => ({
  type: GET_USER_SUCCESS,
  payload: user,
});

const getUserFailure = (error) => ({
  type: GET_USER_FAILURE,
  payload: error,
});
export const getUser = (jwt) => async (dispatch) => {
  dispatch(getUserRequest());

    try {
    const response = await axios.get(
        `${API_BASE_URL}/api/users/profile`,
        {
        headers: {
            Authorization: `Bearer ${jwt}`,
        },
        }
    );

    const user = response.data;
    console.log("user",user)
    dispatch(getUserSuccess(user));
    } catch (error) {
    dispatch(getUserFailure(error.message));
    }

};

export const logout = () => (dispatch) => {
  dispatch({ type: LOGOUT, payload: null });
  localStorage.clear();
};
export const clearAuthError = () => ({
  type: CLEAR_AUTH_ERROR,
});