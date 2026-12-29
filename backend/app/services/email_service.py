from __future__ import annotations
import asyncio
import html
import resend

from ..config import settings


def _send_via_resend(
    name: str,
    email: str,
    subject: str,
    message: str,
) -> dict:
    if not settings.RESEND_API_KEY:
        raise RuntimeError("RESEND_API_KEY is not configured on the server.")
    if not settings.CONTACT_EMAIL:
        raise RuntimeError("CONTACT_EMAIL is not configured on the server.")

    resend.api_key = settings.RESEND_API_KEY

    safe_name = html.escape(name)
    safe_email = html.escape(email)
    safe_subject = html.escape(subject)
    safe_message = html.escape(message).replace("\n", "<br />")

    html_body = f"""
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #f4f3f8; border-radius: 12px;">
      <div style="background: #ffffff; padding: 24px; border-radius: 10px; border: 1px solid #dad8e5;">
        <h2 style="margin: 0 0 16px; color: #7c5cc4; font-size: 20px;">New Portfolio Contact Message</h2>
        <p style="margin: 6px 0; color: #252536;"><strong>From:</strong> {safe_name}</p>
        <p style="margin: 6px 0; color: #252536;"><strong>Email:</strong> {safe_email}</p>
        <p style="margin: 6px 0 16px; color: #252536;"><strong>Subject:</strong> {safe_subject}</p>
        <div style="padding: 14px; background: #f4f3f8; border-radius: 8px; color: #252536; line-height: 1.6;">
          {safe_message}
        </div>
      </div>
      <p style="margin: 14px 0 0; font-size: 12px; color: #777487; text-align: center;">
        Sent from Aritra Ghorai's Portfolio Contact Form
      </p>
    </div>
    """

    text_body = (
        f"New Portfolio Contact Message\n\n"
        f"From: {name} <{email}>\n"
        f"Subject: {subject}\n\n"
        f"Message:\n{message}\n"
    )

    params: resend.Emails.SendParams = {
        "from": settings.RESEND_FROM_EMAIL,
        "to": [settings.CONTACT_EMAIL],
        "reply_to": email,
        "subject": f"New Portfolio Contact Message: {subject}",
        "html": html_body,
        "text": text_body,
    }

    return resend.Emails.send(params)


async def send_contact_email(
    name: str,
    email: str,
    subject: str,
    message: str,
) -> dict:
    return await asyncio.to_thread(_send_via_resend, name, email, subject, message)
