import { supabase } from './supabase.example';

// Returns an open cart for the authenticated user, creating one if missing
export async function getOrCreateOpenCart() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');

  // try to get open cart
  const { data: carts, error: selErr } = await supabase
    .from('carts')
    .select('*')
    .eq('user_id', user.id)
    .eq('status', 'open')
    .limit(1);
  if (selErr) throw selErr;
  if (carts && carts.length) return carts[0];

  // create new cart
  const { data, error } = await supabase
    .from('carts')
    .insert([{ user_id: user.id, status: 'open' }])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function fetchCartItems(cartId) {
  const { data, error } = await supabase
    .from('cart_items')
    .select('product_id, quantity, unit_price')
    .eq('cart_id', cartId);
  if (error) throw error;
  return data || [];
}

// upsert an item (add or update quantity)
export async function upsertCartItem(cartId, productId, quantity, unitPrice) {
  const payload = {
    cart_id: cartId,
    product_id: productId,
    quantity,
    unit_price: unitPrice
  };
  const { data, error } = await supabase
    .from('cart_items')
    .upsert(payload, { onConflict: ['cart_id', 'product_id'] })
    .select();
  if (error) throw error;
  return data;
}

export async function removeCartItem(cartId, productId) {
  const { data, error } = await supabase
    .from('cart_items')
    .delete()
    .match({ cart_id: cartId, product_id: productId });
  if (error) throw error;
  return data;
}

export async function clearCart(cartId) {
  const { data, error } = await supabase
    .from('cart_items')
    .delete()
    .eq('cart_id', cartId);
  if (error) throw error;
  return data;
}
