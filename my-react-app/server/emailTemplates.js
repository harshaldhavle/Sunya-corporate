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
const TERMS_URL = 'https://corporate.sifworld.com/terms';
const MAIN_SIF_URL = 'https://sifworld.com/';
const INSTAGRAM_URL = 'https://www.instagram.com/sunyameditationstudio/';
const FACEBOOK_URL = 'https://www.facebook.com/dxnsunya';
const SUPPORT_EMAIL = 'sunyameditationstudio@gmail.com';

function wrapEmailLayout({
  kicker,
  headline,
  bodyHtml,
  ctaLabel,
  ctaUrl,
  afterCtaHtml = '',
  footerNote = 'If you did not request this email, you can safely ignore it.',
  signOff = 'The Sunya Corporate Team',
}) {
  return `<!doctype html>
<html>
  <body style="margin:0;padding:32px 14px;background:#f7f7fa;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#111827;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:540px;margin:0 auto;">
      <!-- Header -->
      <tr>
        <td style="padding:0 4px 18px;">
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td valign="middle">
                <a href="${SITE_URL}" style="text-decoration:none;font-size:20px;font-weight:800;letter-spacing:-0.03em;color:#4c1d95;">
                  SUNYA <span style="font-weight:500;color:#6d28d9;">CORPORATE</span>
                </a>
              </td>
              <td align="right" valign="middle">
                <a href="${SITE_URL}" style="display:inline-block;padding:6px 14px;border-radius:999px;background:#ffffff;border:1px solid #e5e7eb;font-size:12px;font-weight:500;color:#374151;text-decoration:none;">
                  Website &#8599;
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Main Card -->
      <tr>
        <td style="background:#ffffff;border:1px solid #e5e7eb;border-radius:22px;padding:38px 34px;">
          <div style="font-size:11px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:#6d28d9;">
            ${escapeHtml(kicker)}
          </div>
          <h1 style="margin:8px 0 16px;font-size:24px;line-height:1.25;font-weight:700;letter-spacing:-0.02em;color:#111827;">
            ${escapeHtml(headline)}
          </h1>

          <div style="font-size:15px;line-height:1.65;color:#4b5563;">
            ${bodyHtml}
          </div>

          ${
            ctaLabel && ctaUrl
              ? `<div style="margin:24px 0 0;">
                  <a href="${escapeHtml(ctaUrl)}" style="display:inline-block;padding:12px 26px;border-radius:999px;background:#7c3aed;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;">
                    ${escapeHtml(ctaLabel)} &rarr;
                  </a>
                </div>`
              : ''
          }

          ${afterCtaHtml}

          <div style="border-top:1px solid #e5e7eb;margin:28px 0 22px;"></div>

          <p style="margin:0 0 18px;font-size:13px;line-height:1.6;color:#6b7280;">
            ${escapeHtml(footerNote)}
          </p>

          <div style="font-size:14px;line-height:1.6;color:#4b5563;">
            Warm regards,<br />
            <strong style="color:#111827;">${escapeHtml(signOff)}</strong>
          </div>
        </td>
      </tr>

      <!-- Footer -->
      <tr>
        <td align="center" style="padding:26px 10px 8px;text-align:center;">
          <div style="font-size:12px;color:#6b7280;margin-bottom:12px;">Stay connected</div>
          <div style="margin-bottom:18px;">
            <a href="${INSTAGRAM_URL}" style="display:inline-block;margin:0 3px 6px;padding:6px 14px;border-radius:999px;background:#ffffff;border:1px solid #e5e7eb;font-size:12px;font-weight:500;color:#374151;text-decoration:none;">Instagram</a>
            <a href="${MAIN_SIF_URL}" style="display:inline-block;margin:0 3px 6px;padding:6px 14px;border-radius:999px;background:#ffffff;border:1px solid #e5e7eb;font-size:12px;font-weight:500;color:#374151;text-decoration:none;">SIF World</a>
            <a href="${FACEBOOK_URL}" style="display:inline-block;margin:0 3px 6px;padding:6px 14px;border-radius:999px;background:#ffffff;border:1px solid #e5e7eb;font-size:12px;font-weight:500;color:#374151;text-decoration:none;">Facebook</a>
          </div>
          <div style="font-size:11px;color:#9ca3af;line-height:1.8;">
            &copy; ${new Date().getFullYear()} Sunya Corporate Reset (SIF World). All rights reserved.<br />
            <a href="${PRIVACY_URL}" style="color:#6b7280;text-decoration:underline;">Privacy policy</a>
            &nbsp;&middot;&nbsp;
            <a href="${TERMS_URL}" style="color:#6b7280;text-decoration:underline;">Terms &amp; Conditions</a>
            &nbsp;&middot;&nbsp;
            <a href="mailto:${SUPPORT_EMAIL}" style="color:#6b7280;text-decoration:underline;">Contact support</a>
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildOtpEmail({ otp, expiresInMinutes, email }) {
  const subject = `${otp} is your verification code — Sunya Corporate`;
  const text = [
    `Verify your email${email ? ` (${email})` : ''}`,
    `Your 6-digit verification code for Sunya Corporate Reset is: ${otp}`,
    `This code expires in ${expiresInMinutes} minutes.`,
    'If you did not request this code, you can safely ignore this email.',
  ].join('\n\n');

  const html = wrapEmailLayout({
    kicker: 'EMAIL VERIFICATION',
    headline: 'Verify your email',
    bodyHtml: `
      <p style="margin:0 0 20px;">Please use the 6-digit verification code below to confirm ${
        email ? `<strong>${escapeHtml(email)}</strong>` : 'your email address'
      } and continue to Sunya Corporate Reset.</p>
      <div style="margin:8px 0 12px;padding:16px 24px;border-radius:14px;background:#f5f3ff;border:1px solid #ddd6fe;display:inline-block;font-size:28px;font-weight:700;letter-spacing:0.26em;color:#5b21b6;">
        ${escapeHtml(otp)}
      </div>
      <p style="margin:10px 0 0;font-size:13px;color:#6b7280;">This code expires in ${escapeHtml(expiresInMinutes)} minutes.</p>
    `,
    ctaLabel: 'Open Verification Page',
    ctaUrl: `${SITE_URL}/google-auth`,
    footerNote: 'If you did not create this account or request a code, you can safely ignore this email.',
  });

  return { subject, text, html };
}

export function buildWelcomeEmail({ name, email }) {
  const displayName = String(name || '').trim();
  const firstName = displayName ? displayName.split(/\s+/)[0] : '';
  const headline = firstName
    ? `Hi ${firstName}, welcome to Sunya Corporate`
    : 'Welcome to Sunya Corporate Reset';

  const subject = 'Welcome to Sunya Corporate Reset';
  const text = [
    `Hi ${displayName || 'there'},`,
    'Your email verification is complete and your Sunya Corporate Reset account is now active.',
    'You can begin with the free Daily Sunya Routine Practice Video or request a Monthly Sunya Corporate Reset session for your team.',
    'Warm regards,\nThe Sunya Corporate Team',
  ].join('\n\n');

  const html = wrapEmailLayout({
    kicker: 'WELCOME',
    headline,
    bodyHtml: `
      <p style="margin:0;">Your email${
        email ? ` (<strong>${escapeHtml(email)}</strong>)` : ''
      } is verified and your account is now active. Explore the free Daily Sunya Routine Practice Video or invite our team for a Monthly Sunya Corporate Reset session.</p>
    `,
    ctaLabel: 'Continue to Platform',
    ctaUrl: SITE_URL,
    footerNote: 'Pause. Observe. Reset. Return to balance.',
  });

  return { subject, text, html };
}

export function buildEnquiryUserEmail({ company, name, program, teamSize, referenceId }) {
  const firstName = String(name || '').trim().split(/\s+/)[0] || 'there';
  const subject = `Your Sunya Corporate Reset enquiry is under review`;
  const text = [
    `Hi ${name},`,
    `Thank you for reaching out for ${company} (${teamSize}) regarding ${program}.`,
    referenceId ? `Reference ID: ${referenceId}` : '',
    'Your request is currently under review by our coordination team. We will get back to you shortly.',
    'Warm regards,\nThe Sunya Corporate Team',
  ]
    .filter(Boolean)
    .join('\n\n');

  const html = wrapEmailLayout({
    kicker: 'ENQUIRY UNDER REVIEW',
    headline: `Hi ${firstName}, your request is under review`,
    bodyHtml: `
      <p style="margin:0 0 14px;">Thank you for connecting with Sunya Corporate Reset for <strong>${escapeHtml(
        company
      )}</strong> (${escapeHtml(teamSize)}) regarding <strong>${escapeHtml(program)}</strong>.</p>
      <p style="margin:0;font-size:14px;color:#6b7280;">${
        referenceId ? `Reference ID: <strong style="color:#111827;">${escapeHtml(referenceId)}</strong> &middot; ` : ''
      }Status: <strong style="color:#6d28d9;">Under Review</strong></p>
    `,
    ctaLabel: 'Visit Corporate Reset',
    ctaUrl: SITE_URL,
    footerNote:
      'Our team is reviewing your request and will share the Daily Sunya Routine Practice Video and session details shortly.',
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
    kicker: 'NEW WORKPLACE ENQUIRY',
    headline: `New enquiry from ${company}`,
    bodyHtml: `
      <p style="margin:0 0 14px;">A verified enquiry was submitted on <strong>corporate.sifworld.com</strong> and marked as under review.</p>
      <p style="margin:0;font-size:14px;line-height:1.8;color:#374151;">
        <strong>Contact:</strong> ${escapeHtml(name)} (${escapeHtml(email)})<br />
        <strong>Team Size:</strong> ${escapeHtml(teamSize)}<br />
        <strong>Program:</strong> ${escapeHtml(program)}<br />
        ${referenceId ? `<strong>Reference ID:</strong> ${escapeHtml(referenceId)}<br />` : ''}
        <strong>Notes:</strong> ${escapeHtml(message || 'None')}
      </p>
    `,
    ctaLabel: `Reply to ${name}`,
    ctaUrl: `mailto:${email}`,
    footerNote: 'Sent automatically when a verified workplace enquiry is logged.',
    signOff: 'Sunya Corporate Notifications',
  });

  return { subject, text, html };
}
