import re
from odoo import http
from odoo.http import request

EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


class WatersWebsiteController(http.Controller):

    @http.route("/waters/credit-apply", type="jsonrpc", auth="public", website=True)
    def credit_apply(
        self,
        contact_name="",
        email="",
        phone="",
        product_model="",
        monthly_installment="",
        notes="",
    ):
        contact_name = (contact_name or "").strip()
        email = (email or "").strip().lower()
        phone = (phone or "").strip()

        if not contact_name or not EMAIL_RE.match(email) or len(phone) < 7:
            return {
                "ok": False,
                "error": "Valid full name, email address, and mobile number are required.",
            }

        description_lines = [
            f"Product Model: {(product_model or '').strip()}" if product_model else "",
            f"Installment Plan: {(monthly_installment or '').strip()}" if monthly_installment else "",
            f"Notes: {(notes or '').strip()}" if notes else "",
        ]

        lead_vals = {
            "name": f"Credit Application: {product_model or 'Waters Bio-Mineral Pot'}",
            "contact_name": contact_name,
            "email_from": email,
            "phone": phone,
            "description": "\n".join(line for line in description_lines if line),
        }

        website = request.website
        if website and website.company_id:
            lead_vals["company_id"] = website.company_id.id

        lead = request.env["crm.lead"].sudo().create(lead_vals)
        return {
            "ok": True,
            "lead_id": lead.id,
        }
