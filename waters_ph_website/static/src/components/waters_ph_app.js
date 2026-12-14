/** @odoo-module **/

import { Component, useState } from "@odoo/owl";
import { rpc } from "@web/core/network/rpc";
import { registry } from "@web/core/registry";

const PRODUCTS = [
    {
        id: "bmp-1000",
        name: "Bio-Mineral Pot BMP 1000",
        subtitle: "10-Liter Countertop Alkaline System",
        price: 18500,
        image: "/waters_ph_website/static/src/img/waters_bmp_1000_cutout.png",
        description: "Multi-stage bio-mineral filtration delivering alkaline, mineral-rich drinking water for families.",
    },
    {
        id: "bmp-2000",
        name: "Bio-Mineral Pot BMP 2000",
        subtitle: "20-Liter High-Capacity System",
        price: 24500,
        image: "/waters_ph_website/static/src/img/waters_bmp_2000_cutout.png",
        description: "Designed for larger households and offices with continuous natural mineral infusion.",
    },
    {
        id: "bmp-1100a",
        name: "Bio-Mineral Pot BMP 1100A",
        subtitle: "11-Liter Alkaline & Hydrogen Edition",
        price: 21000,
        image: "/waters_ph_website/static/src/img/waters_bmp_1100a_cutout.png",
        description: "Enhanced antioxidant and alkaline water output in a sleek countertop footprint.",
    },
    {
        id: "compact",
        name: "Waters Compact",
        subtitle: "Portable Countertop Purifier",
        price: 12500,
        image: "/waters_ph_website/static/src/img/waters_compact_cutout.png",
        description: "Space-saving filtration for condos, studios, and small kitchens.",
    },
    {
        id: "dispenser",
        name: "Waters Hot & Cold Dispenser",
        subtitle: "Floor-Standing Mineral Dispenser",
        price: 29500,
        image: "/waters_ph_website/static/src/img/waters_dispenser_cutout.png",
        description: "Instant hot and cold mineralized alkaline water for homes and corporate pantries.",
    },
];

export class WatersPhApp extends Component {
    static template = "waters_ph_website.WatersPhApp";

    setup() {
        this.products = PRODUCTS;
        this.state = useState({
            selectedId: PRODUCTS[0].id,
            bag: [],
            isBagOpen: false,
            isLeadOpen: false,
            leadName: "",
            leadEmail: "",
            leadPhone: "",
            leadMessage: "",
            leadSubmitting: false,
            leadSuccess: false,
            leadError: "",
        });
    }

    get selectedProduct() {
        return this.products.find((p) => p.id === this.state.selectedId) || this.products[0];
    }

    get bagCount() {
        return this.state.bag.reduce((sum, item) => sum + item.qty, 0);
    }

    get bagTotal() {
        return this.state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);
    }

    selectProduct(id) {
        this.state.selectedId = id;
    }

    addToBag(product) {
        const existing = this.state.bag.find((i) => i.id === product.id);
        if (existing) {
            existing.qty += 1;
        } else {
            this.state.bag.push({ ...product, qty: 1 });
        }
        this.state.isBagOpen = true;
    }

    removeFromBag(id) {
        this.state.bag = this.state.bag.filter((i) => i.id !== id);
    }

    toggleBag(open) {
        this.state.isBagOpen = open;
    }

    openLeadModal() {
        this.state.isLeadOpen = true;
        this.state.leadSuccess = false;
        this.state.leadError = "";
    }

    closeLeadModal() {
        this.state.isLeadOpen = false;
    }

    formatPrice(amount) {
        return new Intl.NumberFormat("en-PH", {
            style: "currency",
            currency: "PHP",
            maximumFractionDigits: 0,
        }).format(amount);
    }

    async submitLead(ev) {
        ev.preventDefault();
        this.state.leadSubmitting = true;
        this.state.leadError = "";
        try {
            const res = await rpc("/waters-ph/lead", {
                name: this.state.leadName,
                email: this.state.leadEmail,
                phone: this.state.leadPhone,
                message: this.state.leadMessage,
                product: this.selectedProduct.name,
            });
            if (res && res.ok) {
                this.state.leadSuccess = true;
                this.state.leadName = "";
                this.state.leadEmail = "";
                this.state.leadPhone = "";
                this.state.leadMessage = "";
            } else {
                this.state.leadError = (res && res.error) || "Unable to submit inquiry.";
            }
        } catch (err) {
            this.state.leadError = err.message || "Network error.";
        } finally {
            this.state.leadSubmitting = false;
        }
    }
}

registry.category("public_components").add("waters_ph_website.WatersPhApp", WatersPhApp);
