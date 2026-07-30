
import { supabaseAdmin } from '../config/supabase.js';
import { isValidWhatsApp, isValidAmount } from '../utils/validators.js';
import { getMinutesRemaining } from '../utils/helpers.js';

export const addCustomer = async (req, res) => {
  try {
    const { name, whatsapp_number, sale_amount } = req.body;
    const businessId = req.businessId;

    if (!isValidWhatsApp(whatsapp_number)) {
      return res.status(400).json({ error: 'WhatsApp number must be exactly 10 digits' });
    }

    if (!isValidAmount(sale_amount)) {
      return res.status(400).json({ error: 'Sale amount must be greater than zero' });
    }

    const scheduledTime = new Date();
    //scheduledTime.setHours(scheduledTime.getHours() + 2);
    scheduledTime.setMinutes(scheduledTime.getMinutes() + 2); // 2 minute baad, testing ke liye

    const { data: customer, error } = await supabaseAdmin
      .from('customers')
      .insert([{
        business_id: businessId,
        name,
        whatsapp_number,
        sale_amount,
        status: 'pending',
        scheduled_time: scheduledTime.toISOString()
      }])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json(customer);
  } catch (error) {
    console.error('Add customer error:', error);
    res.status(500).json({ error: 'Failed to add customer' });
  }
};

export const getCustomers = async (req, res) => {
  try {
    const businessId = req.businessId;
    const { status } = req.query;

    let query = supabaseAdmin
      .from('customers')
      .select('*')
      .eq('business_id', businessId)
      .order('created_at', { ascending: false });

    if (status) {
      query = query.eq('status', status);
    }

    const { data: customers, error } = await query;

    if (error) throw error;

    const customersWithMinutes = customers.map(customer => ({
      ...customer,
      minutes_remaining: getMinutesRemaining(customer.scheduled_time)
    }));

    res.status(200).json(customersWithMinutes);
  } catch (error) {
    console.error('Get customers error:', error);
    res.status(500).json({ error: 'Failed to fetch customers' });
  }
};

export const cancelCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const businessId = req.businessId;

    const { data: customer, error: fetchError } = await supabaseAdmin
      .from('customers')
      .select('*')
      .eq('id', id)
      .single();

    if (fetchError || !customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    if (customer.business_id !== businessId) {
      return res.status(403).json({ error: 'Unauthorised. This customer does not belong to your business.' });
    }

    if (customer.status === 'sent') {
      return res.status(400).json({ error: 'Message already sent. Cannot cancel.' });
    }

    if (customer.status === 'cancelled') {
      return res.status(400).json({ error: 'Already cancelled.' });
    }

    const { data: updated, error: updateError } = await supabaseAdmin
      .from('customers')
      .update({ status: 'cancelled', cancelled_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (updateError) throw updateError;

    res.status(200).json(updated);
  } catch (error) {
    console.error('Cancel customer error:', error);
    res.status(500).json({ error: 'Failed to cancel customer' });
  }
};