import axios from "axios";
import { api } from "../../config/apiConfig";
import {
  CREATE_ORDER_REQUEST,
  CREATE_ORDER_SUCCESS,
  CREATE_ORDER_FAILURE,
  GET_ORDER_BY_ID_REQUEST,
  GET_ORDER_BY_ID_SUCCESS,
  GET_ORDER_BY_ID_FAILURE,
  GET_ORDERS_BY_USER_REQUEST,
  GET_ORDERS_BY_USER_SUCCESS,
  GET_ORDERS_BY_USER_FAILURE,
} from "./ActionType";


// 🟢 Tạo đơn hàng mới
export const createOrder = (reqData) => async (dispatch) => {
    dispatch({ type: CREATE_ORDER_REQUEST });
  try {

    const { data } = await api.post(
      `/api/orders/`,
      reqData.address,
    );
    
  if (data.id) {
      reqData.navigate({
        search: `step=3&order_id=${data.id}`,
      });
    }

    console.log("created order - ", data);

    dispatch({
      type: CREATE_ORDER_SUCCESS,
      payload: data,
    });
  } catch (error) {
    console.log("catch error : ", error);
    dispatch({
      type: CREATE_ORDER_FAILURE,
      payload:error.message,
    });
  }
};

// 🟢 Lấy chi tiết đơn hàng theo ID
export const getOrderById = (reqData) => async (dispatch) => {
    dispatch({ type: GET_ORDER_BY_ID_REQUEST });
  try {

    const { data } = await api.get(
      `/api/orders/${reqData.orderId}`,
    );
    console.log("order by id", data)
    dispatch({ type: GET_ORDER_BY_ID_SUCCESS, payload: data });
  } catch (error) {
        console.log("catch", error)
    dispatch({
      type: GET_ORDER_BY_ID_FAILURE,
      payload: error.message,
    });
  }
};

// 🟢 Lấy tất cả đơn hàng của người dùng hiện tại
export const getOrdersByUser = () => async (dispatch) => {
  dispatch({ type: "GET_ORDERS_BY_USER_REQUEST" });
  try {
    // Gọi API lấy danh sách đơn hàng theo user (đã đăng nhập)
    const { data } = await api.get("/api/orders/user");
    console.log("orders by user", data);

    dispatch({
      type: "GET_ORDERS_BY_USER_SUCCESS",
      payload: data, // danh sách đơn hàng
    });
  } catch (error) {
    console.log("catch error: ", error);
    dispatch({
      type: "GET_ORDERS_BY_USER_FAILURE",
      payload: error.message,
    });
  }
};

