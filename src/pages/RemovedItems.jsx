import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRemovedItems } from '../actions';

const RemovedItems = () => {
    const dispatch = useDispatch();
    const removedItems = useSelector(state => state.removedItems);

    useEffect(() => {
        dispatch(fetchRemovedItems());
    }, [dispatch]);

    const totalRemovedItems = removedItems.reduce((total, item) => total + item.itemQuantity, 0);

    return (
        <div>
            <h1>Removed Items</h1>
            <ul>
                {removedItems.map((item, index) => (
                    <li key={index}>
                        {item.itemName}: {item.itemQuantity}
                    </li>
                ))}
            </ul>
            <p>Total Removed Items: {totalRemovedItems}</p>
        </div>
    )
}

export default RemovedItems;