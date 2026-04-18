import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItemToStore, removeItemFromStore } from '../actions';

const AddNewItems = () => {
    const dispatch = useDispatch();
    const [itemName, setItemName] = useState('');
    const [itemQuantity, setItemQuantity] = useState('');
    const [entryType, setEntryType] = useState('Add to storage');

    const handleSubmit = (e) => {
        e.preventDefault();
        const itemData = {
            itemName,
            itemQuantity: Number(itemQuantity),
            entryType
        };

        if (entryType === 'Add to storage') {
            dispatch(addItemToStore(itemData));
        } else {
            dispatch(removeItemFromStore(itemData));
        }

        // Reset form
        setItemName('');
        setItemQuantity('');
    };

    return (
        <div>
            <h1>Inventory Admin App</h1>
            <form onSubmit={handleSubmit}>
                <label>Item Name:</label>
                <br />
                <input 
                    type="text" 
                    value={itemName} 
                    onChange={(e) => setItemName(e.target.value)} 
                    required 
                />
                <br /> <br />

                <label>Item Quantity:</label>
                <br />
                <input 
                    type="number" 
                    value={itemQuantity} 
                    onChange={(e) => setItemQuantity(e.target.value)} 
                    required 
                />
                <br /> <br />

                <label>Entry Type:</label>
                <br />
                <select value={entryType} onChange={(e) => setEntryType(e.target.value)}>
                    <option value="Add to storage">Add to Storage</option>
                    <option value="Remove from storage">Remove from Storage</option>
                </select>
                <br /> <br />

                <button type="submit">Add Item Data</button>
            </form>
        </div>
    )
}

export default AddNewItems;