require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const supabaseUrl = process.env.SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_KEY || 'your-service-key';
const supabase = createClient(supabaseUrl, supabaseKey);

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'babycloud123';

app.use((req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader === ADMIN_PASSWORD) {
    next();
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
});

app.get('/api/products', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('id', { ascending: true });
    
    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const { name, category, price, stock } = req.body;
    const { data, error } = await supabase
      .from('products')
      .insert([{ name, category, price, stock }])
      .select();
    
    if (error) throw error;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, price, stock } = req.body;
    const { data, error } = await supabase
      .from('products')
      .update({ name, category, price, stock })
      .eq('id', id)
      .select();
    
    if (error) throw error;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/create-bill', async (req, res) => {
  console.log('Create bill request:', req.body);
  try {
    const { customerName, customerPhone, items, courierCharge, totalAmount } = req.body;
    
    const { data: billData, error: billError } = await supabase
      .from('sales')
      .insert([{
        customer_name: customerName,
        customer_phone: customerPhone,
        items: items,
        courier_charge: courierCharge,
        total_amount: totalAmount,
        created_at: new Date().toISOString()
      }])
      .select();
    
    if (billError) throw billError;
    
    for (const item of items) {
      const { error: stockError } = await supabase
        .from('products')
        .update({ stock: item.stock - item.quantity })
        .eq('id', item.id);
      
      if (stockError) throw stockError;
    }
    
    res.json({ success: true, bill: billData[0] });
  } catch (err) {
    console.error('Create bill error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/sales', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('sales')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/low-stock', async (req, res) => {
  try {
    const threshold = parseInt(req.query.threshold) || 3;
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .lte('stock', threshold)
      .order('stock', { ascending: true });
    
    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Baby Cloud server running on port ${PORT}`);
});
