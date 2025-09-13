import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../Api/axiosInstance/axiosInstance";
import { end_point } from "../../Api/api_url";
let { register } = end_point;
let { login, logout, List, Add, Editdescription, Edit } = end_point;
export const reg_user = createAsyncThunk("newuser/reg_user", async (data) => {
  let res = await axiosInstance.post(register, data);
  return res?.data;
});
export const log_user = createAsyncThunk("loguser/log_user", async (data) => {
  let res = await axiosInstance.post(login, data);
  return res?.data;
});
export const logout_user = createAsyncThunk("logout/logout_user", async () => {
  let res = await axiosInstance.post(logout);
  return res?.data;
});
export const get_userlist = createAsyncThunk(
  "userlist/get_userlist",
  async () => {
    let res = await axiosInstance.get(List);
    return res?.data;
  }
);
export const strems_add = createAsyncThunk(
  "addstrem/strem_add",
  async (formdata) => {
    let res = await axiosInstance.post(Add, formdata);
    return res?.data;
  }
);
export const update_description = createAsyncThunk(
  "desupdate/update_description",
  async ({ id, data }) => {
    let res = await axiosInstance.patch(`${Editdescription}${id}/`, data);
    return res?.data;
  }
);
export const Editall = createAsyncThunk(
  "editing/Editall",
  async ({ id, data }) => {
    let res = await axiosInstance.patch(`${Edit}${id}/`, data);
    return res?.data;
  }
);

let intialvalue = { users: [], userList: [], isLoading: false, error: null };
export const crud_slice = createSlice({
  name: "newuser",
  initialState: intialvalue,
  extraReducers: (builder) => {
    builder.addCase(reg_user.pending, (state, action) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(reg_user.fulfilled, (state, action) => {
      state.isLoading = false;
      state.users = action.payload;
    });
    builder.addCase(reg_user.rejected, (state, action) => {
      state.isLoading = false;
      state.users = [];
      state.error = action.error.message;
    });
    //Login
    builder.addCase(log_user.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(log_user.fulfilled, (state, action) => {
      state.isLoading = false;
      state.users = action.payload;
      state.error = null;
    });
    builder.addCase(log_user.rejected, (state, action) => {
      state.isLoading = false;
      state.users = [];
      state.error = action.error.message;
    });
    //Logout
    builder.addCase(logout_user.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(logout_user.fulfilled, (state, action) => {
      state.isLoading = false;
      state.users = action.payload;
      state.error = null;
    });
    builder.addCase(logout_user.rejected, (state, action) => {
      state.isLoading = false;
      state.users = [];
      state.error = action.error.message;
    });
    //ADD strems
    builder.addCase(strems_add.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(strems_add.fulfilled, (state, action) => {
      state.isLoading = false;
      state.userList.push(action.payload);
      state.error = null;
    });
    builder.addCase(strems_add.rejected, (state, action) => {
      state.isLoading = false;
      // state.users = []
      state.error = action.error.message;
    });
    //update description
    builder.addCase(update_description.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(update_description.fulfilled, (state, action) => {
      state.isLoading = false;
      let idx = state.userList.findIndex((s) => s.id === action.payload.id);
      if (idx !== -1) {
        state.userList[idx] = {
          ...state.userList[idx],
          ...action.payload,
        };
      }
    });
    builder.addCase(update_description.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message;
    });
    //Editing
    builder.addCase(Editall.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(Editall.fulfilled, (state, action) => {
      state.isLoading = false;
      let idx = state.userList.findIndex((s) => s.id === action.payload.id);
      if (idx !== -1) {
        state.userList[idx] = {
          ...state.userList[idx],
          ...action.payload,
        };
      }
      
    });
    builder.addCase(Editall.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message
    });

    //userlist
    builder.addCase(get_userlist.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(get_userlist.fulfilled, (state, action) => {
      state.isLoading = false;
      state.userList = action.payload.streams || [];
      state.error = null;
    });
    builder.addCase(get_userlist.rejected, (state, action) => {
      state.isLoading = false;
      state.users = [];
      state.error = action.error.message;
    });
  },
});
export default crud_slice.reducer;
