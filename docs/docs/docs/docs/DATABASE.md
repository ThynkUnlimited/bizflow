# BizFlow Database Design

## Authentication

Supabase Auth

---

## Companies

* id
* owner_id
* company_name
* business_type
* phone
* email
* country
* currency
* logo_url
* tax_pin
* financial_year_start
* created_at

---

## Company Members

* id
* company_id
* user_id
* role
* status
* created_at

---

## Categories

* id
* company_id
* name
* description

---

## Products

* id
* company_id
* category_id
* sku
* barcode
* product_name
* unit
* cost_price
* selling_price
* minimum_stock
* current_stock
* created_at

---

## Customers

* id
* company_id
* customer_name
* phone
* email
* address

---

## Suppliers

* id
* company_id
* supplier_name
* phone
* email
* address

---

## Sales

* id
* company_id
* customer_id
* invoice_number
* total
* status
* created_at

---

## Sale Items

* id
* sale_id
* product_id
* quantity
* price

---

## Expenses

* id
* company_id
* expense_category
* amount
* description
* created_at

---

## Ledger

* id
* company_id
* account
* debit
* credit
* transaction_date
