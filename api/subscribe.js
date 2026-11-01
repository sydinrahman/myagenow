/**
 * Serverless API Route: /api/subscribe
 * Handles newsletter subscription securely using Supabase and optionally syncs with Resend.
 *
 * Supported Environments:
 * - Vercel Serverless Function
 * - Netlify Function
 * - Supabase Edge Function / Node.js runtime
 *
 * Required Environment Variables (configured securely on hosting platform):
 * - SUPABASE_URL: Your Supabase project URL (e.g. https://xyz.supabase.co)
 * - SUPABASE_SERVICE_ROLE_KEY or SUPABASE_ANON_KEY: Secret Supabase API key
 * - RESEND_API_KEY (optional): Resend API key to add contacts to audience
 * - RESEND_AUDIENCE_ID (optional): Resend audience identifier
 */

export default async function handler(req, res) {
  // CORS Headers for static frontend requests
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const email = body?.email ? String(body.email).trim().toLowerCase() : '';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email) || email.length > 254) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

    let resendContactId = null;

    // 1. Optional Resend API Contact Creation
    const resendApiKey = process.env.RESEND_API_KEY;
    const resendAudienceId = process.env.RESEND_AUDIENCE_ID;

    if (resendApiKey && resendAudienceId) {
      try {
        const resendRes = await fetch(`https://api.resend.com/audiences/${resendAudienceId}/contacts`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email,
            unsubscribed: false
          })
        });

        if (resendRes.ok) {
          const resendData = await resendRes.json();
          resendContactId = resendData?.id || null;
        }
      } catch (resendErr) {
        console.warn('Resend sync failed (non-blocking):', resendErr);
      }
    }

    // 2. Insert into Supabase table if credentials configured
    if (supabaseUrl && supabaseKey) {
      const restEndpoint = `${supabaseUrl.replace(/\/$/, '')}/rest/v1/subscribers`;

      const insertRes = await fetch(restEndpoint, {
        method: 'POST',
        headers: {
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal,resolution=ignore-duplicates'
        },
        body: JSON.stringify({
          email,
          status: 'active',
          resend_contact_id: resendContactId
        })
      });

      if (!insertRes.ok && insertRes.status !== 409) {
        const errText = await insertRes.text();
        console.error('Supabase error:', errText);
        return res.status(500).json({ error: 'Could not record subscription in database.' });
      }
    } else {
      // In development or when env vars are pending, log and respond success
      console.log(`[Subscription Received] email: ${email}, pending DB credentials.`);
    }

    return res.status(200).json({
      success: true,
      message: 'Subscription successful'
    });
  } catch (error) {
    console.error('Subscription handler error:', error);
    return res.status(500).json({ error: 'An unexpected server error occurred.' });
  }
}
