import { useState } from "react";

// Functional component definition
function Mycomponent(){

    // State variables to manage form inputs
    const [name, setName] = useState("Guest");     // Stores user's name
    const [quantity, setQuantity] = useState(1);   // Stores product quantity
    const [comment, setComment] = useState("");    // Stores delivery instructions
    const [payment, setPayment] = useState("");    // Stores selected payment method
    const [shipping, setShipping] = useState("");  // Stores selected shipping option

    // Event handler to update 'name' when input changes
    function handleNameChange(event){
        setName(event.target.value);
    }

    // Event handler to update 'quantity' when input changes
    function handleQuantityChange(event){
        setQuantity(event.target.value);
    }

    // Event handler to update 'comment' when textarea changes
    function handleCommentChange(event){
        setComment(event.target.value);
    }

    // Event handler to update 'payment' when dropdown changes
    function handlePaymentChange(event){
        setPayment(event.target.value);
    }

    // Event handler to update 'shipping' when radio button changes
    function handleShippingChange(event){
        setShipping(event.target.value);
    }

    return(
        <div>
            {/* Input for name */}
            <input value={name} onChange={handleNameChange}></input>
            <p>Name: {name}</p>

            {/* Input for quantity (numeric) */}
            <input value={quantity} onChange={handleQuantityChange} type="number"/>
            <p>Quantity: {quantity}</p>

            {/* Textarea for delivery instructions */}
            <textarea 
                value={comment} 
                onChange={handleCommentChange} 
                placeholder="Enter delivery instructions"
            />
            <p>Comment: {comment}</p>

            {/* Dropdown for payment method */}
            <select value={payment} onChange={handlePaymentChange}>
                <option value="">Select an option</option>
                <option value="Visa">Visa</option>
                <option value="Mastercard">Mastercard</option>
                <option value="Giftcard">Giftcard</option>
            </select>
            <p>Payment: {payment}</p>

            {/* Radio buttons for shipping option */}
            <label>
                <input 
                    type="radio" 
                    value="Pick Up" 
                    checked={shipping === "Pick Up"} 
                    onChange={handleShippingChange}
                />
                Pick Up
            </label><br />
            
            <label>
                <input 
                    type="radio" 
                    value="Delivery" 
                    checked={shipping === "Delivery"} 
                    onChange={handleShippingChange}
                />
                Delivery
            </label>
            <p>Shipping: {shipping}</p>
        </div>
    )
}

export default Mycomponent;
