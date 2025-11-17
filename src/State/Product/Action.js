import {
  FIND_PRODUCTS_REQUEST,
  FIND_PRODUCTS_SUCCESS,
  FIND_PRODUCTS_FAILURE,
  FIND_PRODUCT_BY_ID_REQUEST,
  FIND_PRODUCT_BY_ID_SUCCESS,
  FIND_PRODUCT_BY_ID_FAILURE,
  CREATE_PRODUCT_REQUEST,
  CREATE_PRODUCT_SUCCESS,
  CREATE_PRODUCT_FAILURE,
  DELETE_PRODUCT_REQUEST,
  DELETE_PRODUCT_SUCCESS,
  DELETE_PRODUCT_FAILURE,
  UPDATE_PRODUCT_REQUEST,
  UPDATE_PRODUCT_SUCCESS,
  UPDATE_PRODUCT_FAILURE,
} from "./Actiontype";
import { api, API_BASE_URL } from "../../config/apiConfig";
import axios from "axios";
            
  

export const findProducts = (reqData) => async (dispatch) => {
    dispatch({type:FIND_PRODUCTS_REQUEST})
  const {
    colors,
    sizes,
    minPrice,
    maxPrice,
    minDiscount,
    category,
    stock,
    sort,
    pageNumber,
    pageSize,
  } = reqData;

  try { 
    const { data } = await api.get(
  `/api/products?color=${colors}&size=${sizes}&minPrice=${minPrice}&maxPrice=${maxPrice}&minDiscount=${minDiscount}&category=${category}&stock=${stock}&sort=${sort}&pageNumber=${pageNumber}&pageSize=${pageSize}`
);

    console.log("product data",data)
    dispatch({
      type: FIND_PRODUCTS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: FIND_PRODUCTS_FAILURE,
      payload: error.message,
    });
  }
};



export const findProductsById = (reqData) => async (dispatch) => {
  dispatch({ type: FIND_PRODUCT_BY_ID_REQUEST });
  const { productId } = reqData;
  console.log("product id",productId)
  try {
    const {data}=await api.get(`/api/products/id/${productId}`);
    console.log("data",data)  
    dispatch({ type: FIND_PRODUCT_BY_ID_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: FIND_PRODUCT_BY_ID_FAILURE, payload: error.message });
  }
};

export const createProduct=(product)=>async(dispatch)=>{
    try {
        dispatch({type:CREATE_PRODUCT_REQUEST})

        const {data}=await api.post(`/api/admin/products/`,product);
        console.log("create data",data)
        dispatch({
            type:CREATE_PRODUCT_SUCCESS,
            payload:data,
        })
    } catch (error) {
        dispatch({type:CREATE_PRODUCT_FAILURE,payload:error.message})
    }
}

export const deleteProduct = (productId) => async (dispatch) => {
  try {
    dispatch({ type: DELETE_PRODUCT_REQUEST });

    const response = await api.delete(
      `${API_BASE_URL}/api/admin/products/${productId}/delete`
    );

    if (response.data?.status) {
      dispatch({
        type: DELETE_PRODUCT_SUCCESS,
        payload: productId,
      });
      return { success: true };
    } else {
      dispatch({
        type: DELETE_PRODUCT_FAILURE,
        payload: response.data?.message || "Không thể xóa sản phẩm.",
      });
      return {
        success: false,
        orders: response.data?.orders || [],
        message: response.data?.message,
      };
    }
  } catch (error) {
    const orders = error.response?.data?.orders || [];
    const message =
      error.response?.data?.message ||
      "Không thể xóa sản phẩm do có đơn hàng liên quan.";
    dispatch({ type: DELETE_PRODUCT_FAILURE, payload: message });
    return { success: false, orders, message };
  }
};






export const updateProduct = (productId, updatedData) => async (dispatch) => {
  try {
    dispatch({ type: UPDATE_PRODUCT_REQUEST });

    const { data } = await api.put(
      `/api/admin/products/${productId}/update`,
      updatedData
    );

    dispatch({ type: UPDATE_PRODUCT_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: UPDATE_PRODUCT_FAILURE,
      payload: error.response?.data || error.message,
    });
  }
};



