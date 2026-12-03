function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const SITE_URL = 'https://corporate.sifworld.com';
const PRIVACY_URL = 'https://corporate.sifworld.com/privacy-policy';
const MAIN_SIF_URL = 'https://sifworld.com/';
const INSTAGRAM_URL = 'https://www.instagram.com/sunyameditationstudio/';
const LINKEDIN_URL = 'https://www.linkedin.com/company/sunyatee-international-foundation/';
const SUPPORT_EMAIL = 'sunyameditationstudio@gmail.com';

const BRAND_NAVY = '#231854';
const KICKER_PURPLE = '#5b46a8';
const CREST_URL = 'https://corporate.sifworld.com/sif-logo.webp';

function renderKeyValueCard(rows) {
  const validRows = rows.filter((row) => row && row.value);
  if (!validRows.length) return '';

  const rowsHtml = validRows
    .map((row, idx) => {
      const borderStyle = idx < validRows.length - 1 ? 'border-bottom:1px solid #eceff5;' : '';
      const valueStyle = row.mono
        ? 'font-size:18px;font-weight:800;letter-spacing:0.22em;color:#111827;'
        : 'font-size:14px;font-weight:700;color:#111827;';
      return `
        <tr>
          <td style="padding:11px 0;font-size:14px;color:#64748b;vertical-align:top;${borderStyle}">
            ${escapeHtml(row.label)}:
          </td>
          <td align="right" style="padding:11px 0;text-align:right;vertical-align:top;${borderStyle}${valueStyle}">
            ${escapeHtml(row.value)}
          </td>
        </tr>`;
    })
    .join('');

  return `
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9fafb;border:1px solid #eceff5;border-radius:16px;margin:0 0 24px;">
      <tr>
        <td style="padding:10px 22px;">
          <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
            ${rowsHtml}
          </table>
        </td>
      </tr>
    </table>`;
}

function wrapEmailLayout({
  kicker,
  headline,
  greeting,
  introHtml,
  summaryRows = [],
  outroText,
  ctaLabel,
  ctaUrl,
  signOff = 'The Sunya Corporate Reset Team',
}) {
  return `<!doctype html>
<html>
  <body style="margin:0;padding:30px 14px;background:#f6f7fb;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#111827;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;">
      <!-- Header -->
      <tr>
        <td style="padding:0 4px 18px;">
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td valign="middle">
                <table cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="width:36px;height:36px;border-radius:9px;background:${BRAND_NAVY};color:#d4af6a;font-size:11px;font-weight:800;text-align:center;vertical-align:middle;overflow:hidden;">
                      <img src="${CREST_URL}" alt="SIF" width="36" height="36" style="display:block;width:36px;height:36px;object-fit:cover;border-radius:9px;" />
                    </td>
                    <td style="padding-left:12px;font-size:15px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#111827;">
                      SUNYA CORPORATE
                    </td>
                  </tr>
                </table>
              </td>
              <td align="right" valign="middle">
                <a href="${SITE_URL}" style="display:inline-block;padding:8px 18px;border-radius:999px;background:#ffffff;border:1px solid #e2e8f0;font-size:13px;font-weight:500;color:#1f2937;text-decoration:none;">
                  Website
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Main Card -->
      <tr>
        <td style="background:#ffffff;border:1px solid #eef0f6;border-radius:24px;padding:38px 34px;">
          <div style="font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:${KICKER_PURPLE};">
            ${escapeHtml(kicker)}
          </div>
          <h1 style="margin:10px 0 22px;font-size:28px;line-height:1.22;font-weight:800;letter-spacing:-0.02em;color:#0f172a;">
            ${escapeHtml(headline)}
          </h1>

          <p style="margin:0 0 14px;font-size:15px;font-weight:700;color:#111827;">
            ${escapeHtml(greeting)}
          </p>

          <p style="margin:0 0 24px;font-size:15px;line-height:1.68;color:#64748b;">
            ${introHtml}
          </p>

          ${renderKeyValueCard(summaryRows)}

          ${
            outroText
              ? `<p style="margin:0 0 24px;font-size:15px;line-height:1.68;color:#64748b;">
                  ${outroText}
                </p>`
              : ''
          }

          ${
            ctaLabel && ctaUrl
              ? `<div style="margin:0 0 28px;">
                  <a href="${escapeHtml(ctaUrl)}" style="display:inline-block;padding:14px 28px;border-radius:999px;background:${BRAND_NAVY};color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;">
                    ${escapeHtml(ctaLabel)} &rarr;
                  </a>
                </div>`
              : ''
          }

          <div style="font-size:14px;line-height:1.65;color:#64748b;">
            Warm regards,<br />
            <strong style="color:#111827;">${escapeHtml(signOff)}</strong>
          </div>
        </td>
      </tr>

      <!-- Footer -->
      <tr>
        <td align="center" style="padding:28px 10px 8px;text-align:center;">
          <div style="font-size:13px;font-weight:600;color:#64748b;margin-bottom:14px;">Stay connected</div>
          <div style="margin-bottom:18px;">
            <a href="${INSTAGRAM_URL}" style="display:inline-block;margin:0 4px 6px;padding:7px 16px;border-radius:999px;background:#ffffff;border:1px solid #e2e8f0;font-size:12px;font-weight:600;color:#1f2937;text-decoration:none;">Instagram</a>
            <a href="${LINKEDIN_URL}" style="display:inline-block;margin:0 4px 6px;padding:7px 16px;border-radius:999px;background:#ffffff;border:1px solid #e2e8f0;font-size:12px;font-weight:600;color:#1f2937;text-decoration:none;">LinkedIn</a>
            <a href="${MAIN_SIF_URL}" style="display:inline-block;margin:0 4px 6px;padding:7px 16px;border-radius:999px;background:#ffffff;border:1px solid #e2e8f0;font-size:12px;font-weight:600;color:#1f2937;text-decoration:none;">SIF World</a>
          </div>
          <div style="font-size:12px;color:#94a3b8;line-height:1.8;">
            &copy; ${new Date().getFullYear()} Sunya Corporate Reset by SIF World. All rights reserved.<br />
            Sent from <a href="mailto:noreply@sifworld.com" style="color:#3b82f6;text-decoration:underline;">noreply@sifworld.com</a> &middot; <a href="${PRIVACY_URL}" style="color:#64748b;text-decoration:underline;">Privacy Policy</a>
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildOtpEmail({ otp, expiresInMinutes, email }) {
  const spacedOtp = String(otp).split('').join(' ');
  const subject = `${otp} is your verification code — Sunya Corporate`;
  const text = [
    `Verify your email${email ? ` (${email})` : ''}`,
    `Your 6-digit verification code for Sunya Corporate Reset is: ${otp}`,
    `This code expires in ${expiresInMinutes} minutes.`,
    'If you did not request this code, you can safely ignore this email.',
  ].join('\n\n');

  const html = wrapEmailLayout({
    kicker: 'EMAIL VERIFICATION',
    headline: 'Verify Your Work Email!',
    greeting: 'Dear Guest,',
    introHtml:
      'Thank you for connecting with <strong style="color:#111827;">Sunya Corporate</strong>. Please use the one-time 6-digit verification code below to confirm your email address:',
    summaryRows: [
      { label: 'Verification Code', value: spacedOtp, mono: true },
      { label: 'Valid For', value: `${expiresInMinutes} minutes` },
      { label: 'Work Email', value: email || '' },
    ],
    outroText:
      'If you did not request this code, you can safely ignore this email. Never share your 6-digit verification code with anyone.',
    ctaLabel: 'Open Verification Page',
    ctaUrl: `${SITE_URL}/google-auth`,
  });

  return { subject, text, html };
}

export function buildWelcomeEmail({ name, email }) {
  const displayName = String(name || '').trim() || 'Guest';
  const subject = 'Welcome to Sunya Corporate Reset by SIF World!';
  const text = [
    `Dear ${displayName},`,
    'Your account with Sunya Corporate Reset by SIF World has been verified and activated.',
    'You can begin with the free Daily Sunya Routine Practice Video or submit an enquiry for a Monthly Sunya Corporate Reset session.',
    'Warm regards,\nThe Sunya Corporate Reset Team',
  ].join('\n\n');

  const html = wrapEmailLayout({
    kicker: 'ACCOUNT ACTIVATED',
    headline: 'Welcome to Sunya Corporate!',
    greeting: `Dear ${displayName},`,
    introHtml:
      'Thank you for verifying your email with <strong style="color:#111827;">Sunya Corporate Reset</strong>. Your workplace wellness account is now active. Below are your account details:',
    summaryRows: [
      { label: 'Account Holder', value: displayName },
      { label: 'Verified Email', value: email || '' },
      { label: 'Daily Routine Video', value: 'Free Access' },
      { label: 'Monthly Session', value: 'In-Office Corporate Reset' },
    ],
    outroText:
      'You can explore the Daily Sunya Routine Practice Video or submit a workplace enquiry anytime on our portal.',
    ctaLabel: 'Explore Sunya Corporate',
    ctaUrl: `${SITE_URL}/#start-free`,
  });

  return { subject, text, html };
}

export function buildEnquiryUserEmail({ company, name, program, teamSize, referenceId }) {
  const displayName = String(name || '').trim() || 'Guest';
  const subject = `Your Sunya Corporate Enquiry is Under Review (${company})`;
  const text = [
    `Dear ${displayName},`,
    `Thank you for reaching out to Sunya Corporate Reset. Your workplace enquiry for ${company} (${teamSize}) regarding ${program} has been received and is under review.`,
    referenceId ? `Reference ID: ${referenceId}` : '',
    'Warm regards,\nThe Sunya Corporate Reset Team',
  ]
    .filter(Boolean)
    .join('\n\n');

  const html = wrapEmailLayout({
    kicker: 'SUBMISSION RECEIVED',
    headline: 'Your Enquiry is Under Review!',
    greeting: `Dear ${displayName},`,
    introHtml:
      'Thank you for sharing your workplace wellness goals with <strong style="color:#111827;">Sunya Corporate Reset</strong>. We have successfully received your enquiry. Our coordination team is now reviewing it. Below are your submission details:',
    summaryRows: [
      { label: 'Company / Organization', value: company },
      { label: 'Program', value: program },
      { label: 'Team Size', value: teamSize },
      { label: 'Reference ID', value: referenceId || 'UNDER REVIEW' },
      { label: 'Status', value: 'Under Review' },
    ],
    outroText: `Our coordination desk will reach out shortly. For any questions, reply to this email or write to <strong style="color:#111827;">${SUPPORT_EMAIL}</strong>.`,
    ctaLabel: 'View Sunya Corporate',
    ctaUrl: SITE_URL,
  });

  return { subject, text, html };
}

export function buildEnquiryAdminEmail({
  company,
  name,
  email,
  teamSize,
  program,
  message,
  referenceId,
}) {
  const subject = `New Corporate Reset Enquiry — ${company}`;
  const text = [
    `Company: ${company}`,
    `Contact Name: ${name}`,
    `Verified Email: ${email}`,
    `Team Size: ${teamSize}`,
    `Program: ${program}`,
    referenceId ? `Reference ID: ${referenceId}` : '',
    `Notes: ${message || 'None'}`,
  ]
    .filter(Boolean)
    .join('\n');

  const html = wrapEmailLayout({
    kicker: 'SUBMISSION RECEIVED',
    headline: 'New Workplace Enquiry Received!',
    greeting: 'Hello Sunya Team,',
    introHtml:
      'A new verified workplace wellness enquiry has been submitted on <strong style="color:#111827;">Sunya Corporate Reset</strong>. Below are the submission details:',
    summaryRows: [
      { label: 'Company / Organization', value: company },
      { label: 'Contact Name', value: name },
      { label: 'Verified Email', value: email },
      { label: 'Team Size', value: teamSize },
      { label: 'Program', value: program },
      { label: 'Reference ID', value: referenceId || 'NEW-ENQUIRY' },
      { label: 'Notes', value: message || 'No additional notes provided.' },
    ],
    outroText: 'Submitted via corporate.sifworld.com and marked as Under Review.',
    ctaLabel: `Reply to ${name}`,
    ctaUrl: `mailto:${email}`,
    signOff: 'The Sunya Corporate Reset Team',
  });

  return { subject, text, html };
}
