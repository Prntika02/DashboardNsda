(() => {
  const root = document.documentElement;

  // Active nav item (raw JS)
  const menu = document.querySelector('.menu');
  if (menu) {
    menu.addEventListener('click', (e) => {
      const li = e.target.closest('li');
      if (!li) return;
      menu.querySelectorAll('li').forEach((x) => x.classList.remove('active'));
      li.classList.add('active');
    });
  }

  // Simple "Revenue report" month switcher
  const monthBtn = document.getElementById('revenueMonth');
  const bars = document.querySelectorAll('[data-bar]');

  const revenueData = {
    monthly: [70, 40, 95, 55, 120, 65, 85, 45, 105, 60, 130, 70],
    weekly:  [30, 18, 45, 25, 52, 28, 40, 22, 48, 26, 55, 30]
  };

  if (monthBtn && bars.length) {
    monthBtn.addEventListener('click', () => {
      const next = root.dataset.revenueView === 'weekly' ? 'monthly' : 'weekly';
      root.dataset.revenueView = next;

      const key = next;
      const values = revenueData[key] || revenueData.monthly;

      bars.forEach((bar, i) => {
        bar.style.height = values[i] ? `${values[i]}px` : '0px';
      });

      monthBtn.textContent = next === 'weekly' ? 'Weekly' : 'Monthly';
    });

    // initialize
    root.dataset.revenueView = root.dataset.revenueView || 'monthly';
    const initKey = root.dataset.revenueView;
    const initValues = revenueData[initKey] || revenueData.monthly;
    bars.forEach((bar, i) => {
      bar.style.height = initValues[i] ? `${initValues[i]}px` : '0px';
    });

    monthBtn.textContent = initKey === 'weekly' ? 'Weekly' : 'Monthly';
  }
})();

