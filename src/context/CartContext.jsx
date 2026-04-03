import { createContext, useContext, useState } from "react";

// 1)
const CartContext = createContext();

// 2)
export function CartProvider({ children }){
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (product) =>{
        setCartItems((prev)=>{
            const existing = prev.find((item)=> item.id === product.id);
            if(existing){
                return prev.map((item) =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
                );
            }
            return [...prev,{...product,quantity: 1}]
        });
    };

    const increaseQty = (id) =>{
        setCartItems((prev)=>{
            return prev.map((item)=>{
                return item.id === id ? {...item,quantity: item.quantity + 1} : item
            });
        });
    };

    const decreaseQty = (id) =>{
        
        setCartItems((prev)=>{
            const existing = prev.find((item)=> item.id === id);
                if(existing.quantity <= 1){
                    removeFromCart(id)
                }

            return prev.map((item)=>{
                return item.id === id ? {...item,quantity: item.quantity - 1} : item
            });
        });
    };

    const removeFromCart = (id) =>{
        setCartItems((prev)=>{
            return prev.filter((item)=>{
                return item.id !== id 
            });
        });
    };

    const clearCart = (id) =>{
        setCartItems([]);
    };

    const totalItems = () =>{
        //return cartItems.length;
        return cartItems.reduce((sum,item) => sum + item.quantity, 0)
    };

    const totalPrice = () =>{
        return cartItems.reduce((sum,item) => sum + item.price * item.quantity, 0)
    };


    return <CartContext.Provider value={{ cartItems,addToCart,increaseQty, decreaseQty,removeFromCart,clearCart,totalItems,totalItems,totalPrice }}>
        { children }
    </CartContext.Provider>
}

// 3)
export function useCart(){
    return useContext(CartContext);
}