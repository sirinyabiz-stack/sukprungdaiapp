// Original baseline schedule from image metadata (Will be copied dynamically to user state)
const BASELINE_DATA = {
  1: {
      avgIncome: 55000,
      targetCum: 660000,
      kpi: "ศึกษาตลาด ทำคอนเทนต์ และเริ่มโปรแกรม Affiliate เพื่อสะสมเงิน",
      breakdown: {tk1: 15000, tk2: 10000, tk3: 10000, tk4: 0, shopee: 15000, other: 5000}
  },
  2: {
      avgIncome: 200000,
      targetCum: 3060000,
      kpi: "สร้างความน่าเชื่อถือ วางแผนขยายฐานผู้ติดตามให้เติบโต",
      breakdown: {tk1: 40000, tk2: 30000, tk3: 40000, tk4: 20000, shopee: 50000, other: 20000}
  },
  3: {
      avgIncome: 350000,
      targetCum: 7260000,
      kpi: "เปิดตัวแบรนด์ สุข ปรุง ได้ by ป้อม ของตัวเองอย่างเป็นทางการ",
      breakdown: {tk1: 50000, tk2: 40000, tk3: 50000, tk4: 100000, shopee: 80000, other: 30000}
  },
  4: {
      avgIncome: 350000,
      targetCum: 11460000,
      kpi: "เพิ่มตัวเลือกสินค้าเป็น 3-5 SKU เพื่อความหลากหลายของตลาด",
      breakdown: {tk1: 50000, tk2: 40000, tk3: 50000, tk4: 100000, shopee: 80000, other: 30000}
  },
  5: {
      avgIncome: 350000,
      targetCum: 15660000,
      kpi: "เริ่มวางระบบสร้างรายได้กึ่งอัตโนมัติ (Passive Flow)",
      breakdown: {tk1: 50000, tk2: 40000, tk3: 50000, tk4: 100000, shopee: 80000, other: 30000}
  },
  6: {
      avgIncome: 800000,
      targetCum: 25260000,
      kpi: "สเกลอัพเต็มพิกัด ขยายทีมงาน ระบบตัวแทนจำหน่าย",
      breakdown: {tk1: 80000, tk2: 60000, tk3: 80000, tk4: 350000, shopee: 150000, other: 80000}
  },
  7: {
      avgIncome: 850000,
      targetCum: 35460000,
      kpi: "จัดหาซื้อที่ดินเกษียณมูลค่า 8 ล้านบาท บรรลุเป้าหมายที่ดิน",
      breakdown: {tk1: 80000, tk2: 70000, tk3: 80000, tk4: 380000, shopee: 160000, other: 80000}
  },
  8: {
      avgIncome: 900000,
      targetCum: 46260000,
      kpi: "ซื้อรถบ้าน Motor Home มูลค่า 5 ล้านบาทตามฝัน",
      breakdown: {tk1: 80000, tk2: 70000, tk3: 80000, tk4: 420000, shopee: 170000, other: 80000}
  },
  9: {
      avgIncome: 950000,
      targetCum: 57660000,
      kpi: "ขยายฐานรักษาความภักดีของคอมมูนิตี้ลูกค้า",
      breakdown: {tk1: 80000, tk2: 80000, tk3: 90000, tk4: 450000, shopee: 170000, other: 80000}
  },
  10: {
      avgIncome: 1000000,
      targetCum: 69660000,
      kpi: "เกษียณ 100% ครอบครองบ้านเดี่ยว 12 ล้าน มีความสุขสมบูรณ์แบบ",
      breakdown: {tk1: 80000, tk2: 80000, tk3: 100000, tk4: 480000, shopee: 180000, other: 80000}
  }
};

// Preset channels helper (Loaded automatically if state is empty)
const PRESET_CHANNELS = [
  { id: "ch-preset-1", platform: "TikTok", name: "TikTok ช่อง 1 - ของใช้ในบ้าน & สวน", details: "รีวิว Home Gadget, ของใช้ภายในบ้าน" },
  { id: "ch-preset-2", platform: "TikTok", name: "TikTok ช่อง 2 - ไลฟ์สไตล์ & แคมป์ปิ้ง", details: "รีวิว เต็นท์, อุปกรณ์เดินทาง, Niche Community" },
  { id: "ch-preset-3", platform: "TikTok", name: "TikTok ช่อง 3 - สุขภาพ & บิวตี้", details: "สินค้า สุขภาพ, Affiliate, Margin สูง" },
  { id: "ch-preset-4", platform: "TikTok", name: "TikTok ช่อง 4 - แบรนด์ สุข ปรุง ได้ by ป้อม", details: "Digital products, คอร์สออนไลน์, ระบบสมาชิก" },
  { id: "ch-preset-5", platform: "Facebook Page", name: "Facebook Page - สุข ปรุง ได้", details: "สร้างตัวตน, ทำคอนเทนต์สร้างการมองเห็น" },
  { id: "ch-preset-6", platform: "Facebook Group", name: "Facebook Group - แฟนคลับคุณป้อม", details: "ชุมชนขายสินค้า Digital Product และแชร์แผนการเงิน" },
  { id: "ch-preset-7", platform: "Shopee Affiliate", name: "Shopee - ช่องทางแชร์ Affiliate", details: "รับค่าคอมมิชชันสินค้าไลฟ์สไตล์" }
];

// State Store variables
let appState = {
  currentAge: 41,
  retirementAge: 50,
  targetCash: 10000000,
  targetPortfolio: 5000000,
  customAssets: [
      { id: 'asset-1', name: 'ที่ดิน', amount: 8000000 },
      { id: 'asset-2', name: 'รถบ้าน', amount: 5000000 }
  ],
  activeTab: 'dashboard',
  selectedRoadmapYear: 1,
  securityPin: '1234',
  ledgerEntries: [],
  incomeChannels: [],
  baselineData: null // Customized Roadmap target plans
};

let tempEnteredPin = "";
let globalChartInstance = null;

window.onload = function() {
  loadStateFromLocalStorage();
  initPINLockCheck();
  recalculateRetirementEngine();
  recomputeJars();
  renderJarPresetButtons();
  renderRoadmapYearsScroller();
  renderChannelList();
  populateLedgerChannelsDropdown();
  renderCustomAssetsUI();
};

// ==================== CUSTOM ASSETS MANAGER ====================
function renderCustomAssetsUI() {
  const container = document.getElementById('custom-asset-list');
  if (!container) return;
  container.innerHTML = "";
  appState.customAssets.forEach(asset => {
      container.innerHTML += `
      <div class="bg-emerald-950/50 p-2 rounded-lg border border-emerald-900/50 flex justify-between items-center text-xs">
          <div>
              <span class="text-white font-bold">${asset.name}</span>
              <span class="text-gold-400 block">${asset.amount.toLocaleString()} ฿</span>
          </div>
          <div class="flex gap-2">
              <button onclick="editCustomAsset('${asset.id}')" class="text-blue-400"><i class="fa-solid fa-edit"></i></button>
              <button onclick="deleteCustomAsset('${asset.id}')" class="text-red-400"><i class="fa-solid fa-trash-can"></i></button>
          </div>
      </div>`;
  });
}

function handleSaveCustomAsset() {
  const id = document.getElementById('cfg-asset-id').value;
  const name = document.getElementById('cfg-asset-name').value;
  const val = parseFloat(document.getElementById('cfg-asset-value').value);
  
  if (!name || isNaN(val)) {
      showCustomAlert("แจ้งเตือน", "กรุณาระบุชื่อและมูลค่าสินทรัพย์ให้ครบถ้วน");
      return;
  }
  
  if (id) {
      const idx = appState.customAssets.findIndex(a => a.id === id);
      if (idx !== -1) {
          appState.customAssets[idx] = { id, name, amount: val };
      }
  } else {
      appState.customAssets.push({ id: 'asset-' + Date.now(), name, amount: val });
  }
  
  document.getElementById('cfg-asset-id').value = "";
  document.getElementById('cfg-asset-name').value = "";
  document.getElementById('cfg-asset-value').value = "";
  
  saveStateToLocalStorage();
  renderCustomAssetsUI();
  showToast("บันทึกสินทรัพย์เรียบร้อย");
}

function editCustomAsset(id) {
  const asset = appState.customAssets.find(a => a.id === id);
  if (!asset) return;
  document.getElementById('cfg-asset-id').value = asset.id;
  document.getElementById('cfg-asset-name').value = asset.name;
  document.getElementById('cfg-asset-value').value = asset.amount;
}

function deleteCustomAsset(id) {
  appState.customAssets = appState.customAssets.filter(a => a.id !== id);
  saveStateToLocalStorage();
  renderCustomAssetsUI();
  showToast("ลบสินทรัพย์เรียบร้อย");
}

function loadStateFromLocalStorage() {
  const saved = localStorage.getItem('sukpung_app_state_2026');
  if (saved) {
      try {
          const parsed = JSON.parse(saved);
          if(parsed.securityPin) {
              appState = parsed;
              if(!appState.ledgerEntries) appState.ledgerEntries = [];
              // Initialize custom baseline copy if not present
              if(!appState.baselineData) {
                  appState.baselineData = JSON.parse(JSON.stringify(BASELINE_DATA));
              }
          }
          
          // Apply config elements on fields
          document.getElementById('cfg-current-age').value = appState.currentAge;
          document.getElementById('cfg-retirement-age').value = appState.retirementAge;
          document.getElementById('cfg-target-cash').value = appState.targetCash;
          document.getElementById('cfg-target-portfolio').value = appState.targetPortfolio;
      } catch(e) {
          console.error("Error restoration local state:", e);
      }
  } else {
      // Initial setup default presets
      appState.incomeChannels = [...PRESET_CHANNELS];
      appState.baselineData = JSON.parse(JSON.stringify(BASELINE_DATA));
      saveStateToLocalStorage();
  }
}

function saveStateToLocalStorage() {
  localStorage.setItem('sukpung_app_state_2026', JSON.stringify(appState));
}

// Custom Dialog overlay helper
function showCustomAlert(title, message, callback = null) {
  const overlay = document.getElementById('custom-dialog-overlay');
  const iconContainer = document.getElementById('dialog-icon-container');
  const titleEl = document.getElementById('dialog-title');
  const msgEl = document.getElementById('dialog-message');
  const btnCancel = document.getElementById('dialog-btn-cancel');
  const btnConfirm = document.getElementById('dialog-btn-confirm');
  
  iconContainer.innerHTML = '<i class="fa-solid fa-circle-check text-gold-400"></i>';
  iconContainer.className = "w-12 h-12 rounded-full bg-gold-500/10 text-gold-400 flex items-center justify-center text-xl mx-auto mb-4";
  titleEl.innerText = title;
  msgEl.innerText = message;
  btnCancel.style.display = 'none'; // Hide cancel for alerts
  
  const newConfirm = btnConfirm.cloneNode(true);
  btnConfirm.parentNode.replaceChild(newConfirm, btnConfirm);
  
  newConfirm.addEventListener('click', () => {
      overlay.classList.replace('flex', 'hidden');
      if (callback) callback();
  });
  
  overlay.classList.replace('hidden', 'flex');
}

function showCustomConfirm(title, message, onConfirm, onCancel = null) {
  const overlay = document.getElementById('custom-dialog-overlay');
  const iconContainer = document.getElementById('dialog-icon-container');
  const titleEl = document.getElementById('dialog-title');
  const msgEl = document.getElementById('dialog-message');
  const btnCancel = document.getElementById('dialog-btn-cancel');
  const btnConfirm = document.getElementById('dialog-btn-confirm');
  
  iconContainer.innerHTML = '<i class="fa-solid fa-triangle-exclamation text-red-400"></i>';
  iconContainer.className = "w-12 h-12 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center text-xl mx-auto mb-4";
  titleEl.innerText = title;
  msgEl.innerText = message;
  btnCancel.style.display = 'block'; // Show cancel for confirmations
  
  const newConfirm = btnConfirm.cloneNode(true);
  btnConfirm.parentNode.replaceChild(newConfirm, btnConfirm);
  const newCancel = btnCancel.cloneNode(true);
  btnCancel.parentNode.replaceChild(newCancel, btnCancel);
  
  newConfirm.addEventListener('click', () => {
      overlay.classList.replace('flex', 'hidden');
      if (onConfirm) onConfirm();
  });
  
  newCancel.addEventListener('click', () => {
      overlay.classList.replace('flex', 'hidden');
      if (onCancel) onCancel();
  });
  
  overlay.classList.replace('hidden', 'flex');
}

// Custom Toast system
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  const bgClass = type === 'success' ? 'bg-emerald-950 border-emerald-500/50' : 'bg-red-950 border-red-500/50';
  const textClass = type === 'success' ? 'text-emerald-400' : 'text-red-400';
  const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-xmark';
  
  toast.className = `${bgClass} ${textClass} border px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-lg animate-slide-in pointer-events-auto`;
  toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
  container.appendChild(toast);
  
  setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => {
          toast.remove();
      }, 300);
  }, 2500);
}

// ==================== SECURITY & LOCK CODE ====================
function initPINLockCheck() {
  const pinScreen = document.getElementById('pin-lock-screen');
  if (sessionStorage.getItem('sukpung_unlocked_session') === 'true') {
      pinScreen.style.display = 'none';
  }
}

function pressPin(digit) {
  if (tempEnteredPin.length < 4) {
      tempEnteredPin += digit;
      updatePinVisuals();
  }
  if (tempEnteredPin.length === 4) {
      setTimeout(verifyPinInput, 200);
  }
}

function clearPin() {
  tempEnteredPin = "";
  updatePinVisuals();
  hidePinErrorMessage();
}

function backspacePin() {
  tempEnteredPin = tempEnteredPin.slice(0, -1);
  updatePinVisuals();
  hidePinErrorMessage();
}

function updatePinVisuals() {
  for (let i = 1; i <= 4; i++) {
      const dot = document.getElementById(`dot-${i}`);
      if (tempEnteredPin.length >= i) {
          dot.classList.add('filled');
      } else {
          dot.classList.remove('filled');
      }
  }
}

function verifyPinInput() {
  if (tempEnteredPin === appState.securityPin) {
      sessionStorage.setItem('sukpung_unlocked_session', 'true');
      const lockScreen = document.getElementById('pin-lock-screen');
      lockScreen.style.opacity = '0';
      setTimeout(() => {
          lockScreen.style.display = 'none';
      }, 400);
      showToast("ยินดีต้อนรับกลับเข้าระบบ");
  } else {
      showPinErrorMessage("รหัสผ่านไม่ถูกต้อง กรุณาระบุรหัส PIN 4 หลักใหม่อีกครั้ง");
      clearPin();
  }
}

function showPinErrorMessage(msg) {
  const el = document.getElementById('pin-error-msg');
  el.innerText = msg;
  el.style.opacity = '1';
}

function hidePinErrorMessage() {
  const el = document.getElementById('pin-error-msg');
  el.style.opacity = '0';
}

function changeAppPin() {
  const inputVal = document.getElementById('cfg-new-pin').value;
  if (inputVal.length !== 4 || isNaN(inputVal)) {
      showCustomAlert("เกิดข้อผิดพลาด", "กรุณาระบุรหัสผ่าน PIN เป็นตัวเลขจำนวน 4 หลัก");
      return;
  }
  appState.securityPin = inputVal;
  saveStateToLocalStorage();
  document.getElementById('cfg-new-pin').value = "";
  showToast("เปลี่ยนรหัสผ่านเข้าแอปพลิเคชันเสร็จสิ้น!");
}

function toggleTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(element => {
      element.classList.add('hidden');
  });
  document.getElementById(`tab-${tabId}`).classList.remove('hidden');
  
  document.querySelectorAll('.safe-bottom button').forEach(btn => {
      btn.className = "flex flex-col items-center gap-1 hover:text-white";
  });
  document.getElementById(`nav-${tabId}`).className = "flex flex-col items-center gap-1 text-gold-400";
  
  appState.activeTab = tabId;
  saveStateToLocalStorage();
  
  if (tabId === 'dashboard') {
      updateDashboardChartsAndStats();
  } else if (tabId === 'ledger') {
      populateLedgerChannelsDropdown();
      renderLedgerTableUI();
  } else if (tabId === 'channels') {
      renderChannelList();
  } else if (tabId === 'jars') {
      renderJarPresetButtons();
      recomputeJars();
  } else if (tabId === 'roadmap') {
      renderRoadmapYearsScroller();
  }
}

// ==================== DYNAMIC CALCULATOR LOGIC ====================
function recalculateRetirementEngine() {
  const currentAge = parseInt(document.getElementById('cfg-current-age').value) || 41;
  const targetAge = parseInt(document.getElementById('cfg-retirement-age').value) || 50;
  const targetCash = parseFloat(document.getElementById('cfg-target-cash').value) || 10000000;
  const targetPortfolio = parseFloat(document.getElementById('cfg-target-portfolio').value) || 5000000;
  
  appState.currentAge = currentAge;
  appState.retirementAge = targetAge;
  appState.targetCash = targetCash;
  appState.targetPortfolio = targetPortfolio;
  saveStateToLocalStorage();
  
  const yearsDuration = targetAge - currentAge;
  const adjustedDuration = yearsDuration > 0 ? yearsDuration : 1;
  
  document.getElementById('lbl-current-age').innerText = `${currentAge} ปี`;
  document.getElementById('lbl-retirement-age').innerText = targetAge;
  document.getElementById('lbl-years-duration').innerText = `${adjustedDuration} ปี`;
  document.getElementById('quick-years-left').innerText = `${adjustedDuration} ปีเตรียมตัว`;
  document.getElementById('cfg-lbl-years-left').innerText = `${adjustedDuration} ปี`;
  
  updateDashboardChartsAndStats();
  renderRoadmapYearsScroller();
}

function updateDashboardChartsAndStats() {
  let actualCashSum = 0;
  let actualInvestSum = 0;
  let latestIncome = 0;
  let latestExpense = 0;
  
  if (appState.ledgerEntries.length > 0) {
      appState.ledgerEntries.forEach(item => {
          actualCashSum += parseFloat(item.savings || 0);
          actualInvestSum += parseFloat(item.invest || 0);
      });
      const sorted = [...appState.ledgerEntries].sort((a,b) => new Date(b.date) - new Date(a.date));
      latestExpense = sorted[0].expense;
      latestIncome = sorted[0].income;
  }
  
  const pctSavings = Math.min((actualCashSum / appState.targetCash) * 100, 100).toFixed(1);
  const pctInvest = Math.min((actualInvestSum / appState.targetPortfolio) * 100, 100).toFixed(1);
  
  document.getElementById('txt-progress-savings').innerText = `${pctSavings}% (${actualCashSum.toLocaleString()} ฿ / ${appState.targetCash.toLocaleString()} ฿)`;
  document.getElementById('bar-progress-savings').style.width = `${pctSavings}%`;
  document.getElementById('txt-progress-invest').innerText = `${pctInvest}% (${actualInvestSum.toLocaleString()} ฿ / ${appState.targetPortfolio.toLocaleString()} ฿)`;
  document.getElementById('bar-progress-invest').style.width = `${pctInvest}%`;
  
  const chkEmergency = document.getElementById('chk-emergency-status');
  const chkRatio = document.getElementById('chk-income-ratio');
  const requiredEmergencyAmount = latestExpense * 12;
  
  if (actualCashSum >= requiredEmergencyAmount && actualCashSum > 0) {
      chkEmergency.innerText = "ผ่านแล้ว (ครอบคลุมชีวิต 12 เดือน)";
      chkEmergency.className = "text-[10px] font-bold text-emerald-400";
  } else {
      chkEmergency.innerText = `ต้องการ ${requiredEmergencyAmount.toLocaleString()} ฿ (ขาด ${(Math.max(0, requiredEmergencyAmount - actualCashSum)).toLocaleString()} ฿)`;
      chkEmergency.className = "text-[10px] font-bold text-amber-400";
  }
  
  if (latestExpense > 0) {
      const ratio = (latestIncome / latestExpense) * 100;
      if (ratio >= 150) {
          chkRatio.innerText = `ผ่านแล้ว (${ratio.toFixed(0)}% ของรายจ่าย)`;
          chkRatio.className = "text-[10px] font-bold text-emerald-400";
      } else {
          chkRatio.innerText = `ไม่ผ่าน (${ratio.toFixed(0)}% ของรายจ่าย - ต้องการอย่างน้อย 150%)`;
          chkRatio.className = "text-[10px] font-bold text-amber-400";
      }
  } else {
      chkRatio.innerText = "ไม่มีข้อมูลค่าใช้จ่ายล่าสุด";
      chkRatio.className = "text-[10px] font-bold text-gray-500";
  }
  
  renderDashboardCumulativeChart();
  renderLedgerTableUI();
}

function renderDashboardCumulativeChart() {
  const canvas = document.getElementById('dashboardChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  const yearsSpan = appState.retirementAge - appState.currentAge;
  const yearsCount = yearsSpan > 0 ? yearsSpan : 1;
  
  const labels = [];
  const targetLineDataset = [];
  const actualBarDataset = [];
  const yearlyActualSums = {};
  
  for (let y = 1; y <= 10; y++) {
      yearlyActualSums[y] = 0;
  }
  
  appState.ledgerEntries.forEach(item => {
      yearlyActualSums[item.yearNum] = (yearlyActualSums[item.yearNum] || 0) + (parseFloat(item.income) || 0);
  });
  
  let runningActualSum = 0;
  for (let i = 1; i <= Math.min(yearsCount, 10); i++) {
      labels.push(`ปีที่ ${i}`);
      
      // Pull targets dynamically from customized baselineData state
      const bData = appState.baselineData?.[i] || BASELINE_DATA[i] || { targetCum: 69660000 / 10 * i };
      targetLineDataset.push(bData.targetCum);
      
      runningActualSum += yearlyActualSums[i] || 0;
      if (yearlyActualSums[i] > 0 || i === 1) {
          actualBarDataset.push(runningActualSum);
      } else {
          actualBarDataset.push(null);
      }
  }
  
  if (globalChartInstance) {
      globalChartInstance.destroy();
  }
  
  globalChartInstance = new Chart(ctx, {
      type: 'line',
      data: {
          labels: labels,
          datasets: [
              {
                  label: 'เป้าหมายความมั่งคั่งสะสม (฿)',
                  data: targetLineDataset,
                  borderColor: '#d1a44f',
                  borderWidth: 2,
                  borderDash: [5, 5],
                  backgroundColor: 'transparent',
                  pointBackgroundColor: '#d1a44f',
                  tension: 0.1,
                  fill: false
              },
              {
                  label: 'ความมั่งคั่งสะสมจริง (฿)',
                  data: actualBarDataset,
                  type: 'bar',
                  backgroundColor: 'rgba(16, 185, 129, 0.45)',
                  borderColor: '#10b981',
                  borderWidth: 1,
                  borderRadius: 6
              }
          ]
      },
      options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
              legend: {
                  labels: {
                      color: '#e5e7eb',
                      font: { family: 'Prompt', size: 9 }
                  }
              }
          },
          scales: {
              y: {
                  grid: { color: 'rgba(16, 185, 129, 0.05)' },
                  ticks: {
                      color: '#9ca3af',
                      font: { family: 'Prompt', size: 9 },
                      callback: function(value) {
                          return (value / 1000000) + 'M';
                      }
                  }
              },
              x: {
                  grid: { display: false },
                  ticks: {
                      color: '#9ca3af',
                      font: { family: 'Prompt', size: 9 }
                  }
              }
          }
      }
  });
}

// ==================== 6 JARS ALLOCATION SYSTEM ====================
function setJarIncome(val) {
  document.getElementById('jar-simulate-input').value = val;
  recomputeJars();
}

// Dynamically render the preset buttons using the edited baselineData income
function renderJarPresetButtons() {
  const container = document.getElementById('jar-preset-buttons-container');
  if (!container) return;
  container.innerHTML = "";
  
  const yearsSpan = appState.retirementAge - appState.currentAge;
  const yearsMax = yearsSpan > 0 ? yearsSpan : 1;
  const limit = Math.min(yearsMax, 10);
  
  for (let i = 1; i <= limit; i++) {
      const yearData = appState.baselineData?.[i] || BASELINE_DATA[i];
      if (yearData) {
          const displayLabel = yearData.avgIncome >= 1000000 
              ? (yearData.avgIncome / 1000000).toFixed(1) + 'M'
              : (yearData.avgIncome / 1000).toFixed(0) + 'k';
              
          container.innerHTML += `
          <button onclick="setJarIncome(${yearData.avgIncome})" class="text-[10px] bg-emerald-900/50 hover:bg-emerald-800 text-gray-300 px-2 py-1 rounded transition-colors">
              ปีที่ ${i} (${displayLabel})
          </button>`;
      }
  }
}

function recomputeJars() {
  const inputIncome = parseFloat(document.getElementById('jar-simulate-input').value) || 0;
  const isEmergencyFilled = document.getElementById('jar-emergency-filled').checked;
  
  const jarConfigs = [
      { name: 'ค่าใช้จ่ายครองชีพ (30%)', pct: 30, key: 'expense', color: '#6b7280', icon: 'fa-house-user' },
      { name: 'สำรองเตรียมภาษี (10%)', pct: 10, key: 'tax', color: '#ef4444', icon: 'fa-receipt' },
      { name: 'เงินสำรองฉุกเฉิน (10%)', pct: isEmergencyFilled ? 0 : 10, key: 'emergency', color: '#3b82f6', icon: 'fa-shield-heart' },
      { name: 'พอร์ตลงทุนหลัก (20% +)', pct: isEmergencyFilled ? 30 : 20, key: 'invest', color: '#10b981', icon: 'fa-chart-line' },
      { name: 'ซื้อสะสมสินทรัพย์ (20%)', pct: 20, key: 'asset', color: '#8b5cf6', icon: 'fa-tree' },
      { name: 'พัฒนาสเกลธุรกิจ (10%)', pct: 10, key: 'business', color: '#f59e0b', icon: 'fa-briefcase' }
  ];
  
  const listContainer = document.getElementById('jars-rendered-list');
  listContainer.innerHTML = "";
  
  jarConfigs.forEach(jar => {
      const amount = (inputIncome * jar.pct) / 100;
      let activeNote = "";
      if (jar.key === 'emergency' && isEmergencyFilled) {
          activeNote = '<span class="text-[9px] bg-red-950 text-red-400 border border-red-900 px-1.5 py-0.5 rounded ml-2 font-bold">โอนสะสมลงทุนแล้ว</span>';
      } else if (jar.key === 'invest' && isEmergencyFilled) {
          activeNote = '<span class="text-[9px] bg-emerald-950 text-emerald-400 border border-emerald-900 px-1.5 py-0.5 rounded ml-2 font-bold">+10% โอนเข้า</span>';
      }
      
      listContainer.innerHTML += `
      <div class="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-900/60 flex justify-between items-center ${jar.pct > 0 ? "" : 'opacity-40'}">
          <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${jar.pct > 0 ? jar.color : '#4b5563'}"></span>
              <div>
                  <div class="flex items-center">
                      <span class="text-xs font-bold text-white">${jar.name}</span>
                      ${activeNote}
                  </div>
                  <span class="text-[10px] text-gray-400 block">สัดส่วนเงินออม/ใช้จ่าย</span>
              </div>
          </div>
          <span class="text-xs font-bold text-gold-400">${amount.toLocaleString()} ฿</span>
      </div>`;
  });
}

// ==================== INCOME CHANNELS TAB LOGIC ====================
function handleChannelSubmit(event) {
  event.preventDefault();
  const channelId = document.getElementById('form-channel-id').value;
  const platform = document.getElementById('form-channel-platform').value;
  const name = document.getElementById('form-channel-name').value;
  const details = document.getElementById('form-channel-details').value;
  
  const record = {
      id: channelId || 'ch-' + Date.now().toString(),
      platform: platform,
      name: name,
      details: details
  };
  
  if (channelId) {
      const idx = appState.incomeChannels.findIndex(ch => ch.id === channelId);
      if (idx !== -1) {
          appState.incomeChannels[idx] = record;
          showToast("แก้ไขข้อมูลช่องทางเรียบร้อยแล้ว!");
      }
  } else {
      appState.incomeChannels.push(record);
      showToast("บันทึกช่องทางใหม่เรียบร้อยแล้ว!");
  }
  
  saveStateToLocalStorage();
  resetChannelForm();
  renderChannelList();
  populateLedgerChannelsDropdown();
}

function resetChannelForm() {
  document.getElementById('form-channel-id').value = "";
  document.getElementById('form-channel-platform').value = 'TikTok';
  document.getElementById('form-channel-name').value = "";
  document.getElementById('form-channel-details').value = "";
  document.getElementById('lbl-channel-form-title').innerHTML = `
      <i class="fa-solid fa-circle-plus text-gold-500"></i> บันทึกการสร้างช่องทางหารายได้`;
}

function renderChannelList() {
  const container = document.getElementById('channel-list-container');
  if (!container) return;
  container.innerHTML = "";
  
  if (!appState.incomeChannels || appState.incomeChannels.length === 0) {
      container.innerHTML = '<p class="text-xs text-gray-500 italic text-center py-4">ไม่มีข้อมูลช่องทางหารายได้ถูกบันทึก</p>';
      return;
  }
  
  appState.incomeChannels.forEach(ch => {
      let iconClass = 'fa-brands fa-tiktok';
      if (ch.platform.includes('Facebook')) iconClass = 'fa-brands fa-facebook';
      else if (ch.platform.includes('Shopee')) iconClass = 'fa-solid fa-cart-shopping';
      else if (ch.platform.includes('YouTube')) iconClass = 'fa-brands fa-youtube';
      else if (ch.platform.includes('Lazada')) iconClass = 'fa-solid fa-basket-shopping';
      else if (ch.platform.includes('Line')) iconClass = 'fa-brands fa-line';
      else iconClass = 'fa-solid fa-circle-nodes';
      
      container.innerHTML += `
      <div class="p-3 bg-emerald-950/40 rounded-xl border border-emerald-900/60 flex justify-between items-center">
          <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg bg-emerald-900/60 flex items-center justify-center text-gold-400">
                  <i class="${iconClass}"></i>
              </div>
              <div>
                  <span class="font-bold text-xs text-white block">${ch.name}</span>
                  <span class="text-[10px] text-emerald-400 block">${ch.platform} ${ch.details ? ' - ' + ch.details : ""}</span>
              </div>
          </div>
          <div class="flex gap-2">
              <button type="button" onclick="editChannel('${ch.id}')" class="text-blue-400 hover:text-blue-300 px-2 text-xs">
                  <i class="fa-solid fa-edit"></i>
              </button>
              <button type="button" onclick="confirmDeleteChannel('${ch.id}')" class="text-red-400 hover:text-red-300 px-2 text-xs">
                  <i class="fa-solid fa-trash-can"></i>
              </button>
          </div>
      </div>`;
  });
}

function editChannel(id) {
  const ch = appState.incomeChannels.find(c => c.id === id);
  if (!ch) return;
  document.getElementById('form-channel-id').value = ch.id;
  document.getElementById('form-channel-platform').value = ch.platform;
  document.getElementById('form-channel-name').value = ch.name;
  document.getElementById('form-channel-details').value = ch.details || "";
  document.getElementById('lbl-channel-form-title').innerHTML = `
      <i class="fa-solid fa-edit text-gold-500"></i> กำลังแก้ไขช่องทางหารายได้`;
  document.getElementById('channel-form').scrollIntoView({ behavior: 'smooth' });
}

function confirmDeleteChannel(id) {
  const ch = appState.incomeChannels.find(c => c.id === id);
  const channelName = ch ? ch.name : "ช่องทางนี้";
  
  showCustomConfirm(
      "ลบช่องทางหารายได้",
      `ต้องการลบ "${channelName}" หรือไม่? (ข้อมูลประวัติเดิมที่มีชื่อช่องทางนี้จะยังคงอยู่ไม่สูญหาย)`,
      () => {
          appState.incomeChannels = appState.incomeChannels.filter(c => c.id !== id);
          saveStateToLocalStorage();
          renderChannelList();
          populateLedgerChannelsDropdown();
          showToast("ลบข้อมูลช่องทางสำเร็จ");
      }
  );
}

function populateLedgerChannelsDropdown() {
  const dropdown = document.getElementById('form-income-channel');
  if (!dropdown) return;
  dropdown.innerHTML = "";
  
  if (!appState.incomeChannels || appState.incomeChannels.length === 0) {
      dropdown.innerHTML = '<option value="">- ยังไม่มีการบันทึกช่องทาง -</option>';
      return;
  }
  
  appState.incomeChannels.forEach(ch => {
      dropdown.innerHTML += `<option value="${ch.id}">${ch.platform} - ${ch.name}</option>`;
  });
}

// ==================== LEDGER DATABASES CRUD OPERATIONS ====================
function handleLedgerSubmit(event) {
  event.preventDefault();
  const entryId = document.getElementById('form-entry-id').value;
  const yearNumVal = parseInt(document.getElementById('form-year-num').value);
  const channelId = document.getElementById('form-income-channel').value;
  const monthName = document.getElementById('form-month-name').value;
  const dateVal = document.getElementById('form-date').value;
  const incomeVal = parseFloat(document.getElementById('form-income').value) || 0;
  const expenseVal = parseFloat(document.getElementById('form-expense').value) || 0;
  const savingsVal = parseFloat(document.getElementById('form-savings').value) || 0;
  const investVal = parseFloat(document.getElementById('form-invest').value) || 0;
  const noteVal = document.getElementById('form-note').value;
  
  const matchingChannel = appState.incomeChannels.find(c => c.id === channelId);
  const resolvedChannelName = matchingChannel ? `${matchingChannel.platform} - ${matchingChannel.name}` : "ช่องทางหารายได้";
  
  const record = {
      id: entryId || Date.now().toString(),
      yearNum: yearNumVal,
      channelId: channelId,
      channelName: resolvedChannelName,
      monthName: monthName,
      date: dateVal,
      income: incomeVal,
      expense: expenseVal,
      savings: savingsVal,
      invest: investVal,
      note: noteVal
  };
  
  if (entryId) {
      const index = appState.ledgerEntries.findIndex(item => item.id === entryId);
      if (index !== -1) {
          appState.ledgerEntries[index] = record;
          showToast("แก้ไขบันทึกประวัติสำเร็จ!");
      }
  } else {
      appState.ledgerEntries.push(record);
      showToast("บันทึกประวัติการเงินเรียบร้อย!");
  }
  
  appState.ledgerEntries.sort((a,b) => new Date(b.date) - new Date(a.date));
  saveStateToLocalStorage();
  resetLedgerForm();
  updateDashboardChartsAndStats();
}

function resetLedgerForm() {
  document.getElementById('form-entry-id').value = "";
  document.getElementById('form-year-num').value = '1';
  document.getElementById('form-month-name').value = 'มกราคม';
  document.getElementById('form-date').value = new Date().toISOString().split('T')[0];
  document.getElementById('form-income').value = "";
  document.getElementById('form-expense').value = "";
  document.getElementById('form-savings').value = "";
  document.getElementById('form-invest').value = "";
  document.getElementById('form-note').value = "";
  document.getElementById('lbl-ledger-title').innerHTML = `
      <i class="fa-solid fa-pen-to-square text-gold-500"></i> บันทึกสถิติการเงินจริงประจำเดือน`;
  populateLedgerChannelsDropdown();
}

function renderLedgerTableUI() {
  const listContainer = document.getElementById('ledger-history-list');
  if (!listContainer) return;
  listContainer.innerHTML = "";
  
  document.getElementById('lbl-total-recorded-months').innerText = `${appState.ledgerEntries.length} รายการ`;
  
  if (appState.ledgerEntries.length === 0) {
      listContainer.innerHTML = `
      <div class="text-center py-8 text-gray-500 italic text-xs">
          ไม่มีประวัติการเงินถูกบันทึก โปรดเพิ่มข้อมูลใหม่ หรือกดสร้างจำลอง
      </div>`;
      return;
  }
  
  appState.ledgerEntries.forEach(item => {
      const formattedDate = new Date(item.date).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' });
      listContainer.innerHTML += `
      <div class="bg-emerald-950/40 p-3 rounded-2xl border border-emerald-900/60 flex flex-col justify-between gap-2 text-xs">
          <div class="flex justify-between items-start border-b border-emerald-900/40 pb-1.5">
              <div>
                  <span class="font-bold text-white">${item.monthName}</span>
                  <span class="text-[10px] text-gray-400 ml-1">(${formattedDate})</span>
                  <span class="text-[9px] bg-gold-600/15 text-gold-400 border border-gold-600/30 px-1.5 py-0.5 rounded ml-1.5">แผนปีที่ ${item.yearNum}</span>
              </div>
              <div class="flex gap-1">
                  <button type="button" onclick="editLedgerEntry('${item.id}')" class="text-blue-400 hover:text-blue-300 px-1 text-xs"><i class="fa-solid fa-edit"></i></button>
                  <button type="button" onclick="confirmDeleteLedgerEntry('${item.id}')" class="text-red-400 hover:text-red-300 px-1 text-xs"><i class="fa-solid fa-trash-can"></i></button>
              </div>
          </div>
          <div class="p-2 bg-emerald-950/60 rounded-lg text-[10px] border border-emerald-900/40">
              <span class="text-gray-400">ช่องทางสร้างรายได้:</span>
              <span class="font-semibold text-gold-400 ml-1">${item.channelName}</span>
          </div>
          <div class="grid grid-cols-2 gap-2 text-[10px] text-gray-300 pt-1">
              <div>
                  <span class="text-gray-400 block">รายได้รวม:</span>
                  <span class="font-extrabold text-white text-xs">${item.income.toLocaleString()} ฿</span>
              </div>
              <div>
                  <span class="text-gray-400 block">รายจ่ายครองชีพ:</span>
                  <span class="font-bold text-red-400 text-xs">${item.expense.toLocaleString()} ฿</span>
              </div>
              <div>
                  <span class="text-gray-400 block">เงินสดสะสม:</span>
                  <span class="font-bold text-gold-400 text-xs">${item.savings.toLocaleString()} ฿</span>
              </div>
              <div>
                  <span class="text-gray-400 block">พอร์ตลงทุนสะสม:</span>
                  <span class="font-bold text-teal-400 text-xs">${item.invest.toLocaleString()} ฿</span>
              </div>
          </div>
          ${item.note ? `<p class="text-[10px] text-gray-400 bg-emerald-950/90 p-1.5 rounded italic">หมายเหตุ: ${item.note}</p>` : ""}
      </div>`;
  });
}

function editLedgerEntry(id) {
  const entry = appState.ledgerEntries.find(item => item.id === id);
  if (!entry) return;
  
  document.getElementById('form-entry-id').value = entry.id;
  document.getElementById('form-year-num').value = entry.yearNum;
  document.getElementById('form-month-name').value = entry.monthName || 'มกราคม';
  document.getElementById('form-date').value = entry.date;
  document.getElementById('form-income').value = entry.income;
  document.getElementById('form-expense').value = entry.expense;
  document.getElementById('form-savings').value = entry.savings;
  document.getElementById('form-invest').value = entry.invest;
  document.getElementById('form-note').value = entry.note || "";
  
  populateLedgerChannelsDropdown();
  document.getElementById('form-income-channel').value = entry.channelId;
  
  document.getElementById('lbl-ledger-title').innerHTML = `
      <i class="fa-solid fa-pen-to-square text-gold-500"></i> กำลังแก้ไขรายการบันทึก`;
  document.getElementById('ledger-form').scrollIntoView({ behavior: 'smooth' });
}

function confirmDeleteLedgerEntry(id) {
  showCustomConfirm(
      "ลบรายการบันทึกรายเดือน",
      "ต้องการลบประวัติทางการเงินรายการนี้ใช่หรือไม่?",
      () => {
          appState.ledgerEntries = appState.ledgerEntries.filter(item => item.id !== id);
          saveStateToLocalStorage();
          updateDashboardChartsAndStats();
          showToast("ลบรายการประวัติการเงินสำเร็จ");
      }
  );
}

// ==================== SIMULATION GENERATOR ENGINE ====================
function confirmSimulateLogs() {
  showCustomConfirm(
      "สร้างข้อมูลจำลองแผน 10 ปี",
      "ยืนยันที่จะสร้างชุดสถิติจำลองการเงินสะสมและช่องทางรายได้ตามสัดส่วนแผนภาพต้นฉบับหรือไม่? (ข้อมูลสถิติปัจจุบันจะถูกทับใหม่)",
      () => {
          simulateRetirementLogs();
      }
  );
}

function simulateRetirementLogs() {
  if (!appState.incomeChannels || appState.incomeChannels.length === 0) {
      appState.incomeChannels = [...PRESET_CHANNELS];
  }
  
  const mockData = [];
  const today = new Date();
  const monthsList = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];
  
  for (let y = 1; y <= 5; y++) {
      // Pull income metrics from state's custom baseline plans
      const bPlan = appState.baselineData?.[y] || BASELINE_DATA[y];
      for (let m = 0; m < 4; m++) {
          const offsetDate = new Date(today.getFullYear() - (5 - y), today.getMonth() - (12 - m), 1);
          const channelIdx = m % Math.min(appState.incomeChannels.length, 3);
          const chosenCh = appState.incomeChannels[channelIdx];
          
          const calculatedIncome = bPlan.avgIncome / 3;
          const calculatedExpense = calculatedIncome * 0.3;
          const calculatedSavings = calculatedIncome * 0.2;
          const calculatedInvest = calculatedIncome * 0.2;
          
          mockData.push({
              id: `sim-${y}-${m}`,
              yearNum: y,
              channelId: chosenCh.id,
              channelName: `${chosenCh.platform} - ${chosenCh.name}`,
              monthName: monthsList[m % 12],
              date: offsetDate.toISOString().split('T')[0],
              income: parseFloat(calculatedIncome.toFixed(0)),
              expense: parseFloat(calculatedExpense.toFixed(0)),
              savings: parseFloat(calculatedSavings.toFixed(0)),
              invest: parseFloat(calculatedInvest.toFixed(0)),
              note: `จำลองประวัติทางการเงิน ปีที่ ${y} ประจำช่องทาง ${chosenCh.name}`
          });
      }
  }
  
  appState.ledgerEntries = mockData;
  saveStateToLocalStorage();
  updateDashboardChartsAndStats();
  showCustomAlert("จำลองแผนภาพเสร็จสิ้น", "สร้างประวัติการเงินจำลองเชื่อมโยงช่องทางรายได้และปีที่ดำเนินงานสำเร็จแล้ว คุณสามารถตรวจสอบที่แดชบอร์ดได้ทันที!");
}

function confirmClearAllData() {
  showCustomConfirm(
      "ลบข้อมูลระบบทั้งหมด",
      "ต้องการรีเซ็ตแอปและล้างข้อมูลทั้งหมด (ช่องทางประวัติการเงิน รายได้ และการออม) หรือไม่?",
      () => {
          clearAllData();
      }
  );
}

function clearAllData() {
  appState.ledgerEntries = [];
  appState.currentAge = 41;
  appState.retirementAge = 50;
  appState.targetCash = 10000000;
  appState.targetPortfolio = 5000000;
  appState.incomeChannels = [...PRESET_CHANNELS];
  appState.baselineData = JSON.parse(JSON.stringify(BASELINE_DATA));
  
  saveStateToLocalStorage();
  
  document.getElementById('cfg-current-age').value = 41;
  document.getElementById('cfg-retirement-age').value = 50;
  document.getElementById('cfg-target-cash').value = 10000000;
  document.getElementById('cfg-target-portfolio').value = 5000000;
  
  recalculateRetirementEngine();
  renderChannelList();
  populateLedgerChannelsDropdown();
  
  showToast("ล้างประวัติเรียบร้อย คืนค่าเริ่มต้น");
}

function exportJsonBackup() {
  const dataStr = JSON.stringify(appState, null, 4);
  const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
  const filename = `sukpung_retirement_plan_backup_${new Date().toISOString().split('T')[0]}.json`;
  
  const link = document.createElement('a');
  link.setAttribute('href', dataUri);
  link.setAttribute('download', filename);
  link.click();
  showToast("ส่งออกข้อมูลสำรองเสร็จสิ้น!");
}

function importJsonBackup(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
      try {
          const parsed = JSON.parse(e.target.result);
          if (parsed.securityPin) {
              appState = parsed;
              if(!appState.baselineData) {
                  appState.baselineData = JSON.parse(JSON.stringify(BASELINE_DATA));
              }
              saveStateToLocalStorage();
              
              document.getElementById('cfg-current-age').value = appState.currentAge;
              document.getElementById('cfg-retirement-age').value = appState.retirementAge;
              document.getElementById('cfg-target-cash').value = appState.targetCash;
              document.getElementById('cfg-target-portfolio').value = appState.targetPortfolio;
              
              recalculateRetirementEngine();
              renderChannelList();
              populateLedgerChannelsDropdown();
              showToast("กู้คืนข้อมูลสำรองเรียบร้อยแล้ว!");
          } else {
              showCustomAlert("ล้มเหลว", "โครงสร้างไฟล์ข้อมูลสำรองไม่ถูกต้อง");
          }
      } catch(err) {
          showCustomAlert("ล้มเหลว", "ไม่สามารถอ่านไฟล์ JSON ได้");
      }
  };
  reader.readAsText(file);
}

// ==================== ROADMAP & ACTION ITEMS ====================
function renderRoadmapYearsScroller() {
  const container = document.getElementById('scroller-year-btns');
  if (!container) return;
  container.innerHTML = "";
  
  const yearsDuration = appState.retirementAge - appState.currentAge;
  const yearsMax = yearsDuration > 0 ? yearsDuration : 1;
  
  for (let i = 1; i <= Math.min(yearsMax, 10); i++) {
      const isActive = appState.selectedRoadmapYear === i;
      const activeStyle = isActive 
          ? 'bg-gradient-to-tr from-gold-600 to-amber-500 text-emerald-950 font-bold border-gold-500 gold-glow' 
          : 'bg-emerald-950/40 text-gray-400 hover:text-white border-emerald-900';
          
      container.innerHTML += `
      <button onclick="selectRoadmapYear(${i})" class="px-4 py-1.5 text-xs border rounded-xl whitespace-nowrap transition-all ${activeStyle}">
          ปีที่ ${i} (อายุ ${appState.currentAge + i})
      </button>`;
  }
  
  renderYearRoadmapDetails(appState.selectedRoadmapYear);
}

function selectRoadmapYear(year) {
  appState.selectedRoadmapYear = year;
  saveStateToLocalStorage();
  renderRoadmapYearsScroller();
}

// Calculates dynamic totals when editing inputs in the roadmap tab
function calcRoadmapEditSum(year) {
  const tk1 = parseFloat(document.getElementById('roadmap-edit-tk1').value) || 0;
  const tk2 = parseFloat(document.getElementById('roadmap-edit-tk2').value) || 0;
  const tk3 = parseFloat(document.getElementById('roadmap-edit-tk3').value) || 0;
  const tk4 = parseFloat(document.getElementById('roadmap-edit-tk4').value) || 0;
  const shopee = parseFloat(document.getElementById('roadmap-edit-shopee').value) || 0;
  const other = parseFloat(document.getElementById('roadmap-edit-other').value) || 0;
  
  const total = tk1 + tk2 + tk3 + tk4 + shopee + other;
  document.getElementById('roadmap-edit-live-sum').innerText = total.toLocaleString() + ' ฿/เดือน';
}

// Saves customized income targets to localStorage state and updates target projections
function saveRoadmapIncomeTargets(year) {
  const tk1 = parseFloat(document.getElementById('roadmap-edit-tk1').value) || 0;
  const tk2 = parseFloat(document.getElementById('roadmap-edit-tk2').value) || 0;
  const tk3 = parseFloat(document.getElementById('roadmap-edit-tk3').value) || 0;
  const tk4 = parseFloat(document.getElementById('roadmap-edit-tk4').value) || 0;
  const shopee = parseFloat(document.getElementById('roadmap-edit-shopee').value) || 0;
  const other = parseFloat(document.getElementById('roadmap-edit-other').value) || 0;
  
  const total = tk1 + tk2 + tk3 + tk4 + shopee + other;
  
  if(!appState.baselineData) {
      appState.baselineData = JSON.parse(JSON.stringify(BASELINE_DATA));
  }
  
  // Update year's details
  appState.baselineData[year].breakdown = { tk1, tk2, tk3, tk4, shopee, other };
  appState.baselineData[year].avgIncome = total;
  
  // Automatically recalculate target Cumulative target curves progressively
  recalculateBaselineCumulativeTargets();
  
  saveStateToLocalStorage();
  updateDashboardChartsAndStats(); // Redraw chart
  renderJarPresetButtons(); // Update Jars presets
  renderYearRoadmapDetails(year); // Refresh view
  
  showToast(`ปรับปรุงยอดเป้าหมายรายปีที่ ${year} เป็น ${total.toLocaleString()} ฿/เดือน และอัปเดตระบบเรียบร้อย!`);
}

// Progessively recalculates the cumulative targets (Sum of Year's Income * 12)
function recalculateBaselineCumulativeTargets() {
  if(!appState.baselineData) return;
  let runningSum = 0;
  for (let y = 1; y <= 10; y++) {
      if(appState.baselineData[y]) {
          const annualContribution = appState.baselineData[y].avgIncome * 12;
          runningSum += annualContribution;
          appState.baselineData[y].targetCum = runningSum;
      }
  }
}

// Directly links Roadmap Income directly into the 6 Jars Allocation Tab
function sendRoadmapIncomeTo6Jars(year) {
  const yearData = appState.baselineData?.[year] || BASELINE_DATA[year];
  if(!yearData) return;
  
  // Set simulated input in Jars
  document.getElementById('jar-simulate-input').value = yearData.avgIncome;
  recomputeJars();
  
  // Switch View Tab
  toggleTab('jars');
  
  showToast(`โอนย้ายยอดรายได้ปีที่ ${year} (${yearData.avgIncome.toLocaleString()} ฿) สู่โมเดลจัดสรร 6 กระเป๋าแล้ว!`);
}

function renderYearRoadmapDetails(year) {
  const detailsDiv = document.getElementById('detailed-roadmap-plan');
  if (!detailsDiv) return;
  
  // Use customized state copy if present
  const data = appState.baselineData?.[year] || BASELINE_DATA[year];
  
  const checkKey = `sukpung_checked_task_y${year}`;
  const isTaskDone = localStorage.getItem(checkKey) === 'true';
  
  let breakdownHtml = "";
  if (data.breakdown) {
      breakdownHtml = `
      <div class="mt-4 pt-3 border-t border-emerald-900/40">
          <span class="text-[11px] text-gold-400 font-bold block mb-2"><i class="fa-solid fa-edit"></i> ปรับปรุงเป้าหมายรายได้เฉลี่ยรายเดือนของปีที่ ${year}:</span>
          <div class="grid grid-cols-2 gap-2 text-[10px]">
              <div class="bg-emerald-950/50 p-2 rounded-lg border border-emerald-900/50">
                  <label class="text-gray-400 block mb-0.5">TikTok ช่อง 1 (Affiliate)</label>
                  <input type="number" id="roadmap-edit-tk1" value="${data.breakdown.tk1}" oninput="calcRoadmapEditSum(${year})" class="w-full bg-emerald-900/50 border border-emerald-800 rounded px-1.5 py-1 text-white text-xs focus:outline-none focus:border-gold-500 font-bold">
              </div>
              <div class="bg-emerald-950/50 p-2 rounded-lg border border-emerald-900/50">
                  <label class="text-gray-400 block mb-0.5">TikTok ช่อง 2 (Lifestyle)</label>
                  <input type="number" id="roadmap-edit-tk2" value="${data.breakdown.tk2}" oninput="calcRoadmapEditSum(${year})" class="w-full bg-emerald-900/50 border border-emerald-800 rounded px-1.5 py-1 text-white text-xs focus:outline-none focus:border-gold-500 font-bold">
              </div>
              <div class="bg-emerald-950/50 p-2 rounded-lg border border-emerald-900/50">
                  <label class="text-gray-400 block mb-0.5">TikTok ช่อง 3 (Beauty)</label>
                  <input type="number" id="roadmap-edit-tk3" value="${data.breakdown.tk3}" oninput="calcRoadmapEditSum(${year})" class="w-full bg-emerald-900/50 border border-emerald-800 rounded px-1.5 py-1 text-white text-xs focus:outline-none focus:border-gold-500 font-bold">
              </div>
              <div class="bg-emerald-950/50 p-2 rounded-lg border border-gold-500/20">
                  <label class="text-gold-400 block mb-0.5 font-bold">TikTok ช่อง 4 (Brand)</label>
                  <input type="number" id="roadmap-edit-tk4" value="${data.breakdown.tk4}" oninput="calcRoadmapEditSum(${year})" class="w-full bg-gold-500/10 border border-gold-500/30 rounded px-1.5 py-1 text-gold-400 text-xs focus:outline-none focus:border-gold-500 font-bold">
              </div>
              <div class="bg-emerald-950/50 p-2 rounded-lg border border-emerald-900/50">
                  <label class="text-gray-400 block mb-0.5">Shopee Affiliate</label>
                  <input type="number" id="roadmap-edit-shopee" value="${data.breakdown.shopee}" oninput="calcRoadmapEditSum(${year})" class="w-full bg-emerald-900/50 border border-emerald-800 rounded px-1.5 py-1 text-white text-xs focus:outline-none focus:border-gold-500 font-bold">
              </div>
              <div class="bg-emerald-950/50 p-2 rounded-lg border border-emerald-900/50">
                  <label class="text-gray-400 block mb-0.5">ช่องทางอื่นๆ</label>
                  <input type="number" id="roadmap-edit-other" value="${data.breakdown.other}" oninput="calcRoadmapEditSum(${year})" class="w-full bg-emerald-900/50 border border-emerald-800 rounded px-1.5 py-1 text-white text-xs focus:outline-none focus:border-gold-500 font-bold">
              </div>
          </div>
          
          <div class="mt-3 flex flex-col gap-2">
              <div class="flex justify-between items-center bg-emerald-950/80 p-2 rounded-xl border border-emerald-900/50">
                  <span class="text-gray-300">รายได้รวมของช่องทาง:</span>
                  <span id="roadmap-edit-live-sum" class="text-gold-400 font-bold text-xs">${data.avgIncome.toLocaleString()} ฿/เดือน</span>
              </div>
              
              <div class="grid grid-cols-2 gap-2">
                  <button onclick="saveRoadmapIncomeTargets(${year})" class="bg-gradient-to-r from-gold-600 to-amber-500 hover:from-gold-500 text-emerald-950 font-extrabold py-2 px-3 rounded-xl text-[11px] transition-all flex items-center justify-center gap-1 shadow-md">
                      <i class="fa-solid fa-floppy-disk"></i> บันทึกแผนรายได้
                  </button>
                  <button onclick="sendRoadmapIncomeTo6Jars(${year})" class="bg-emerald-900/60 hover:bg-emerald-800 text-emerald-300 font-bold py-2 px-3 rounded-xl text-[11px] transition-all border border-emerald-800 flex items-center justify-center gap-1">
                      <i class="fa-solid fa-piggy-bank"></i> ส่งไปปันส่วน 6 กระเป๋า
                  </button>
              </div>
          </div>
      </div>`;
  }

  detailsDiv.innerHTML = `
  <div class="space-y-3 text-xs">
      <div class="flex items-start justify-between border-b border-emerald-900/40 pb-2">
          <div>
              <span class="text-[10px] text-gold-400 font-bold uppercase tracking-widest block">เป้าหมายประจำปีดำเนินงาน</span>
              <h4 class="text-sm font-bold text-white mt-0.5">ปีการเตรียมตัวที่ ${year}</h4>
          </div>
          <div class="text-right">
              <span class="text-[10px] text-gray-400 block">รายได้เป้าหมายเฉลี่ย</span>
              <span class="text-sm font-bold text-emerald-400">${data.avgIncome.toLocaleString()} ฿/ด.</span>
          </div>
      </div>
      
      <div class="p-3 bg-emerald-950/40 rounded-xl border border-emerald-900/50">
          <p class="text-emerald-400 font-bold mb-1">KPI หลักของปีนี้:</p>
          <p class="text-gray-300 leading-relaxed">${data.kpi}</p>
      </div>
      
      ${breakdownHtml}
      
      <div class="mt-4 pt-3 border-t border-emerald-900/40 text-center flex justify-between items-center bg-emerald-950/20 p-2.5 rounded-xl border border-emerald-900/40">
           <span class="text-[10px] text-gray-400">เป้าหมายความมั่งคั่งสะสม (Target Cumulative):</span>
           <span class="text-gold-400 font-extrabold text-xs">${data.targetCum.toLocaleString()} ฿</span>
      </div>
  </div>`;
}