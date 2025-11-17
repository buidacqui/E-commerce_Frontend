import {
  ADD_ITEM_TO_CART_REQUEST,
  ADD_ITEM_TO_CART_SUCCESS,
  ADD_ITEM_TO_CART_FAILURE,
  GET_CART_REQUEST,
  GET_CART_SUCCESS,
  GET_CART_FAILURE,
  REMOVE_CART_ITEM_REQUEST,
  REMOVE_CART_ITEM_SUCCESS,
  REMOVE_CART_ITEM_FAILURE,
  UPDATE_CART_ITEM_REQUEST,
  UPDATE_CART_ITEM_SUCCESS,
  UPDATE_CART_ITEM_FAILURE,
} from "../Cart/ActionType";
const initialState = {
  cart: null,
  loading: false,
  error: null,
  cartItems:[],
  guestCart: [],
};

export const cartReducer = (state = initialState, action) => {
  switch (action.type) {
  case ADD_ITEM_TO_CART_REQUEST:
    return {
      ...state,
      loading: true,
      error: null,
    };

  case ADD_ITEM_TO_CART_SUCCESS:
    return {
      ...state,
      cartItems: [...state.cartItems, action.payload.cartItems],
      loading: false,
    };

  case ADD_ITEM_TO_CART_FAILURE:
    return {
      ...state,
      loading: false,
      error: action.payload,
    };

  case GET_CART_REQUEST:
    return {
      ...state,
      loading: true,
      error:null,
    };

  case GET_CART_SUCCESS:
     return {
    ...state,
    cart: action.payload, // ghi đè, không nối thêm
    cartItems: action.payload.cartItems, // nếu bạn lưu riêng
  };

  case GET_CART_FAILURE:
    return {
      ...state,
      loading: false,
      error: action.payload,
    };
  case REMOVE_CART_ITEM_REQUEST:
  case UPDATE_CART_ITEM_REQUEST:
    return {
      ...state,
      loading: true,
      error:null,
    };

  // Khi xóa sản phẩm thành công
  case REMOVE_CART_ITEM_SUCCESS:
    return {
      ...state,
      deleteCartItem: action.payload,
      loading: false,
    };

  // Khi cập nhật sản phẩm trong giỏ hàng thành công
  case UPDATE_CART_ITEM_SUCCESS:
    return {
      ...state,
      updateCartItem: action.payload,
      loading: false,
    };

  // Khi xóa sản phẩm thất bại
  case REMOVE_CART_ITEM_FAILURE:
  // Khi cập nhật sản phẩm thất bại
  case UPDATE_CART_ITEM_FAILURE:
    return {
      ...state,
      loading: false,
      error: action.payload,
    };
  default:
    return state;

    case "GUEST_CART_UPDATED":
  return {
    ...state,
    guestCart: action.payload,
  };

    
}

};
