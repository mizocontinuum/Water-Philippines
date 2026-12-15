/** @odoo-module **/
import { Component, onMounted, onWillUnmount, useRef, useState } from "@odoo/owl";
import { rpc } from "@web/core/network/rpc";
import { registry } from "@web/core/registry";

const WATERS_PRODUCTS = [
    {
        id: "bmp-400",
        sub: "Compact Starter Noah+",
        title: "BMP 400",
        shortRail: "BMP 400",
        backdropWord: "BMP 400",
        spec: "Non-electric · Ceramic + mineral core",
        deliveryNote: "In Stock · 1-Yr Warranty",
        description:
            "Waters Bio Mineral Pot BMP 400 is a space-saving tabletop alkaline water purifier built for condos, couples, and everyday Filipino kitchens—delivering crisp, mineral-enriched water with zero electricity.",
        priceLabel: "22,800.00 Php",
        monthly: "₱1,120/mo",
        downpayment: "₱1,650 downpayment",
        image: "/waters_philippines_website/static/src/img/waters_bmp_400_cutout.png",
        auraSoft: "rgba(15, 93, 187, 0.22)",
        auraEdge: "rgba(56, 189, 248, 0.15)",
        hotspots: [
            {
                id: "b4-dome",
                label: "Upper Reservoir & Dome Lid",
                detail: "Food-grade micro-ceramic dome filtration with zero power required.",
                top: "20%",
                left: "50%",
            },
            {
                id: "b4-core",
                label: "Porous Bio-Mineral Core",
                detail: "Central mineral stone cylinder and side disc balance pH and taste.",
                top: "59%",
                left: "50%",
            },
            {
                id: "b4-tap",
                label: "Chrome Push-Lever Faucet",
                detail: "Ergonomic one-hand chrome dispenser spout with drip-free seal.",
                top: "76%",
                left: "60%",
            },
        ],
    },
    {
        id: "bmp-1000",
        sub: "Flagship Noah+",
        title: "BMP 1000 NOAH+",
        shortRail: "BMP 1000",
        backdropWord: "NOAH+ 1000",
        spec: "Non-electric · Ceramic + mineral stone",
        deliveryNote: "In Stock · 1-Yr Warranty",
        description:
            "Waters Bio Mineral Pot 1000 Noah+ is an affordable alkaline water purifier designed for Filipino households. Enjoy safe, mineralized, and purified drinking water at home.",
        priceLabel: "25,800.00 Php",
        monthly: "₱1,250/mo",
        downpayment: "₱1,888 downpayment",
        image: "/waters_philippines_website/static/src/img/waters_bmp_1000_cutout.png",
        auraSoft: "rgba(15, 93, 187, 0.22)",
        auraEdge: "rgba(59, 130, 246, 0.14)",
        hotspots: [
            {
                id: "n1-dome",
                label: "Micro-Ceramic Dome",
                detail: "Fine-pore ceramic blocks rust & sediment with zero power.",
                top: "21%",
                left: "50%",
            },
            {
                id: "n1-tank",
                label: "Mineral & Alkaline Tank",
                detail: "Mineral stones enrich drinking water to ~pH 7.5–8.5.",
                top: "55%",
                left: "52%",
            },
            {
                id: "n1-tap",
                label: "Magnetic Chrome Faucet",
                detail: "Food-grade precision faucet with replaceable seal.",
                top: "68%",
                left: "61%",
            },
        ],
    },
    {
        id: "bmp-1100",
        sub: "Countertop Noah",
        title: "BMP 1100 NOAH",
        shortRail: "BMP 1100",
        backdropWord: "NOAH 1100",
        spec: "Multi-stage filtration · pH 7.5–8.5",
        deliveryNote: "In Stock · Free Delivery",
        description:
            "Waters Bio Mineral Pot 1100 Noah is a sleek countertop alkaline water purifier crafted for modern Filipino kitchens. Enjoy clean, mineral-rich drinking water every day.",
        priceLabel: "28,800.00 Php",
        monthly: "₱1,420/mo",
        downpayment: "₱2,100 downpayment",
        image: "/waters_philippines_website/static/src/img/waters_compact_cutout.png",
        auraSoft: "rgba(56, 189, 248, 0.24)",
        auraEdge: "rgba(14, 165, 233, 0.14)",
        hotspots: [
            {
                id: "c-top",
                label: "Upper Filter Reservoir",
                detail: "Multi-stage sediment & activated carbon pre-filtration.",
                top: "23%",
                left: "50%",
            },
            {
                id: "c-core",
                label: "Bio-Mineral Core",
                detail: "Natural trace minerals supporting alkaline pH 7.5–8.5.",
                top: "45%",
                left: "52%",
            },
            {
                id: "c-tap",
                label: "Recessed Chrome Tap",
                detail: "One-touch drip-free spout with removable catch tray.",
                top: "68%",
                left: "51%",
            },
        ],
    },
    {
        id: "bmp-2000",
        sub: "Family Capacity",
        title: "BMP 2000 NOAH+",
        shortRail: "BMP 2000",
        backdropWord: "NOAH+ 2000",
        spec: "Deep mineral tank · Long-life filter",
        deliveryNote: "In Stock · Family Size",
        description:
            "Waters Bio Mineral Pot 2000 Noah+ is a high-capacity alkaline water purifier built for larger Filipino households and shared spaces.",
        priceLabel: "46,800.00 Php",
        monthly: "₱2,300/mo",
        downpayment: "₱3,500 downpayment",
        image: "/waters_philippines_website/static/src/img/waters_bmp_2000_cutout.png",
        auraSoft: "rgba(30, 42, 120, 0.20)",
        auraEdge: "rgba(15, 93, 187, 0.16)",
        hotspots: [
            {
                id: "n2-dome",
                label: "High-Capacity Dome",
                detail: "Larger reservoir engineered for 5–8 person households.",
                top: "20%",
                left: "50%",
            },
            {
                id: "n2-core",
                label: "Deep Bio-Mineral Cartridge",
                detail: "Extended-life mineral media for crisp daily hydration.",
                top: "60%",
                left: "50%",
            },
            {
                id: "n2-tap",
                label: "High-Flow Chrome Spout",
                detail: "Smooth lever valve designed for frequent family refills.",
                top: "74%",
                left: "50%",
            },
        ],
    },
    {
        id: "bmp-1100s",
        sub: "Hot & Cold Noah Series",
        title: "BMP 1100S H/C NOAH SERIES",
        shortRail: "BMP 1100S",
        backdropWord: "NOAH 1100S",
        spec: "Bio-mineral top + hot & cold taps",
        deliveryNote: "In Stock · Setup Included",
        description:
            "Waters Bio Mineral Pot 1100S H/C Noah Series combines multi-stage alkaline mineral filtration with instant hot and cold dispensing—zero 5-gallon bottle deliveries.",
        priceLabel: "51,800.00 Php",
        monthly: "₱2,550/mo",
        downpayment: "₱3,900 downpayment",
        image: "/waters_philippines_website/static/src/img/waters_dispenser_cutout.png",
        auraSoft: "rgba(13, 148, 136, 0.21)",
        auraEdge: "rgba(2, 132, 199, 0.15)",
        hotspots: [
            {
                id: "st-top",
                label: "Bio-Mineral Purifier Top",
                detail: "Purifies tap water directly—no heavy bottle deliveries.",
                top: "15%",
                left: "50%",
            },
            {
                id: "st-taps",
                label: "Hot & Cold Dual Faucets",
                detail: "Instant chilled drinking water plus hot water on demand.",
                top: "48%",
                left: "50%",
            },
            {
                id: "st-tray",
                label: "Removable Drip Basin",
                detail: "Easy-clean catch tray sized for mugs and tall tumblers.",
                top: "62%",
                left: "50%",
            },
        ],
    },
    {
        id: "bmp-1100a",
        sub: "Standing Alkaline H/C",
        title: "BMP 1100A H/C NOAH SERIES",
        shortRail: "BMP 1100A",
        backdropWord: "NOAH 1100A",
        spec: "Automatic alkaline H/C · Standing tower",
        deliveryNote: "In Stock · Setup Included",
        description:
            "Waters Bio Mineral Pot 1100A H/C Noah Series is our flagship floor-standing alkaline water system with automatic hot and cold dispensing.",
        priceLabel: "60,800.00 Php",
        monthly: "₱2,990/mo",
        downpayment: "₱4,500 downpayment",
        image: "/waters_philippines_website/static/src/img/waters_bmp_1100a_cutout.png",
        auraSoft: "rgba(29, 78, 216, 0.22)",
        auraEdge: "rgba(2, 132, 199, 0.16)",
        hotspots: [
            {
                id: "1100a-top",
                label: "Bio-Mineral Top Purifier",
                detail: "High-volume alkaline mineral chamber feeding both temperature tanks.",
                top: "18%",
                left: "58%",
            },
            {
                id: "1100a-taps",
                label: "Dual Hot & Cold Spouts",
                detail: "Instant steaming hot and crisp chilled water with child-safe hot valve.",
                top: "49%",
                left: "61%",
            },
            {
                id: "1100a-tray",
                label: "Contoured Drip Basin",
                detail: "Front-access catch basin and sleek octagonal standing tower.",
                top: "65%",
                left: "60%",
            },
        ],
    },
    {
        id: "nicc-a-plus",
        sub: "Ionic Detox Machine",
        title: "NICC A+",
        shortRail: "NICC A+",
        backdropWord: "NICC A+",
        spec: "Digital ionic console · Dual hydro arrays",
        deliveryNote: "In Stock · Home Demo Eligible",
        description:
            "Waters NICC A+ is a digital ionic cellular cleansing system designed for restorative 30-minute detox sessions at home—featuring an illuminated display and dual array ports.",
        priceLabel: "33,800.00 Php",
        monthly: "₱1,650/mo",
        downpayment: "₱2,450 downpayment",
        image: "/waters_philippines_website/static/src/img/waters_nicc_a_plus_cutout.png",
        auraSoft: "rgba(6, 182, 212, 0.24)",
        auraEdge: "rgba(11, 77, 162, 0.16)",
        hotspots: [
            {
                id: "nicc-screen",
                label: "Digital LCD Readout",
                detail: "Live session timer, mode readout, and ionic balance indicator.",
                top: "29%",
                left: "36%",
            },
            {
                id: "nicc-controls",
                label: "Precision + / - Keypad",
                detail: "One-touch mode switching and intensity level controls.",
                top: "39%",
                left: "61%",
            },
            {
                id: "nicc-ports",
                label: "Dual Hydro-Array Ports",
                detail: "Side terminal jacks built for reliable ionic cleansing sessions.",
                top: "59%",
                left: "83%",
            },
        ],
    },
    {
        id: "noah-steamvac",
        sub: "Cordless Steam & Vac",
        title: "NOAH STEAMVAC",
        shortRail: "SteamVac",
        backdropWord: "STEAMVAC",
        spec: "High-temp steam + wet/dry vac · Digital LED",
        deliveryNote: "In Stock · 1-Yr Warranty",
        description:
            "Waters Noah SteamVac combines high-temperature steam sanitization with powerful wet-and-dry vacuuming in one upright system using pure water vapor.",
        priceLabel: "25,800.00 Php",
        monthly: "₱1,250/mo",
        downpayment: "₱1,888 downpayment",
        image: "/waters_philippines_website/static/src/img/waters_noah_steamvac_cutout.png",
        auraSoft: "rgba(11, 77, 162, 0.24)",
        auraEdge: "rgba(56, 189, 248, 0.16)",
        hotspots: [
            {
                id: "sv-led",
                label: "Smart Digital LED Control",
                detail: "Circular top display and fingertip grip controls for steam & suction.",
                top: "39%",
                left: "51%",
            },
            {
                id: "sv-tank",
                label: "Dual Clean & Dirty Tanks",
                detail: "Smoked translucent separation tank isolates clean steam water from debris.",
                top: "74%",
                left: "36%",
            },
            {
                id: "sv-nozzle",
                label: "Motorized Steam Floor Head",
                detail: "Low-profile heated floor nozzle cuts grease and sanitizes hard floors.",
                top: "92%",
                left: "32%",
            },
        ],
    },
];

function getCircularDiff(index, active, total) {
    let diff = index - active;
    const half = total / 2;
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
    return diff;
}

export class WatersShowcase extends Component {
    static template = "waters_website.WatersShowcase";

    setup() {
        this.products = WATERS_PRODUCTS;
        this.stageRef = useRef("stage3d");
        this.orbitTimer = null;
        this.dragStartX = null;
        this.didDrag = false;
        this.inspectDrag = null;
        this.wheelAccum = 0;
        this.lastWheelStepAt = 0;
        this.wheelResetTimer = null;
        this.tiltRaf = null;

        this.state = useState({
            activeIndex: 0,
            autoOrbit: true,
            isPaused: false,
            isDragging: false,
            dragOffset: 0,
            stageSpread: 195,
            hoveredIndex: null,
            tilt: { rx: 0, ry: 0, px: 0, py: 0 },
            inspectOpen: false,
            inspectZoom: 1,
            inspectTilt: { rx: 4, ry: -8 },
            selectedHotspotId: WATERS_PRODUCTS[0].hotspots[0].id,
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
        this._onDocumentKeyDown = (ev) => {
            if (ev.key === "Escape") {
                if (this.state.inspectOpen) this.state.inspectOpen = false;
                if (this.state.creditOpen) this.state.creditOpen = false;
            }
        };
        this._onHashChange = () => {
            if (window.location.hash === "#waters-apply-installment") {
                this.openCreditModal();
            }
        };
        this._onResize = () => {
            const w = window.innerWidth;
            if (w < 400) this.state.stageSpread = 92;
            else if (w < 576) this.state.stageSpread = 112;
            else if (w < 768) this.state.stageSpread = 148;
            else if (w < 992) this.state.stageSpread = 178;
            else if (w < 1200) this.state.stageSpread = 170;
            else this.state.stageSpread = 200;
        };
        this._onWindowPointerMove = (ev) => {
            if (!this.state.isDragging || this.dragStartX === null) return;
            const rawDelta = ev.clientX - this.dragStartX;
            if (Math.abs(rawDelta) > 12) {
                this.didDrag = true;
            }
            this.state.dragOffset = Math.max(-105, Math.min(105, rawDelta * 0.48));
        };
        this._onWindowPointerUp = (ev) => {
            if (!this.state.isDragging) return;
            if (this.dragStartX !== null) {
                const delta = ev.clientX - this.dragStartX;
                this.dragStartX = null;
                if (delta > 24) {
                    this.stepModel(-1);
                } else if (delta < -24) {
                    this.stepModel(1);
                }
            }
            this.state.dragOffset = 0;
            this.state.isDragging = false;
            window.requestAnimationFrame(() => {
                this.didDrag = false;
            });
        };
        this._onWindowPointerCancel = () => {
            if (!this.state.isDragging) return;
            this.dragStartX = null;
            this.state.dragOffset = 0;
            this.state.isDragging = false;
            window.requestAnimationFrame(() => {
                this.didDrag = false;
            });
        };
        this._onStageWheel = (ev) => {
            if (this.products.length <= 1) return;
            const horizontalDelta =
                Math.abs(ev.deltaX) >= Math.abs(ev.deltaY) * 0.7 && Math.abs(ev.deltaX) >= 2
                    ? ev.deltaX
                    : ev.shiftKey
                      ? ev.deltaY
                      : 0;

            if (Math.abs(horizontalDelta) < 2) return;
            ev.preventDefault();

            if (this.wheelResetTimer !== null) {
                window.clearTimeout(this.wheelResetTimer);
            }
            this.wheelResetTimer = window.setTimeout(() => {
                this.wheelAccum = 0;
            }, 160);

            const now = performance.now();
            if (now - this.lastWheelStepAt < 260) return;

            this.wheelAccum += horizontalDelta;
            if (Math.abs(this.wheelAccum) >= 20) {
                const dir = this.wheelAccum > 0 ? 1 : -1;
                this.wheelAccum = 0;
                this.lastWheelStepAt = now;
                this.stepModel(dir);
            }
        };

        document.addEventListener("click", this._onDocumentClick);
        document.addEventListener("keydown", this._onDocumentKeyDown);
        window.addEventListener("hashchange", this._onHashChange);
        window.addEventListener("resize", this._onResize);
        window.addEventListener("pointermove", this._onWindowPointerMove);
        window.addEventListener("pointerup", this._onWindowPointerUp);
        window.addEventListener("pointercancel", this._onWindowPointerCancel);
        this._onResize();

        if (window.location.hash === "#waters-apply-installment") {
            this.openCreditModal();
        }

        onMounted(() => {
            if (this.stageRef.el) {
                this.stageRef.el.addEventListener("wheel", this._onStageWheel, {
                    passive: false,
                });
            }
            this.startAutoOrbit();
        });

        onWillUnmount(() => {
            document.removeEventListener("click", this._onDocumentClick);
            document.removeEventListener("keydown", this._onDocumentKeyDown);
            window.removeEventListener("hashchange", this._onHashChange);
            window.removeEventListener("resize", this._onResize);
            window.removeEventListener("pointermove", this._onWindowPointerMove);
            window.removeEventListener("pointerup", this._onWindowPointerUp);
            window.removeEventListener("pointercancel", this._onWindowPointerCancel);
            if (this.stageRef.el) {
                this.stageRef.el.removeEventListener("wheel", this._onStageWheel);
            }
            if (this.orbitTimer) {
                clearInterval(this.orbitTimer);
            }
            if (this.wheelResetTimer !== null) {
                window.clearTimeout(this.wheelResetTimer);
            }
            if (this.tiltRaf !== null) {
                cancelAnimationFrame(this.tiltRaf);
            }
        });
    }

    get activeProduct() {
        return this.products[this.state.activeIndex];
    }

    get activeHotspot() {
        const list = this.activeProduct.hotspots || [];
        return list.find((h) => h.id === this.state.selectedHotspotId) || list[0];
    }

    stepModel(delta) {
        const total = this.products.length;
        const nextIdx = (this.state.activeIndex + delta + total) % total;
        this.state.activeIndex = nextIdx;
        this.state.form.productModel = this.products[nextIdx].title;
        const firstHotspot = this.products[nextIdx].hotspots?.[0];
        if (firstHotspot) {
            this.state.selectedHotspotId = firstHotspot.id;
        }
    }

    selectProduct(index) {
        this.state.activeIndex = index;
        this.state.form.productModel = this.products[index].title;
        const firstHotspot = this.products[index].hotspots?.[0];
        if (firstHotspot) {
            this.state.selectedHotspotId = firstHotspot.id;
        }
    }

    prevProduct() {
        this.stepModel(-1);
    }

    nextProduct() {
        this.stepModel(1);
    }

    onUnitClick(index) {
        if (this.didDrag) return;
        if (index !== this.state.activeIndex) {
            this.selectProduct(index);
        }
    }

    onStagePointerDown(ev) {
        if (ev.pointerType === "mouse" && ev.button !== 0) return;
        this.dragStartX = ev.clientX;
        this.didDrag = false;
        this.state.isDragging = true;
    }

    onStageKeyDown(ev) {
        if (ev.key === "ArrowLeft") {
            ev.preventDefault();
            this.prevProduct();
        } else if (ev.key === "ArrowRight") {
            ev.preventDefault();
            this.nextProduct();
        }
    }

    onSectionPointerMove(ev) {
        if (this.state.isDragging || window.innerWidth < 992) return;
        const el = ev.currentTarget;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const nx = (ev.clientX - rect.left) / rect.width - 0.5;
        const ny = (ev.clientY - rect.top) / rect.height - 0.5;
        if (this.tiltRaf !== null) cancelAnimationFrame(this.tiltRaf);
        this.tiltRaf = window.requestAnimationFrame(() => {
            this.state.tilt = {
                rx: -ny * 8,
                ry: nx * 14,
                px: nx * 22,
                py: ny * 14,
            };
        });
    }

    onSectionPointerLeave() {
        if (this.tiltRaf !== null) {
            cancelAnimationFrame(this.tiltRaf);
            this.tiltRaf = null;
        }
        this.state.tilt = { rx: 0, ry: 0, px: 0, py: 0 };
    }

    setPaused(paused) {
        this.state.isPaused = paused;
        if (!paused) {
            this.state.hoveredIndex = null;
        }
    }

    setHoveredIndex(idx) {
        this.state.hoveredIndex = idx;
    }

    getSlideMeta(index) {
        const total = this.products.length;
        const diff = getCircularDiff(index, this.state.activeIndex, total);
        const abs = Math.abs(diff);
        const isActive = diff === 0;
        const isNeighbor = abs === 1;
        const isHovered = this.state.hoveredIndex === index;
        const spread = this.state.stageSpread;

        const xOffset = isActive
            ? 0
            : isNeighbor
              ? diff * spread
              : Math.sign(diff) * spread * 1.45;
        const x = xOffset + this.state.dragOffset;
        const y = isActive ? -4 : isNeighbor ? (isHovered ? 4 : 12) : 22;
        const z = isActive ? 36 : isNeighbor ? -90 : -180;
        const scale = isActive
            ? isHovered
                ? 1.04
                : 1.02
            : isNeighbor
              ? isHovered
                  ? 0.72
                  : 0.66
              : 0.48;
        const rotateY =
            (isActive
                ? this.state.tilt.ry * 1.1
                : diff * (isHovered ? -16 : -22)) +
            this.state.dragOffset * 0.11;
        const rotateX = isActive ? this.state.tilt.rx : 0;
        const opacity = isActive ? 1 : isNeighbor ? (isHovered ? 0.96 : 0.72) : 0;
        const zIndex = isActive ? 30 : isNeighbor ? 18 : 8;
        const pointerEvents = isActive || isNeighbor ? "auto" : "none";

        return {
            isActive,
            isNeighbor,
            opacity,
            style: `z-index: ${zIndex}; opacity: ${opacity}; pointer-events: ${pointerEvents}; transform: translate3d(${x.toFixed(1)}px, ${y}px, ${z}px) scale(${scale}) rotateY(${rotateY.toFixed(1)}deg) rotateX(${rotateX.toFixed(1)}deg);`,
        };
    }

    getBackdropStyle() {
        return `transform: translate3d(${(-this.state.tilt.px * 0.45).toFixed(1)}px, ${(-this.state.tilt.py * 0.25).toFixed(1)}px, -120px);`;
    }

    getAuraStyle() {
        const p = this.activeProduct;
        return `background: radial-gradient(circle, ${p.auraSoft} 0%, ${p.auraEdge} 48%, transparent 74%);`;
    }

    openInspector() {
        this.resetInspector();
        const firstHotspot = this.activeProduct.hotspots?.[0];
        if (firstHotspot) {
            this.state.selectedHotspotId = firstHotspot.id;
        }
        this.state.inspectOpen = true;
    }

    closeInspector() {
        this.state.inspectOpen = false;
        this.inspectDrag = null;
    }

    resetInspector() {
        this.state.inspectTilt = { rx: 4, ry: -8 };
        this.state.inspectZoom = 1;
    }

    adjustZoom(delta) {
        const next = Math.min(2, Math.max(1, Number((this.state.inspectZoom + delta).toFixed(2))));
        this.state.inspectZoom = next;
    }

    selectHotspot(id) {
        this.state.selectedHotspotId = id;
    }

    onInspectPointerDown(ev) {
        this.inspectDrag = { x: ev.clientX, y: ev.clientY };
    }

    onInspectPointerMove(ev) {
        if (!this.inspectDrag) return;
        const dx = ev.clientX - this.inspectDrag.x;
        const dy = ev.clientY - this.inspectDrag.y;
        this.inspectDrag = { x: ev.clientX, y: ev.clientY };
        this.state.inspectTilt = {
            rx: Math.max(-22, Math.min(22, this.state.inspectTilt.rx - dy * 0.3)),
            ry: Math.max(-32, Math.min(32, this.state.inspectTilt.ry + dx * 0.35)),
        };
    }

    onInspectPointerUp() {
        this.inspectDrag = null;
    }

    getInspectorTransformStyle() {
        const { rx, ry } = this.state.inspectTilt;
        const zoom = this.state.inspectZoom;
        return `transform: perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${zoom});`;
    }

    startAutoOrbit() {
        if (this.orbitTimer) {
            clearInterval(this.orbitTimer);
        }
        this.orbitTimer = setInterval(() => {
            if (
                !this.state.autoOrbit ||
                this.state.isPaused ||
                this.state.isDragging ||
                this.state.creditOpen ||
                this.state.inspectOpen ||
                this.products.length <= 1
            ) {
                return;
            }
            this.stepModel(1);
        }, 4600);
    }

    toggleAutoOrbit() {
        this.state.autoOrbit = !this.state.autoOrbit;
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
