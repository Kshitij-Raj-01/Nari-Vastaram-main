import { createOrder, getOrderById, setSelectedAddress } from "./Action";

const initialState = {
  orders: [],
  order: null,
  error: null,
  loading: false,
  selectedAddress: null,
};

export const orderReducer = (state = initialState, action) => {
  // Use a fallback for the action types to prevent the initial state check from failing
  switch (action.type) {
    case createOrder.pending?.type: // Use optional chaining to safely access 'type'
    case getOrderById.pending?.type:
      return { ...state, loading: true, error: null };

    case createOrder.fulfilled?.type:
    case getOrderById.fulfilled?.type:
      return {
        ...state,
        loading: false,
        order: action.payload,
        error: null,
      };

    case createOrder.rejected?.type:
    case getOrderById.rejected?.type:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case setSelectedAddress:
      return { ...state, selectedAddress: action.payload };

    default:
      return state;
  }
};