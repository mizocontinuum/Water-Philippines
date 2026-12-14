/** @odoo-module **/
import { Component, onWillUnmount, useState } from "@odoo/owl";
import { rpc } from "@web/core/network/rpc";
import { registry } from "@web/core/registry";

const WATERS_PRODUCTS = [
    {
        id: "bmp-1000",
        sub: "Flagship Noah+",
        title: "BMP 1000 NOAH+",
        shortRail: "BMP 1000",
        backdropWord: "NOAH+ 1000",
        spec: "Non-electric · Ceramic + mineral stone",
        description:
            "Waters Bio Mineral Pot 1000 Noah+ is an affordable alkaline water purifier designed for Filipino households.",
        priceLabel: "25,800.00 Php",
        monthly: "₱1,250/mo",
        downpayment: "₱1,888 downpayment",
        image: "/waters_philippines_website/static/src/img/waters_bmp_1000_cutout.png",
    },
    {
        id: "bmp-1100",
        sub: "Countertop Noah",
        title: "BMP 1100 NOAH",
        shortRail: "BMP 1100",
        backdropWord: "NOAH 1100",
        spec: "Multi-stage filtration · pH 7.5–8.5",
        description:
            "Waters Bio Mineral Pot 1100 Noah is a sleek countertop alkaline water purifier crafted for modern Filipino kitchens.",
        priceLabel: "28,800.00 Php",
        monthly: "₱1,420/mo",
        downpayment: "₱2,100 downpayment",
        image: "/waters_philippines_website/static/src/img/waters_compact_cutout.png",
    },
    {
        id: "bmp-2000",
        sub: "Family Capacity",
        title: "BMP 2000 NOAH+",
        shortRail: "BMP 2000",
        backdropWord: "NOAH+ 2000",
        spec: "Deep mineral tank · Long-life filter",
        description:
            "Waters Bio Mineral Pot 2000 Noah+ is a high-capacity alkaline water purifier built for larger Filipino households.",
        priceLabel: "46,800.00 Php",
        monthly: "₱2,300/mo",
        downpayment: "₱3,500 downpayment",
        image: "/waters_philippines_website/static/src/img/waters_bmp_2000_cutout.png",
    },
    {
        id: "bmp-1100s",
        sub: "Hot & Cold Noah Series",
        title: "BMP 1100S H/C NOAH SERIES",
        shortRail: "BMP 1100S",
        backdropWord: "NOAH 1100S",
        spec: "Bio-mineral top + hot & cold taps",
        description:
            "Waters Bio Mineral Pot 1100S H/C Noah Series combines multi-stage alkaline mineral filtration with instant hot and cold dispensing.",
        priceLabel: "51,800.00 Php",
        monthly: "₱2,550/mo",
        downpayment: "₱3,900 downpayment",
        image: "/waters_philippines_website/static/src/img/waters_dispenser_cutout.png",
    },
    {
        id: "bmp-1100a",
        sub: "Standing Alkaline H/C",
        title: "BMP 1100A H/C NOAH SERIES",
        shortRail: "BMP 1100A",
        backdropWord: "NOAH 1100A",
        spec: "Automatic alkaline H/C · Standing tower",
        description:
            "Waters Bio Mineral Pot 1100A H/C Noah Series is our flagship floor-standing alkaline water system with automatic hot and cold dispensing.",
        priceLabel: "60,800.00 Php",
        monthly: "₱2,990/mo",
        downpayment: "₱4,500 downpayment",
        image: "/waters_philippines_website/static/src/img/waters_bmp_1100a_cutout.png",
    },
];

export class WatersShowcase extends Component {
    static template = "waters_website.WatersShowcase";

    setup() {
        this.products = WATERS_PRODUCTS;
        this.orbitTimer = null;
        this.state = useState({
            activeIndex: 0,
            autoOrbit: false,
            creditOpen: false,
            submitting: false,
            submittedLeadId: null,
            error: "",
            form: {
                productModel: WATERS_PRODUCTS[0].title,
                contactName: "",
                phone: "",
                email: "",
                notes: "",
            },
        });

        this._onDocumentClick = (ev) => {
            const link = ev.target?.closest?.('a[href$="#waters-apply-installment"]');
            if (link) {
                ev.preventDefault();
                this.openCreditModal();
            }
        };
        this._onHashChange = () => {
            if (window.location.hash === "#waters-apply-installment") {
                this.openCreditModal();
            }
        };
        document.addEventListener("click", this._onDocumentClick);
        window.addEventListener("hashchange", this._onHashChange);
        if (window.location.hash === "#waters-apply-installment") {
            this.openCreditModal();
        }

        onWillUnmount(() => {
            document.removeEventListener("click", this._onDocumentClick);
            window.removeEventListener("hashchange", this._onHashChange);
            if (this.orbitTimer) {
                clearInterval(this.orbitTimer);
            }
        });
    }

    get activeProduct() {
        return this.products[this.state.activeIndex];
    }

    selectProduct(index) {
        this.stopAutoOrbit();
        this.state.activeIndex = index;
        this.state.form.productModel = this.products[index].title;
    }

    prevProduct() {
        this.stopAutoOrbit();
        this.state.activeIndex =
            (this.state.activeIndex - 1 + this.products.length) % this.products.length;
    }

    nextProduct() {
        this.stopAutoOrbit();
        this.state.activeIndex = (this.state.activeIndex + 1) % this.products.length;
    }

    stopAutoOrbit() {
        this.state.autoOrbit = false;
        if (this.orbitTimer) {
            clearInterval(this.orbitTimer);
            this.orbitTimer = null;
        }
    }

    toggleAutoOrbit() {
        if (this.state.autoOrbit) {
            this.stopAutoOrbit();
            return;
        }
        this.state.autoOrbit = true;
        this.orbitTimer = setInterval(() => {
            this.state.activeIndex = (this.state.activeIndex + 1) % this.products.length;
        }, 2800);
    }

    openCreditModal() {
        this.state.submittedLeadId = null;
        this.state.error = "";
        this.state.form.productModel = this.activeProduct.title;
        this.state.creditOpen = true;
    }

    closeCreditModal() {
        this.state.creditOpen = false;
    }

    async submitCreditApplication() {
        this.state.submitting = true;
        this.state.error = "";
        try {
            const product =
                this.products.find((p) => p.title === this.state.form.productModel) ||
                this.activeProduct;
            const res = await rpc("/waters/credit-apply", {
                contact_name: this.state.form.contactName,
                email: this.state.form.email,
                phone: this.state.form.phone,
                product_model: product.title,
                monthly_installment: `${product.monthly} (${product.downpayment})`,
                notes: this.state.form.notes,
            });
            if (!res.ok) {
                this.state.error = res.error || "Unable to submit application.";
                return;
            }
            this.state.submittedLeadId = res.lead_id;
        } catch {
            this.state.error = "Network error submitting credit application.";
        } finally {
            this.state.submitting = false;
        }
    }
}

registry.category("public_components").add("waters_website.WatersShowcase", WatersShowcase);
