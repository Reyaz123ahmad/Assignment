import { supabase, supabaseAdmin } from '../config/supabase.js';

export const getStats = async (req, res) => {
  try {
    const businessId = req.businessId;

    const { data, error } = await supabaseAdmin
      .rpc('get_business_stats', { business_id: businessId });

    if (error) {
      const startOfMonth = new Date();
      startOfMonth.setDate(1);
      startOfMonth.setHours(0, 0, 0, 0);

      const { data: customers, error: queryError } = await supabaseAdmin
        .from('customers')
        .select('status, sale_amount')
        .eq('business_id', businessId)
        .gte('created_at', startOfMonth.toISOString());

      if (queryError) throw queryError;

      const stats = {
        total_customers_this_month: customers.length,
        pending: customers.filter(c => c.status === 'pending').length,
        sent: customers.filter(c => c.status === 'sent').length,
        cancelled: customers.filter(c => c.status === 'cancelled').length,
        total_sale_amount_this_month: customers.reduce((sum, c) => sum + c.sale_amount, 0),
        average_sale_amount: customers.length > 0
          ? customers.reduce((sum, c) => sum + c.sale_amount, 0) / customers.length
          : 0
      };

      return res.status(200).json(stats);
    }

    res.status(200).json(data);
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
};