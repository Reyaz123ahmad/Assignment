


// import cron from 'node-cron';
// import { supabaseAdmin } from '../config/supabase.js';
// import { formatWhatsAppMessage } from '../utils/helpers.js';

// const sendWhatsAppMessage = async (customer, business) => {
//   try {
//     const message = formatWhatsAppMessage(
//       customer.name,
//       business.name,
//       business.id
//     );

//     if (process.env.WATI_API_URL && process.env.WATI_API_KEY) {
//       const response = await fetch(`${process.env.WATI_API_URL}/send`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${process.env.WATI_API_KEY}`
//         },
//         body: JSON.stringify({
//           number: customer.whatsapp_number,
//           message: message
//         })
//       });

//       if (!response.ok) {
//         throw new Error(`WATI API error: ${response.status}`);
//       }
//     } else {
//       console.log('========================================');
//       console.log('📱 WHATSAPP MESSAGE SIMULATION');
//       console.log('========================================');
//       console.log(`To: ${customer.whatsapp_number}`);
//       console.log(`Customer: ${customer.name}`);
//       console.log(`Business: ${business.name}`);
//       console.log('----------------------------------------');
//       console.log(message);
//       console.log('========================================\n');
//     }

//     return true;
//   } catch (error) {
//     console.error(`Failed to send WhatsApp to ${customer.whatsapp_number}:`, error);
//     return false;
//   }
// };

// const processPendingCustomers = async () => {
//   try {
//     console.log(`[${new Date().toISOString()}] 🔄 Running background job...`);

//     const { data: customers, error } = await supabaseAdmin
//       .from('customers')
//       .select(`
//         *,
//         businesses:business_id (
//           id,
//           name,
//           email
//         )
//       `)
//       .eq('status', 'pending')
//       .lt('scheduled_time', new Date().toISOString());

//     if (error) {
//       console.error('Error fetching pending customers:', error);
//       return;
//     }

//     if (customers.length === 0) {
//       console.log('No pending customers to process');
//       return;
//     }

//     console.log(`Found ${customers.length} pending customers`);

//     for (const customer of customers) {
//       try {
//         const sent = await sendWhatsAppMessage(customer, customer.businesses);

//         if (sent) {
//           await supabaseAdmin
//             .from('customers')
//             .update({ 
//               status: 'sent', 
//               sent_at: new Date().toISOString() 
//             })
//             .eq('id', customer.id);
          
//           console.log(`✅ Sent message to ${customer.name} (${customer.whatsapp_number})`);
//         } else {
//           console.log(`❌ Failed to send message to ${customer.name}`);
//         }
//       } catch (error) {
//         console.error(`Error processing customer ${customer.id}:`, error);
//         continue;
//       }
//     }

//     console.log(`[${new Date().toISOString()}] ✅ Background job completed`);
//   } catch (error) {
//     console.error('Background job error:', error);
//   }
// };

// export const startBackgroundJob = () => {
//   cron.schedule('*/5 * * * *', processPendingCustomers);
//   console.log('🔄 Background job scheduled (every 5 minutes)');
//   setTimeout(processPendingCustomers, 5000);
// };









import cron from 'node-cron';
import { supabaseAdmin } from '../config/supabase.js';
import { formatWhatsAppMessage } from '../utils/helpers.js';

const sendWhatsAppMessage = async (customer, business) => {
  try {
    const message = formatWhatsAppMessage(
      customer.name,
      business.name,
      business.id
    );

    // Check if real WATI credentials are configured (not placeholder)
    const hasWatiCredentials =
      process.env.WATI_API_URL &&
      process.env.WATI_API_KEY &&
      process.env.WATI_API_KEY !== 'your_wati_api_key';

    if (hasWatiCredentials) {
      const response = await fetch(`${process.env.WATI_API_URL}/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.WATI_API_KEY}`
        },
        body: JSON.stringify({
          number: customer.whatsapp_number,
          message: message
        })
      });

      if (!response.ok) {
        throw new Error(`WATI API error: ${response.status}`);
      }
    } else {
      console.log('========================================');
      console.log('📱 WHATSAPP MESSAGE SIMULATION');
      console.log('========================================');
      console.log(`To: ${customer.whatsapp_number}`);
      console.log(`Customer: ${customer.name}`);
      console.log(`Business: ${business.name}`);
      console.log('----------------------------------------');
      console.log(message);
      console.log('========================================\n');
    }

    return true;
  } catch (error) {
    console.error(`Failed to send WhatsApp to ${customer.whatsapp_number}:`, error);
    return false;
  }
};

const processPendingCustomers = async () => {
  try {
    console.log(`[${new Date().toISOString()}] 🔄 Running background job...`);

    const { data: customers, error } = await supabaseAdmin
      .from('customers')
      .select(`
        *,
        businesses:business_id (
          id,
          name,
          email
        )
      `)
      .eq('status', 'pending')
      .lt('scheduled_time', new Date().toISOString());

    if (error) {
      console.error('Error fetching pending customers:', error);
      return;
    }

    if (customers.length === 0) {
      console.log('No pending customers to process');
      return;
    }

    console.log(`Found ${customers.length} pending customers`);

    // Process each customer - Continue on failure
    for (const customer of customers) {
      try {
        const sent = await sendWhatsAppMessage(customer, customer.businesses);

        if (sent) {
          await supabaseAdmin
            .from('customers')
            .update({
              status: 'sent',
              sent_at: new Date().toISOString()
            })
            .eq('id', customer.id);

          console.log(`✅ Sent message to ${customer.name} (${customer.whatsapp_number})`);
        } else {
          console.log(`❌ Failed to send message to ${customer.name}`);
        }
      } catch (error) {
        // Continue with next customer - CRITICAL REQUIREMENT
        console.error(`Error processing customer ${customer.id}:`, error);
        continue;
      }
    }

    console.log(`[${new Date().toISOString()}] ✅ Background job completed`);
  } catch (error) {
    console.error('Background job error:', error);
  }
};

export const startBackgroundJob = () => {
  // Run every 5 minutes
  cron.schedule('*/5 * * * *', processPendingCustomers);

  console.log('🔄 Background job scheduled (every 5 minutes)');

  // Run immediately on startup
  setTimeout(processPendingCustomers, 5000);
};