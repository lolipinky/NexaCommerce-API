import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";


export const addToCart = async(req, res)=> {
    try{
        const userId = req.user.userId;
        const { productId, quantity }= req.body

        const productExists = await Product.findById(productId)

        if(!productExists){
            return res.status(404).json({message: "product not found"})
        }

        let cart = await Cart.findOne({ user: userId})

        if(!cart){
            cart = await Cart.create({
                user: userId,
                items: [{ product: productId, quantity}]
            });
        } else{
            const itemIndex = cart.items.findIndex(
                (item) => item.product.toString() === productId
            );

            if(itemIndex > -1) {
                cart.items[itemIndex].quantity += quantity;
            } else {
                cart.items.push({ product: productId, quantity});
            }
            await cart.save();
        }

        res.status(200).json({message: "Item added to cart", 
        cart,})

    }catch(error){
        res.status(500).json({ message: error.message }); 
    }
}

export const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.userId })
      .populate("items.Product");

    if (!cart) {
      return res.status(200).json({ items: [] });
    }

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.user.userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    await cart.save();

    res.json({ message: "Item removed", cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const clearCart = async (req, res) => {
  try {
    await Cart.findOneAndDelete({ user: req.user.userId });
    res.json({ message: "Cart cleared" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



