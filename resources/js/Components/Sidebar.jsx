import React from "react";
import { Link, usePage } from "@inertiajs/react";
import NavItem from "../Components/NavItem";
import hasAnyPermission from "../utils/hasAnyPermission";

const sidebarSections = [
    {
        title: "Dashboard",
        items: [
            {
                href: "/admin/dashboard",
                icon: "bi-house-door",
                label: "Dashboard",
                permission: "dashboard.index",
            },
        ],
    },
    {
        title: "Management User",
        items: [
            {
                href: "/admin/roles",
                icon: "bi-shield-lock",
                label: "Roles",
                permission: "roles.index",
            },
            {
                href: "/admin/users",
                icon: "bi-person",
                label: "Users",
                permission: "users.index",
            },
        ],
    },
    {
        title: "Master Data",
        items: [
            {
                href: "/admin/suppliers",
                icon: "bi-truck",
                label: "Suppliers",
                permission: "suppliers.index",
            },
            {
                href: "/admin/customers",
                icon: "bi-people",
                label: "Customers",
                permission: "customers.index",
            },
            {
                href: "/admin/categories",
                icon: "bi-list-ul",
                label: "Categories",
                permission: "categories.index",
            },
            {
                href: "/admin/brands",
                icon: "bi-tag",
                label: "Brands",
                permission: "brands.index",
            },
            {
                href: "/admin/units",
                icon: "bi-rulers",
                label: "Units",
                permission: "units.index",
            },
            {
                href: "/admin/products",
                icon: "bi-box",
                label: "Products",
                permission: "products.index",
            },
            {
                href: "/admin/stocks",
                icon: "bi-box-seam",
                label: "Stock In",
                permission: "stocks.index",
            },
            {
                href: "/admin/companies",
                icon: "bi bi-building",
                label: "Perusahaan",
                permission: "companies.index",
            },
            {
                href: "/admin/gudangs",
                icon: "bi bi-boxes",
                label: "Gudang Utama",
                permission: "gudangs.index",
            },
            {
                href: "/admin/locations",
                icon: "bi bi-building",
                label: "Gudang Cabang",
                permission: "locations.index",
            },
        ],
    },
    {
        title: "Transactions",
        items: [
            {
                href: "/admin/sales",
                icon: "bi-cash",
                label: "Sales",
                permission: "transactions.index",
            },
        ],
        items: [
            {
                href: "/admin/purchase-orders",
                icon: "bi-cart-plus",
                label: "Purchase Orders",
                permission: "purchase-orders.index",
            },
        ],
    },
    {
        title: "Kasir",
        items: [
            {
                href: "/admin/cashiers",
                icon: "bi-cash-stack",
                label: "Buka Kasir",
                permission: "buka-kasir.index"
            },
        ],
    },
    {
        title: "Reports",
        items: [
            {
                href: "/admin/report",
                icon: "bi-clipboard-data",
                label: "Reports",
                permission: "reports.index",
            },
            {
                href: "/admin/stock-opnames",
                icon: "bi-journal-check",
                label: "Stock Opnames",
                permission: "stock-opnames.index",
            },
            {
                href: "/admin/stock-cards",
                icon: "bi-card-checklist",
                label: "Kartu Stok",
                permission: "stock-cards.index",
            },
        ],
    },
    {
        title: "Log Sistem",
        items: [
            {
                href: "/admin/system-logs",
                icon: "bi bi-journal-text",
                label: "Log Sistem",
                permission: "system-logs.index",
            },
        ],
    },
];

const SidebarContent = () => {
    return (
        <ul className="nav nav-pills flex-column gap-1">
            {sidebarSections.map((section, index) => {

                const allowedItems = section.items.filter(
                    (item) =>
                        !item.permission ||
                        hasAnyPermission([item.permission])
                );

                if (!allowedItems.length) return null;

                return (
                    <div key={index}>
                        <li className="text-muted small mt-4 mb-2">
                            {section.title}
                        </li>

                        {allowedItems.map((item, i) => (
                            <NavItem
                                className="mb-2"
                                key={i}
                                href={item.href}
                                icon={item.icon}
                                label={item.label}
                            />
                        ))}
                    </div>
                );
            })}
        </ul>
    );
};

const Sidebar = () => {
    const { auth, is_cashier_open } = usePage().props;
    console.log("is_cashier_open:", is_cashier_open);
    const canOpenCashier = hasAnyPermission(["buka-kasir.create"]);

    if (!auth) return null;

    if (!is_cashier_open && !canOpenCashier) return null;

    return (
        <>
            {/* ===== DESKTOP SIDEBAR ===== */}
            <aside
                className="d-none d-xl-flex bg-white border-end vh-100 flex-column position-fixed pb-5"
                style={{ width: 260, top: 0, left: 0, zIndex: 1030 }}
            >
                <div className="px-3 py-3 border-bottom d-flex align-items-center gap-2">
                    <div
                        className="rounded-3 d-flex align-items-center justify-content-center text-white fw-bold"
                        style={{
                            width: 32,
                            height: 32,
                            background:
                                "linear-gradient(135deg, #0d6efd, #6610f2)",
                        }}
                    >
                        <i className="bi bi-shop fs-5"></i>
                    </div>

                    <div className="fw-bold fs-5">EasyPOS</div>
                </div>

                <div className="overflow-auto px-3">
                    <SidebarContent />
                </div>
            </aside>

            {/* ===== MOBILE OFFCANVAS ===== */}
            <div
                className="offcanvas offcanvas-start d-xl-none"
                tabIndex="-1"
                id="offcanvasSidebar"
            >
                <div className="offcanvas-header">
                    <h5 className="offcanvas-title fw-bold">EasyPOS</h5>
                    <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="offcanvas"
                    />
                </div>
                <div className="offcanvas-body px-3">
                    <SidebarContent />
                </div>
            </div>
        </>
    );
};

export default Sidebar;
