from odoo import http
from odoo.http import request


class WatersPhController(http.Controller):
    @http.route('/waters-ph', type='http', auth='public', website=True)
    def waters_ph_home(self, **kwargs):
        return request.render('waters_ph_website.waters_ph_home')

    @http.route('/waters-ph/lead', type='json', auth='public', website=True)
    def create_lead(self, name='', email='', phone='', message='', product='', **kwargs):
        if not name and not email:
            return {'ok': False, 'error': 'Name or email is required.'}
        lead_vals = {
            'name': f'Waters PH Inquiry: {product or name}',
            'contact_name': name,
            'email_from': email,
            'phone': phone,
            'description': message,
        }
        lead = request.env['crm.lead'].sudo().create(lead_vals)
        return {'ok': True, 'lead_id': lead.id}
