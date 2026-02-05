import { api } from "../../config/apiConfig";
import { createAsyncThunk } from "@reduxjs/toolkit"; // Import createAsyncThunk
import {
  CREATE_PAYMENT_FAILURE,
  CREATE_PAYMENT_REQUEST,
  UPDATE_PAYMENT_FAILURE,
  UPDATE_PAYMENT_REQUEST,
} from "./ActionType";

// Existing createPayment and updatePayment are fine, but let's make codPayment a proper thunk
export const createPayment = createAsyncThunk(
  "payment/createPayment",
  async (orderId, { rejectWithValue }) => {
    try {
      const { data } = await api.post(`api/payments/${orderId}`, {});
      console.log("Payment link data:", data);
      // The `data` object is what will be returned as the fulfilled payload.
      return data;
    } catch (error) {
      console.error("Failed to create payment:", error);
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// 💖 Refactor `codPayment` to use createAsyncThunk
export const codPayment = createAsyncThunk(
  "payment/codPayment",
  async (orderId, { rejectWithValue }) => {
    try {
      const { data } = await api.post(`/api/payments/cod/${orderId}`);
      console.log("COD payment data:", data);
      alert("Order placed with Cash on Delivery ❤️");
      return data; // This will become the `action.payload` on success
    } catch (error) {
      alert("Failed to place COD order.");
      return rejectWithValue(error.message);
    }
  }
);

export const updatePayment = (paymentId, orderId) => async (dispatch) => {
  dispatch({ type: UPDATE_PAYMENT_REQUEST });
  try {
    const { data } = await api.get(
      `api/payments?payment_id=${paymentId}&order_id=${orderId}`,
      {}
    );
    console.log("update payment : ", data);
  } catch (error) {
    dispatch({ type: UPDATE_PAYMENT_FAILURE, payload: error.message });
    console.error("Payment update failed:", error);
  }
};