
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchInventory } from '../actions';

const Inventory = () => {
    const dispatch = useDispatch();
    const inventory = useSelector(state => state.inventory);

    useEffect(() => {
        dispatch(fetchInventory());
    }, [dispatch]);

    const totalInventoryItems = inventory.reduce((total, item) => total + item.itemQuantity, 0);

    return (
        <div>
            <h1>Inventory</h1>
            <ul>
                {inventory.map((item, index) => (
                    <li key={index}>
                        {item.itemName}: {item.itemQuantity}
                    </li>
                ))}
            </ul>
            <p>Total Inventory Items: {totalInventoryItems}</p>
        </div>
    )
}

export default Inventory;