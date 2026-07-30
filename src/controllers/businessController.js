import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { supabase, supabaseAdmin} from '../config/supabase.js';
import { isValidEmail, isValidPassword } from '../utils/validators.js';






export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    if (!isValidPassword(password)) {
      return res.status(400).json({ 
        error: 'Password must be at least 8 characters and contain at least one number' 
      });
    }

    const { data: existingBusiness } = await supabase
      .from('businesses')
      .select('email')
      .eq('email', email)
      .single();

    if (existingBusiness) {
      return res.status(409).json({ 
        error: 'An account with this email already exists' 
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    // 🔥 YAHAN CHANGE - supabaseAdmin use karo (bypass RLS)
    const { data: business, error } = await supabaseAdmin  // 👈 Admin client
      .from('businesses')
      .insert([{ name, email, password_hash: hashedPassword }])
      .select('id, name, email')
      .single();

    if (error) throw error;

    const token = jwt.sign(
      { businessId: business.id, email: business.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Business registered successfully',
      token
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
};





export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Find business (service role client, so RLS won't block this)
    const { data: business, error } = await supabaseAdmin
      .from('businesses')
      .select('id, email, password_hash, name')
      .eq('email', email)
      .single();

    if (error || !business) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Compare password
    const isValid = await bcrypt.compare(password, business.password_hash);

    if (!isValid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate JWT
    const token = jwt.sign(
      { businessId: business.id, email: business.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({
      token,
      business: {
        id: business.id,
        email: business.email,
        name: business.name
      }
    });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ error: 'Login failed' });
  }
};