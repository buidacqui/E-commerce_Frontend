// State/Address/Action.js
import { api } from "../../config/apiConfig";
import {
  CREATE_USER_ADDRESS_REQUEST,
  CREATE_USER_ADDRESS_SUCCESS,
  CREATE_USER_ADDRESS_FAILURE,
  GET_USER_ADDRESS_REQUEST,
  GET_USER_ADDRESS_SUCCESS,
  GET_USER_ADDRESS_FAILURE,
} from "./ActionType";

// ✅ Tạo mới hoặc cập nhật địa chỉ user
export const createUserAddress = (addressData) => async (dispatch) => {
  try {
    dispatch({ type: CREATE_USER_ADDRESS_REQUEST });

    const token = localStorage.getItem("jwt");
    const config = { headers: { Authorization: `Bearer ${token}` } };

    const { data } = await api.post(`/api/address`, addressData, config);

    dispatch({ type: CREATE_USER_ADDRESS_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: CREATE_USER_ADDRESS_FAILURE,
      payload: error.response?.data?.message || "Không thể lưu địa chỉ!",
    });
  }
};

// ✅ Lấy địa chỉ của user theo userId
export const getUserAddress = (userId) => async (dispatch) => {
  try {
    dispatch({ type: GET_USER_ADDRESS_REQUEST });

    const token = localStorage.getItem("jwt");
    const config = { headers: { Authorization: `Bearer ${token}` } };

    const { data } = await api.get(`/api/address/${userId}`, config);

    dispatch({ type: GET_USER_ADDRESS_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: GET_USER_ADDRESS_FAILURE,
      payload: error.response?.data?.message || "Không thể tải địa chỉ!",
    });
  }
};
