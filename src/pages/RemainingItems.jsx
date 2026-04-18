import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchInventory, fetchRemovedItems } from '../actions';

const RemainingItems = () => {
    const dispatch = useDispatch();
    const inventory = useSelector(state => state.inventory);
    const removedItems = useSelector(state => state.removedItems);

    useEffect(() => {
        dispatch(fetchInventory());
        dispatch(fetchRemovedItems());
    }, [dispatch]);

    const totalInventoryItems = inventory.reduce((total, item) => total + item.itemQuantity, 0);
    const totalRemovedItems = removedItems.reduce((total, item) => total + item.itemQuantity, 0);
    const totalRemainingItems = totalInventoryItems - totalRemovedItems;

    return (
        <div>
            <h1>Remaining Items</h1>
            <p>Total Items in Inventory: {totalInventoryItems}</p>
            <p>Total Items Removed from Inventory: {totalRemovedItems}</p>
            <h2>Total Remaining Items in Inventory: {totalRemainingItems}</h2>
        </div>
    )
}

export default RemainingItems;