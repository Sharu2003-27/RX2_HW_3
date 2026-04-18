import { FETCH_INVENTORY_SUCCESS, FETCH_REMOVED_SUCCESS, ADD_ITEM_SUCCESS, REMOVE_ITEM_SUCCESS } from './actions';

const initialState = {
    inventory: [],
    removedItems: [],
}

const reducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_INVENTORY_SUCCESS:
            return {
                ...state,
                inventory: action.payload
            };
        case FETCH_REMOVED_SUCCESS:
            return {
                ...state,
                removedItems: action.payload
            };
        case ADD_ITEM_SUCCESS:
            return {
                ...state,
                inventory: [...state.inventory, action.payload]
            };
        case REMOVE_ITEM_SUCCESS:
            return {
                ...state,
                removedItems: [...state.removedItems, action.payload]
            };
        default:
            return state;
    }
}

export default reducer;