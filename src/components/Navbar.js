import React, { useContext } from 'react';
import { AppBar, Toolbar, Typography, IconButton, Badge, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountCircle from '@mui/icons-material/AccountCircle';
import { CartContext } from '../ecommerce/contexts/CartContext';
import { AuthContext } from '../ecommerce/contexts/AuthContext';

// Navigation bar updated for e-commerce: store links, cart badge and profile
export default function Navbar() {
  const { cart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }} component={RouterLink} to="/" style={{ textDecoration: 'none', color: 'inherit' }}>ShopUI</Typography>
        <Button color="inherit" component={RouterLink} to="/products">Products</Button>
        <Button color="inherit" component={RouterLink} to="/checkout">Checkout</Button>
        <IconButton color="inherit" component={RouterLink} to="/cart">
          <Badge badgeContent={cart.items.length} color="secondary">
            <ShoppingCartIcon />
          </Badge>
        </IconButton>
        <IconButton color="inherit" component={RouterLink} to={user ? '/profile' : '/login'}>
          <AccountCircle />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
