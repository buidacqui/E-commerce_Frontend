// State/Address/Reducer.js
import {
  CREATE_USER_ADDRESS_REQUEST,
  CREATE_USER_ADDRESS_SUCCESS,
  CREATE_USER_ADDRESS_FAILURE,
  GET_USER_ADDRESS_REQUEST,
  GET_USER_ADDRESS_SUCCESS,
  GET_USER_ADDRESS_FAILURE,
} from "./ActionType";

const initialState = {
  loading: false,
  address: null,
  error: null,
};

export const addressReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_USER_ADDRESS_REQUEST:
    case GET_USER_ADDRESS_REQUEST:
      return { ...state, loading: true, error: null };

    case CREATE_USER_ADDRESS_SUCCESS:
    case GET_USER_ADDRESS_SUCCESS:
      return { ...state, loading: false, address: action.payload, error: null };

    case CREATE_USER_ADDRESS_FAILURE:
    case GET_USER_ADDRESS_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};
