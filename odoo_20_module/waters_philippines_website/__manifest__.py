{
    "name": "Waters Philippines Website",
    "version": "20.0.1.0.0",
    "category": "Website/eCommerce",
    "summary": "Waters Philippines Bio-Mineral Pot Noah Series header, 3D showcase, and installment credit intake for Odoo 20.",
    "author": "Waters Philippines",
    "license": "LGPL-3",
    "depends": [
        "website",
        "website_sale",
        "crm",
    ],
    "data": [
        "views/waters_header_templates.xml",
        "views/waters_homepage_templates.xml",
    ],
    "assets": {
        "web.assets_frontend": [
            "waters_philippines_website/static/src/scss/waters_theme.scss",
            "waters_philippines_website/static/src/xml/waters_owl_templates.xml",
            "waters_philippines_website/static/src/js/waters_showcase.js",
        ],
    },
    "installable": True,
    "application": False,
}
