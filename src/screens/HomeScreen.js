import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import ProductCard from '../components/ProductCard';
import PrimaryButton from '../components/PrimaryButton';
import AddProductModal from '../components/AddProductModal';
import { colors } from '../theme';
import { Alert } from 'react-native';
import TopToast from '../components/TopToast';
import { supabase } from '../services/supabase.example';
import { getOrCreateOpenCart, fetchCartItems, upsertCartItem, removeCartItem } from '../services/cartService';

// products will be loaded from Supabase

export default function HomeScreen({ navigation }){
  const [cart, setCart] = useState({});
  const [cartId, setCartId] = useState(null);
  const [user, setUser] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [pendingItems, setPendingItems] = useState({}); // map id -> qty
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);

  const add = (item, qty = 1) => setCart(c => ({...c, [item.id]: (c[item.id]||0) + qty }));
  const reloadCartFromDb = async (explicitCartId) => {
    const idToUse = explicitCartId || cartId;
    if(!idToUse) return;
    try{
      const items = await fetchCartItems(idToUse);
      const next = {};
      (items || []).forEach(i => { next[i.product_id] = i.quantity; });
      setCart(next);
    }catch(err){
      console.warn('reloadCartFromDb err', err);
    }
  };

  const increase = async (id) => {
    // if we have persistent cart, update DB
    const qty = (cart[id] || 0) + 1;
    const product = products.find(p => p.id === id);
    if(cartId && product){
      await upsertCartItem(cartId, id, qty, product.price);
      await reloadCartFromDb();
    } else {
      setCart(c => ({...c, [id]: qty}));
    }
  };

  const decrease = async (id) => {
    const cur = cart[id] || 0;
    if(cur <= 1){
      if(cartId){
        await removeCartItem(cartId, id);
        await reloadCartFromDb();
      } else {
        const next = {...cart}; delete next[id]; setCart(next);
      }
      return;
    }
    const qty = cur - 1;
    const product = products.find(p => p.id === id);
    if(cartId && product){
      await upsertCartItem(cartId, id, qty, product.price);
      await reloadCartFromDb();
    } else {
      setCart(c => ({...c, [id]: qty}));
    }
  };

  const requestPending = (item) => setPendingItems(p => ({ ...p, [item.id]: (p[item.id] || 1) }));
  const cancelPending = (item) => setPendingItems(p => { const next = {...p}; delete next[item.id]; return next; });
  const increasePending = (item) => setPendingItems(p => ({ ...p, [item.id]: (p[item.id] || 1) + 1 }));
  const decreasePending = (item) => setPendingItems(p => {
    const next = {...p};
    const v = (next[item.id] || 1) - 1;
    if(v <= 0) delete next[item.id]; else next[item.id] = v;
    return next;
  });

  const confirmPending = () => {
    (async () => {
      const ids = Object.keys(pendingItems);
      if(ids.length === 0) return;
      // require auth to persist
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      if(!currentUser){
        // ask to login
        setToastMessage('Faça login para confirmar as adições');
        setToastVisible(true);
        setTimeout(() => setToastVisible(false), 2500);
        if(navigation && navigation.navigate) navigation.navigate('Auth');
        return;
      }
      try{
        // ensure we have cartId
        let currentCartId = cartId;
        if(!currentCartId){
          const cartObj = await getOrCreateOpenCart();
          currentCartId = cartObj.id;
          setCartId(currentCartId);
        }
        for(const id of ids){
          const item = products.find(m => m.id === id);
          const qty = pendingItems[id] || 1;
          if(item) await upsertCartItem(currentCartId, id, qty, item.price);
        }
        // reload cart
        await reloadCartFromDb(currentCartId);
        setPendingItems({});
        const msg = `${ids.length} item(ns) adicionados ao carrinho`;
        setToastMessage(msg);
        setToastVisible(true);
        setTimeout(() => setToastVisible(false), 3000);
      }catch(err){
        setToastMessage(err.message || 'Erro ao confirmar pendentes');
        setToastVisible(true);
      }
    })();
  };

  const pendingCount = Object.keys(pendingItems).length;

  // fetch products from Supabase
  const loadProducts = async () => {
    setLoadingProducts(true);
    try{
      const res = await supabase
        .from('products')
        .select('id, title, price, image_url, is_active, created_at');
      console.log('loadProducts response', res);
      const data = res.data || res;
      const error = res.error || null;
      if(error){
        setToastMessage(error.message || 'Erro ao carregar produtos');
        setToastVisible(true);
      } else {
        const mapped = (data || [])
          .filter(p => p.is_active !== false)
          .sort((a,b) => new Date(b.created_at) - new Date(a.created_at))
          .map(p => ({ id: p.id, title: p.title, price: Number(p.price), image: p.image_url || 'https://via.placeholder.com/200' }));
        setProducts(mapped);
      }
    }catch(err){
      console.error('loadProducts exception', err);
      setToastMessage(err.message || 'Erro ao carregar produtos');
      setToastVisible(true);
    }
    setLoadingProducts(false);
  };

  // load products initially and whenever the screen is focused
  useEffect(() => {
    loadProducts();
    const unsub = navigation.addListener('focus', () => {
      loadProducts();
    });
    return unsub;
  }, [navigation]);

  // on mount, if user is authenticated, ensure we have cart and load it
  useEffect(() => {
    (async () => {
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      if(currentUser){
        setUser(currentUser);
        try{
          const cartObj = await getOrCreateOpenCart();
          setCartId(cartObj.id);
          await reloadCartFromDb(cartObj.id);
        }catch(err){
          console.warn('init cart err', err);
        }
      }
    })();
  }, []);

  return (
    <SafeAreaView style={{flex:1, backgroundColor: '#F5F5F5'}}>
      <View style={styles.header}>
        <Text style={styles.logo}>Mercado</Text>
        <View style={styles.headerRight}>
          <Text style={styles.cart}>Carrinho: {Object.values(cart).reduce((a,b)=>a+b,0)}</Text>
          <PrimaryButton label="Cadastrar Produto" onPress={() => setShowAddModal(true)} style={styles.smallButton} />
        </View>
      </View>
      {/* Modal local para cadastro */}
      <AddProductModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={async (product) => {
            // insert new product into supabase and reload list
            const payload = {
              title: product.name,
              // coerce price to number to avoid type issues
              price: Number(product.price) || 0,
              image_url: product.image || null,
              is_active: true
            };
            try{
              // debug: log current auth user/session
              const { data: { user: currentUser } } = await supabase.auth.getUser();
              console.log('currentUser before insert', currentUser);

              const res = await supabase.from('products').insert([payload]).select();
              console.log('insert product response', res);
              try{ Alert.alert('Debug insert response', JSON.stringify(res)); }catch(e){ /* ignore */ }

              // handle common supabase response shapes
              const data = res && (res.data || res) ;
              const error = res && (res.error || (res.status && res.status >= 400 ? new Error('Insert failed') : null));

              if(error){
                const msg = (error.message || error.error_description || JSON.stringify(error)) || 'Erro ao cadastrar produto';
                setToastMessage(msg);
                setToastVisible(true);
                // show alert with full response to help debugging
                try{ Alert.alert('Erro ao inserir', JSON.stringify(res)); }catch(e){ /* ignore UI errors */ }
                return;
              }

              // success - try to extract inserted record id for confirmation
              let inserted = null;
              if(Array.isArray(data) && data.length) inserted = data[0];
              else if(data && data.id) inserted = data;

              setShowAddModal(false);
              setToastMessage('Produto cadastrado com sucesso' + (inserted && inserted.id ? ` (id: ${inserted.id})` : ''));
              setToastVisible(true);

              // reload products
              await loadProducts();
            }catch(err){
              console.error('insert product exception', err);
              try{ Alert.alert('Erro ao cadastrar', err.message || JSON.stringify(err)); }catch(e){ /* ignore UI */ }
              setToastMessage(err.message || 'Erro ao cadastrar produto');
              setToastVisible(true);
            }
          }}
      />
      <FlatList
        contentContainerStyle={{padding:16}}
        data={products}
  keyExtractor={i=>String(i.id)}
        renderItem={({item}) => (
          <ProductCard
            item={item}
            quantity={cart[item.id] || 0}
            onIncrease={() => increase(item.id)}
            onDecrease={() => decrease(item.id)}
            pending={!!pendingItems[item.id]}
            pendingQty={pendingItems[item.id] || 1}
            onRequestPending={() => requestPending(item)}
            onCancelPending={() => cancelPending(item)}
            onIncreasePending={() => increasePending(item)}
            onDecreasePending={() => decreasePending(item)}
          />
        )}
        ListFooterComponent={() => (
          pendingCount > 0 ? (
            <View style={{padding:16}}>
              <PrimaryButton label={`Confirmar adições (${pendingCount})`} onPress={confirmPending} />
            </View>
          ) : null
        )}
      />
      <TopToast visible={toastVisible} message={toastMessage} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ 
  header:{
    flexDirection:'row', 
    justifyContent:'space-between', 
    alignItems:'center', 
    padding:16
  }, 
  logo:{
    fontSize:20, 
    fontWeight:'700', 
    color: colors.primary 
  }, 
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  cart:{
    color:'#777',
    marginRight: 8
  },
  smallButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8
  }
});
