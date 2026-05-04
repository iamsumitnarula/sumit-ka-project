import { useMemo, useState } from 'react';

const defaultForm = {
  month: '',
  city: '',
  avgPrice: '',
  sales: '',
  listings: '',
  dom: '',
  yoy: '',
  mom: '',
};

const teamSignature = `Team Narula\nSumit Narula: 647-895-2684\nDave Narula: 416-845-3283\nEmail: teamnarula@gmail.com\nWebsite: www.teamnarula.com`;

function formatCurrency(value) {
  const n = Number(value);
  if (Number.isNaN(n)) return value;
  return new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 0,
  }).format(n);
}

function parseSigned(value) {
  const n = Number(value);
  if (Number.isNaN(n)) return value;
  return `${n > 0 ? '+' : ''}${n.toFixed(1)}%`;
}

export default function App() {
  const [form, setForm] = useState(defaultForm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const generated = useMemo(() => {
    const month = form.month || '[Month]';
    const area = form.city || '[City/Area]';
    const avg = form.avgPrice ? formatCurrency(form.avgPrice) : '[Average Price]';
    const sales = form.sales || '[Sales]';
    const listings = form.listings || '[Active Listings]';
    const dom = form.dom || '[Days on Market]';
    const yoy = form.yoy ? parseSigned(form.yoy) : '[YoY %]';
    const mom = form.mom ? parseSigned(form.mom) : '[MoM %]';

    const summary = `${month} market update for ${area}: The average home price came in at ${avg}, with ${sales} sales and ${listings} active listings. Homes spent an average of ${dom} days on market. Prices are ${yoy} year-over-year and ${mom} month-over-month, showing the direction buyers and sellers need to track closely.`;

    const whatsapp = `Hi! Here's your quick ${month} ${area} real estate update:\n• Avg Price: ${avg}\n• Sales: ${sales}\n• Active Listings: ${listings}\n• Days on Market: ${dom}\n• YoY Change: ${yoy}\n• MoM Change: ${mom}\n\nIf you want a personalized strategy for buying or selling in this market, message Team Narula anytime.\n\n${teamSignature}`;

    const social = `${month} GTA Market Snapshot – ${area}\n\nAverage Price: ${avg}\nSales: ${sales}\nActive Listings: ${listings}\nDays on Market: ${dom}\nYoY: ${yoy} | MoM: ${mom}\n\nThe market is always local — strategy matters. If you're planning a move, let's build the right plan for you.\n\n#TeamNarula #GTARealEstate #TorontoRealEstate #MarketUpdate #HomeSelling #HomeBuying`;

    const blog = `In ${month}, the ${area} real estate market reflected a nuanced balance between demand and inventory. With an average price of ${avg}, a total of ${sales} completed sales, and ${listings} active listings available, buyers had a clearer view of options while sellers needed sharper positioning. Properties averaged ${dom} days on market, and price movement of ${yoy} year-over-year and ${mom} month-over-month suggests a market that rewards informed timing, pricing precision, and expert local guidance.`;

    return { summary, whatsapp, social, blog };
  }, [form]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <h1>Team Narula Content Studio</h1>
          <p>GTA monthly market update generator</p>
        </div>
        <div className="brand-card">
          <strong>Team Narula</strong>
          <span>Sumit Narula: 647-895-2684</span>
          <span>Dave Narula: 416-845-3283</span>
          <span>teamnarula@gmail.com</span>
          <span>www.teamnarula.com</span>
        </div>
      </header>

      <main className="grid">
        <section className="panel input-panel">
          <h2>Enter Monthly GTA Stats</h2>
          <div className="form-grid">
            {[
              ['month', 'Month'],
              ['city', 'City/Area'],
              ['avgPrice', 'Average price (CAD)'],
              ['sales', 'Number of sales'],
              ['listings', 'Active listings'],
              ['dom', 'Days on market'],
              ['yoy', 'Year-over-year price change (%)'],
              ['mom', 'Month-over-month price change (%)'],
            ].map(([name, label]) => (
              <label key={name}>
                <span>{label}</span>
                <input
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  placeholder={label}
                />
              </label>
            ))}
          </div>
        </section>

        <section className="panel output-panel">
          <h2>Generated Content</h2>

          <article>
            <h3>1) Client-friendly market summary</h3>
            <p>{generated.summary}</p>
          </article>

          <article>
            <h3>2) WhatsApp message</h3>
            <textarea readOnly value={generated.whatsapp} rows={8} />
          </article>

          <article>
            <h3>3) Instagram/Facebook caption</h3>
            <textarea readOnly value={generated.social} rows={8} />
          </article>

          <article>
            <h3>4) Blog-style paragraph</h3>
            <p>{generated.blog}</p>
          </article>
        </section>
      </main>
    </div>
  );
}
