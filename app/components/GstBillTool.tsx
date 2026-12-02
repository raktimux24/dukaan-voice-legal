'use client';

import { useMemo, useState } from 'react';

type Item = { desc: string; hsn: string; qty: string; unit: string; rate: string; gst: string };
type Party = { name: string; address: string; gstin: string; state: string };

/** GST state codes, as used in the first two digits of a GSTIN. */
const states: Array<[code: string, name: string]> = [
  ['01', 'Jammu and Kashmir'], ['02', 'Himachal Pradesh'], ['03', 'Punjab'], ['04', 'Chandigarh'], ['05', 'Uttarakhand'],
  ['06', 'Haryana'], ['07', 'Delhi'], ['08', 'Rajasthan'], ['09', 'Uttar Pradesh'], ['10', 'Bihar'], ['11', 'Sikkim'],
  ['12', 'Arunachal Pradesh'], ['13', 'Nagaland'], ['14', 'Manipur'], ['15', 'Mizoram'], ['16', 'Tripura'], ['17', 'Meghalaya'],
  ['18', 'Assam'], ['19', 'West Bengal'], ['20', 'Jharkhand'], ['21', 'Odisha'], ['22', 'Chhattisgarh'], ['23', 'Madhya Pradesh'],
  ['24', 'Gujarat'], ['26', 'Dadra and Nagar Haveli and Daman and Diu'], ['27', 'Maharashtra'], ['29', 'Karnataka'], ['30', 'Goa'],
  ['31', 'Lakshadweep'], ['32', 'Kerala'], ['33', 'Tamil Nadu'], ['34', 'Puducherry'], ['35', 'Andaman and Nicobar Islands'],
  ['36', 'Telangana'], ['37', 'Andhra Pradesh'], ['38', 'Ladakh'],
];
const stateName = (code: string) => states.find(([c]) => c === code)?.[1] ?? '';
const gstinPattern = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

const num = (value: string) => { const n = Number.parseFloat(value); return Number.isFinite(n) && n >= 0 ? n : 0; };
const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;
const money = (n: number) => n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
const below100 = (n: number) => (n < 20 ? ones[n] : `${tens[Math.floor(n / 10)]}${n % 10 ? ` ${ones[n % 10]}` : ''}`);
const below1000 = (n: number) => (n < 100 ? below100(n) : `${ones[Math.floor(n / 100)]} Hundred${n % 100 ? ` ${below100(n % 100)}` : ''}`);
/** Whole rupees in words, in the Indian system (thousand, lakh, crore). */
export function rupeesInWords(amount: number) {
  let n = Math.round(amount);
  if (n === 0) return 'Zero rupees only';
  const parts: string[] = [];
  const crore = Math.floor(n / 10000000); n %= 10000000;
  const lakh = Math.floor(n / 100000); n %= 100000;
  const thousand = Math.floor(n / 1000); n %= 1000;
  if (crore) parts.push(`${crore < 1000 ? below1000(crore) : crore.toLocaleString('en-IN')} Crore`);
  if (lakh) parts.push(`${below100(lakh)} Lakh`);
  if (thousand) parts.push(`${below100(thousand)} Thousand`);
  if (n) parts.push(below1000(n));
  return `${parts.join(' ')} rupees only`;
}

const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const showDate = (iso: string) => { const [y, m, d] = iso.split('-'); return y && m && d ? `${d}-${m}-${y}` : iso; };
const blankItem = (): Item => ({ desc: '', hsn: '', qty: '1', unit: 'pcs', rate: '', gst: '' });
const csvCell = (value: string | number) => { const text = String(value); return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text; };

function download(name: string, type: string, body: string) {
  const url = URL.createObjectURL(new Blob([body], { type }));
  const link = document.createElement('a');
  link.href = url; link.download = name; document.body.appendChild(link); link.click(); link.remove();
  URL.revokeObjectURL(url);
}

export function GstBillTool() {
  const [kind, setKind] = useState<'tax' | 'plain'>('tax');
  const [seller, setSeller] = useState<Party>({ name: '', address: '', gstin: '', state: '29' });
  const [buyer, setBuyer] = useState<Party>({ name: '', address: '', gstin: '', state: '29' });
  const [invoiceNo, setInvoiceNo] = useState('1');
  const [date, setDate] = useState(today);
  const [inclusive, setInclusive] = useState(true);
  const [items, setItems] = useState<Item[]>([blankItem()]);

  const withTax = kind === 'tax';
  const interState = withTax && seller.state !== buyer.state;

  const bill = useMemo(() => {
    const lines = items.map((item) => {
      const amount = num(item.qty) * num(item.rate);
      const rate = withTax ? num(item.gst) / 100 : 0;
      const taxable = round2(withTax && inclusive ? amount / (1 + rate) : amount);
      const tax = round2(taxable * rate);
      return { ...item, taxable, tax, half: round2(tax / 2), total: round2(taxable + tax) };
    });
    const taxable = round2(lines.reduce((sum, line) => sum + line.taxable, 0));
    const tax = round2(lines.reduce((sum, line) => sum + line.tax, 0));
    const exact = round2(taxable + tax);
    const total = Math.round(exact);
    return { lines, taxable, tax, half: round2(tax / 2), roundOff: round2(total - exact), total };
  }, [items, inclusive, withTax]);

  const setItem = (index: number, patch: Partial<Item>) => setItems((list) => list.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  const gstinProblem = (value: string) => (withTax && value && !gstinPattern.test(value) ? 'This does not look like a 15-character GSTIN.' : '');
  const title = withTax ? 'Tax Invoice' : 'Bill';
  const fileBase = `${withTax ? 'gst-bill' : 'bill'}-${invoiceNo || '1'}`;

  function downloadCsv() {
    const taxHead = !withTax ? [] : interState ? ['GST %', 'Taxable value', 'IGST'] : ['GST %', 'Taxable value', 'CGST', 'SGST'];
    const rows: Array<Array<string | number>> = [
      [title], ['Sold by', seller.name], ['Address', seller.address], ...(withTax ? [['GSTIN', seller.gstin]] : []),
      ['Bill number', invoiceNo], ['Date', showDate(date)], ['Billed to', buyer.name], ['Buyer address', buyer.address],
      ...(withTax ? [['Buyer GSTIN', buyer.gstin], ['Place of supply', `${stateName(buyer.state)} (${buyer.state})`]] : []),
      [], ['No.', 'Item', ...(withTax ? ['HSN/SAC'] : []), 'Qty', 'Unit', 'Rate', ...taxHead, 'Amount'],
      ...bill.lines.map((line, i) => [i + 1, line.desc, ...(withTax ? [line.hsn] : []), line.qty, line.unit, line.rate,
        ...(!withTax ? [] : interState ? [line.gst, line.taxable, line.tax] : [line.gst, line.taxable, line.half, round2(line.tax - line.half)]), line.total]),
      [], ...(withTax ? [['Taxable value', bill.taxable], ...(interState ? [['IGST', bill.tax]] : [['CGST', bill.half], ['SGST', round2(bill.tax - bill.half)]])] : []),
      ['Round off', bill.roundOff], ['Total', bill.total], ['In words', rupeesInWords(bill.total)],
    ];
    download(`${fileBase}.csv`, 'text/csv;charset=utf-8', `﻿${rows.map((row) => row.map(csvCell).join(',')).join('\r\n')}`);
  }

  function downloadWord() {
    const sheet = document.getElementById('gbt-bill');
    if (!sheet) return;
    const css = 'body{font-family:Arial,sans-serif;font-size:11pt;color:#111}table{border-collapse:collapse;width:100%}th,td{border:1px solid #777;padding:5px 7px;text-align:left;vertical-align:top}h2{text-align:center;margin:0 0 10px}.gbt-num{text-align:right}.gbt-sheet-top,.gbt-sheet-parties{width:100%}';
    download(`${fileBase}.doc`, 'application/msword', `<html><head><meta charset="utf-8"><style>${css}</style></head><body>${sheet.innerHTML}</body></html>`);
  }

  const party = (label: string, value: Party, set: (next: Party) => void, isBuyer: boolean) => (
    <fieldset className="gbt-group">
      <legend>{label}</legend>
      <label>{isBuyer ? 'Customer name' : 'Shop name'}<input value={value.name} onChange={(e) => set({ ...value, name: e.target.value })} autoComplete="off" /></label>
      <label>Address<textarea rows={2} value={value.address} onChange={(e) => set({ ...value, address: e.target.value })} /></label>
      {withTax ? <>
        <label>{isBuyer ? 'Customer GSTIN (if registered)' : 'Your GSTIN'}
          <input value={value.gstin} maxLength={15} onChange={(e) => { const gstin = e.target.value.toUpperCase().replace(/[^0-9A-Z]/g, ''); set({ ...value, gstin, state: states.some(([c]) => c === gstin.slice(0, 2)) ? gstin.slice(0, 2) : value.state }); }} autoComplete="off" spellCheck={false} />
          {gstinProblem(value.gstin) ? <small className="gbt-warn">{gstinProblem(value.gstin)}</small> : null}
        </label>
        <label>{isBuyer ? 'Place of supply (customer’s state)' : 'Your state'}
          <select value={value.state} onChange={(e) => set({ ...value, state: e.target.value })}>{states.map(([code, name]) => <option key={code} value={code}>{name} ({code})</option>)}</select>
        </label>
      </> : null}
    </fieldset>
  );

  return (
    <div className="gbt">
      <div className="gbt-form">
        <fieldset className="gbt-group gbt-kind">
          <legend>Type of bill</legend>
          <label className="gbt-check"><input type="radio" name="gbt-kind" checked={withTax} onChange={() => setKind('tax')} />GST tax invoice (my shop is GST registered)</label>
          <label className="gbt-check"><input type="radio" name="gbt-kind" checked={!withTax} onChange={() => setKind('plain')} />Bill without GST (my shop is not registered)</label>
        </fieldset>
        {party('Sold by', seller, setSeller, false)}
        {party('Billed to', buyer, setBuyer, true)}
        <fieldset className="gbt-group gbt-pair">
          <legend>Bill details</legend>
          <label>Bill number<input value={invoiceNo} maxLength={16} onChange={(e) => setInvoiceNo(e.target.value)} autoComplete="off" /></label>
          <label>Date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
          {withTax ? <label className="gbt-check gbt-wide"><input type="checkbox" checked={inclusive} onChange={(e) => setInclusive(e.target.checked)} />The rates I type already include GST</label> : null}
        </fieldset>
        <fieldset className="gbt-group">
          <legend>Items</legend>
          {items.map((item, index) => (
            <div className="gbt-item" key={index}>
              <label className="gbt-desc">Item<input value={item.desc} onChange={(e) => setItem(index, { desc: e.target.value })} /></label>
              {withTax ? <label>HSN/SAC<input value={item.hsn} inputMode="numeric" onChange={(e) => setItem(index, { hsn: e.target.value })} /></label> : null}
              <label>Qty<input value={item.qty} inputMode="decimal" onChange={(e) => setItem(index, { qty: e.target.value })} /></label>
              <label>Unit<input value={item.unit} onChange={(e) => setItem(index, { unit: e.target.value })} /></label>
              <label>Rate ₹<input value={item.rate} inputMode="decimal" onChange={(e) => setItem(index, { rate: e.target.value })} /></label>
              {withTax ? <label>GST %<input value={item.gst} inputMode="decimal" onChange={(e) => setItem(index, { gst: e.target.value })} /></label> : null}
              {items.length > 1 ? <button type="button" className="gbt-remove" onClick={() => setItems((list) => list.filter((_, i) => i !== index))} aria-label={`Remove item ${index + 1}`}>Remove</button> : null}
            </div>
          ))}
          <button type="button" className="gbt-add" onClick={() => setItems((list) => [...list, blankItem()])}>Add another item</button>
        </fieldset>
        <div className="gbt-actions">
          <button type="button" className="gbt-primary" onClick={() => window.print()}>Print or save as PDF</button>
          <button type="button" onClick={downloadCsv}>Download for Excel</button>
          <button type="button" onClick={downloadWord}>Download for Word</button>
        </div>
        <p className="gbt-note">Nothing you type leaves this page. The bill is made in your browser and is not saved or sent to Samaan Bol.</p>
      </div>

      <div className="gbt-preview" aria-label="Bill preview">
        <div className="gbt-sheet" id="gbt-bill">
          <h2>{title}</h2>
          <table className="gbt-sheet-parties">
            <tbody>
              <tr>
                <td>
                  <strong>{seller.name || 'Your shop name'}</strong><br />{seller.address || 'Shop address'}
                  {withTax ? <><br />GSTIN: {seller.gstin || '—'}<br />State: {stateName(seller.state)} ({seller.state})</> : null}
                </td>
                <td>
                  {withTax ? 'Invoice' : 'Bill'} no.: <strong>{invoiceNo || '—'}</strong><br />Date: {showDate(date)}
                  {withTax ? <><br />Place of supply: {stateName(buyer.state)} ({buyer.state})</> : null}
                </td>
              </tr>
              <tr>
                <td colSpan={2}>
                  Billed to: <strong>{buyer.name || 'Customer name'}</strong>{buyer.address ? <><br />{buyer.address}</> : null}
                  {withTax && buyer.gstin ? <><br />GSTIN: {buyer.gstin}</> : null}
                </td>
              </tr>
            </tbody>
          </table>
          <table className="gbt-sheet-items">
            <thead>
              <tr>
                <th>No.</th><th>Item</th>{withTax ? <th>HSN/SAC</th> : null}<th className="gbt-num">Qty</th><th className="gbt-num">Rate</th>
                {withTax ? <><th className="gbt-num">GST %</th><th className="gbt-num">Taxable value</th>{interState ? <th className="gbt-num">IGST</th> : <><th className="gbt-num">CGST</th><th className="gbt-num">SGST</th></>}</> : null}
                <th className="gbt-num">Amount</th>
              </tr>
            </thead>
            <tbody>
              {bill.lines.map((line, index) => (
                <tr key={index}>
                  <td>{index + 1}</td><td>{line.desc || '—'}</td>{withTax ? <td>{line.hsn}</td> : null}
                  <td className="gbt-num">{line.qty} {line.unit}</td><td className="gbt-num">{money(num(line.rate))}</td>
                  {withTax ? <><td className="gbt-num">{num(line.gst)}</td><td className="gbt-num">{money(line.taxable)}</td>{interState ? <td className="gbt-num">{money(line.tax)}</td> : <><td className="gbt-num">{money(line.half)}</td><td className="gbt-num">{money(round2(line.tax - line.half))}</td></>}</> : null}
                  <td className="gbt-num">{money(line.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <table className="gbt-sheet-totals">
            <tbody>
              {withTax ? <>
                <tr><td>Taxable value</td><td className="gbt-num">{money(bill.taxable)}</td></tr>
                {interState ? <tr><td>IGST</td><td className="gbt-num">{money(bill.tax)}</td></tr> : <>
                  <tr><td>CGST</td><td className="gbt-num">{money(bill.half)}</td></tr>
                  <tr><td>SGST</td><td className="gbt-num">{money(round2(bill.tax - bill.half))}</td></tr>
                </>}
              </> : null}
              {bill.roundOff ? <tr><td>Round off</td><td className="gbt-num">{money(bill.roundOff)}</td></tr> : null}
              <tr><td><strong>Total</strong></td><td className="gbt-num"><strong>₹{money(bill.total)}</strong></td></tr>
            </tbody>
          </table>
          <p>Amount in words: {rupeesInWords(bill.total)}</p>
          <p className="gbt-sign">For {seller.name || 'your shop'}<br /><br />Authorised signatory</p>
        </div>
      </div>
    </div>
  );
}
