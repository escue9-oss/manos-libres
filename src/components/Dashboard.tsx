import React from 'react';
import { useSalesStore } from '../stores/salesStore';

const Dashboard: React.FC = () => {
  const { history, prices } = useSalesStore();

  // Calculate weekly data
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - 6);

  const weekSales = history.filter((sale) => {
    const saleDate = new Date(sale.dayKey);
    return saleDate >= weekStart && saleDate <= today;
  });

  const dailyTotals = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - i));
    const dayKey = date.toISOString().slice(0, 10);
    const daySales = weekSales.filter((s) => s.dayKey === dayKey);
    return daySales.reduce((sum, s) => sum + s.total, 0);
  });

  const totalBalance = dailyTotals.reduce((sum, t) => sum + t, 0);
  const yesterday = dailyTotals[5] || 0;
  const todayTotal = dailyTotals[6] || 0;
  const delta = todayTotal - yesterday;
  const deltaPercent = yesterday ? ((delta / yesterday) * 100).toFixed(1) : '0.0';

  const productTotals = {
    empanada: weekSales.reduce((sum, s) => sum + s.items.empanada * prices.empanada, 0),
    pizza: weekSales.reduce((sum, s) => sum + s.items.pizza * prices.pizza, 0),
    bondiola: weekSales.reduce((sum, s) => sum + s.items.bondiola * prices.bondiola, 0),
  };

  const productCounts = {
    empanada: weekSales.reduce((sum, s) => sum + s.items.empanada, 0),
    pizza: weekSales.reduce((sum, s) => sum + s.items.pizza, 0),
    bondiola: weekSales.reduce((sum, s) => sum + s.items.bondiola, 0),
  };

  const maxBar = Math.max(...dailyTotals);

  return (
    <div className="tab-content">
      <div className="balance-card">
        <div className="balance-decoration"></div>
        <div className="balance-content">
          <div className="balance-label">Balance semanal</div>
          <div className="balance-amount">${totalBalance.toLocaleString()}</div>
          <div className="balance-delta" style={{ color: delta >= 0 ? 'var(--green)' : 'var(--red)' }}>
            {delta >= 0 ? '+' : ''}${delta.toLocaleString()} ({deltaPercent}%)
          </div>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-item">
          <div className="stat-value" style={{ color: 'var(--orange)' }}>{productCounts.empanada}</div>
          <div className="stat-label">EMPANADAS</div>
        </div>
        <div className="stat-item">
          <div className="stat-value" style={{ color: 'var(--red)' }}>{productCounts.pizza}</div>
          <div className="stat-label">PIZZAS</div>
        </div>
        <div className="stat-item">
          <div className="stat-value" style={{ color: 'var(--yellow)' }}>{productCounts.bondiola}</div>
          <div className="stat-label">BONDIOLAS</div>
        </div>
      </div>

      <div className="chart">
        {dailyTotals.map((total, i) => (
          <div key={i} className="chart-bar-container">
            <div
              className={`chart-bar ${i === 6 ? 'today' : ''}`}
              style={{ height: maxBar ? `${(total / maxBar) * 90}px` : '0px' }}
            ></div>
            <div className="chart-label">LMXJVSD'[i]</div>
          </div>
        ))}
      </div>

      <div className="product-breakdown">
        <div className="breakdown-item">
          <div className="breakdown-dot" style={{ backgroundColor: 'var(--orange)' }}></div>
          <span>Empanadas</span>
          <span>{productCounts.empanada} uds</span>
          <span>${productTotals.empanada.toLocaleString()}</span>
        </div>
        <div className="breakdown-item">
          <div className="breakdown-dot" style={{ backgroundColor: 'var(--red)' }}></div>
          <span>Pizzas</span>
          <span>{productCounts.pizza} uds</span>
          <span>${productTotals.pizza.toLocaleString()}</span>
        </div>
        <div className="breakdown-item">
          <div className="breakdown-dot" style={{ backgroundColor: 'var(--yellow)' }}></div>
          <span>Bondiola</span>
          <span>{productCounts.bondiola} uds</span>
          <span>${productTotals.bondiola.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;