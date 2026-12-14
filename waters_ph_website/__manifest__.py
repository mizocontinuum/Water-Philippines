{
    'name': 'Waters Philippines Website',
    'version': '20.0.1.0.0',
    'category': 'Website/Website',
    'summary': 'Waters Philippines Bio-Mineral Pot & Alkaline Water Systems storefront built with OWL & QWeb',
    'description': """
        Native Odoo 20 Website module for Waters Philippines.
        Features:
        - Bio-Mineral Pot & Dispenser 3D/Product Showcase
        - Interactive Cart / Bag & Consultation Lead Capture
        - Native OWL 2 Components & QWeb Templates
    """,
    'author': 'Waters Philippines',
    'license': 'LGPL-3',
    'depends': ['website', 'crm'],
    'data': [
        'views/templates.xml',
    ],
    'assets': {
        'web.assets_frontend': [
            'waters_ph_website/static/src/css/waters_ph.css',
            'waters_ph_website/static/src/components/**/*.js',
            'waters_ph_website/static/src/components/**/*.xml',
        ],
    },
    'installable': True,
    'application': True,
}
