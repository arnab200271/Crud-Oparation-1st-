import { configureStore } from "@reduxjs/toolkit";
import crudreduces from "../Slice/Slice";

let store = configureStore ({
  reducer: {
    reg: crudreduces,
  },
});
export default store;
