
import jwt from 'jsonwebtoken';
import { supabaseAdmin } from '../config/supabase.js';

export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const { data: business, error } = await supabaseAdmin
      .from('businesses')
      .select('id, name, email')
      .eq('id', decoded.businessId)
      .single();

    if (error || !business) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    req.business = business;
    req.businessId = business.id;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};