export const FETCH_INVENTORY_SUCCESS = 'FETCH_INVENTORY_SUCCESS';
export const FETCH_REMOVED_SUCCESS = 'FETCH_REMOVED_SUCCESS';
export const ADD_ITEM_SUCCESS = 'ADD_ITEM_SUCCESS';
export const REMOVE_ITEM_SUCCESS = 'REMOVE_ITEM_SUCCESS';

const API_FETCH_INVENTORY = 'https://inventory-storage-app-backend-student-neog.replit.app/storage-items';
const API_FETCH_REMOVED = 'https://inventory-storage-app-backend-student-neog.replit.app/dispatched-from-store';
const API_ADD_TO_STORAGE = 'https://inventory-storage-app-backend-student-neog.replit.app/add-to-store';
const API_REMOVE_FROM_STORAGE = 'https://inventory-storage-app-backend-student-neog.replit.app/remove-from-store';

export const fetchInventory = () => async (dispatch) => {
  try {
    const response = await fetch(API_FETCH_INVENTORY);
    const data = await response.json();
    dispatch({ type: FETCH_INVENTORY_SUCCESS, payload: data });
  } catch (error) {
    console.error('Error fetching inventory:', error);
  }
};

export const fetchRemovedItems = () => async (dispatch) => {
  try {
    const response = await fetch(API_FETCH_REMOVED);
    const data = await response.json();
    dispatch({ type: FETCH_REMOVED_SUCCESS, payload: data });
  } catch (error) {
    console.error('Error fetching removed items:', error);
  }
};

export const addItemToStore = (item) => async (dispatch) => {
  try {
    const response = await fetch(API_ADD_TO_STORAGE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(item)
    });
    if (response.ok) {
      const data = await response.json();
      dispatch({ type: ADD_ITEM_SUCCESS, payload: data });
      alert('Item added successfully');
    }
  } catch (error) {
    console.error('Error adding item:', error);
  }
};

export const removeItemFromStore = (item) => async (dispatch) => {
  try {
    const response = await fetch(API_REMOVE_FROM_STORAGE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(item)
    });
    if (response.ok) {
      const data = await response.json();
      dispatch({ type: REMOVE_ITEM_SUCCESS, payload: data });
      alert('Item removed successfully');
    }
  } catch (error) {
    console.error('Error removing item:', error);
  }
};

