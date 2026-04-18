import { legacy_createStore as createStore, applyMiddleware } from "redux";
import reducer from "./reducer";

const thunkMiddleware = ({ dispatch, getState }) => next => action => {
  if (typeof action === 'function') {
    return action(dispatch, getState);
  }
  return next(action);
};

const store = createStore(reducer, applyMiddleware(thunkMiddleware));

export default store;
