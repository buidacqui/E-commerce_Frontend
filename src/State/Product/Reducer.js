import {
  FIND_PRODUCTS_REQUEST,
  FIND_PRODUCT_BY_ID_REQUEST,
  FIND_PRODUCTS_SUCCESS,
  FIND_PRODUCT_BY_ID_SUCCESS,
  FIND_PRODUCTS_FAILURE,
  FIND_PRODUCT_BY_ID_FAILURE,
  DELETE_PRODUCT_SUCCESS,
  CREATE_PRODUCT_SUCCESS,
  CREATE_PRODUCT_FAILURE,
  UPDATE_PRODUCT_REQUEST,
  UPDATE_PRODUCT_SUCCESS,
  UPDATE_PRODUCT_FAILURE,
} from "./Actiontype";

const initialState = {
  products: { content: [] }, // ✅ để tránh lỗi undefined
  product: null,
  loading: false,
  error: null,
};

export const customerProductReducer = (state = initialState, action) => {
  switch (action.type) {
    case FIND_PRODUCTS_REQUEST:
    case FIND_PRODUCT_BY_ID_REQUEST:
      return { ...state, loading: true, error: null };

    // ✅ lưu đúng dữ liệu trả về từ backend
    case FIND_PRODUCTS_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        products: action.payload, // có content, totalPages, v.v.
      };

    case FIND_PRODUCT_BY_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        product: action.payload,
      };

    // ✅ khi tạo mới sản phẩm, cập nhật luôn mảng content
    case CREATE_PRODUCT_SUCCESS:
      return {
        ...state,
        loading: false,
        createdProduct: action.payload,
        products: {
          ...state.products,
          content: [action.payload, ...(state.products?.content || [])], // thêm vào đầu danh sách
        },
      };

    case "RESET_CREATED_PRODUCT":
      return { ...state, product: null };

    // ✅ khi xóa, loại bỏ sản phẩm trong content
    case DELETE_PRODUCT_SUCCESS:
      return {
        ...state,
        loading: false,
        deletedProduct: action.payload,
        products: {
          ...state.products,
          content: state.products.content.filter(
            (p) => p.id !== action.payload
          ),
        },
      };

    case FIND_PRODUCTS_FAILURE:
    case FIND_PRODUCT_BY_ID_FAILURE:
    case CREATE_PRODUCT_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
    case UPDATE_PRODUCT_REQUEST:
      return { ...state, loading: true };

    case UPDATE_PRODUCT_SUCCESS:
      return {
        ...state,
        loading: false,
        product:
          state.product && state.product.id === action.payload.id
            ? action.payload
            : state.product, // ✅ cập nhật luôn product đang xem
        products: {
          ...state.products,
          content: state.products.content.map((p) =>
            p.id === action.payload.id ? action.payload : p
          ),
        },
      };
      return {
        ...state,
        loading: false,
        products: {
          ...state.products,
          content: state.products.content.map((p) =>
            p.id === action.payload.id ? action.payload : p
          ),
        },
      };

    case UPDATE_PRODUCT_FAILURE:
      return { ...state, loading: false, error: action.payload };
  }
};
