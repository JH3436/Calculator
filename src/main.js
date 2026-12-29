import './style.css'

// ==========================================
// ChemDose Pro Application Logic (Updated V9 - i18n)
// ==========================================

// --- Translations Dictionary ---
const TRANSLATIONS = {
  zh: {
    logo_sub: "實驗劑量計算與分裝管理系統",
    config_title: "實驗配置參數設定",
    seed_title: "種子溶液參數",
    label_seed_dose: "種子劑量 (g/kg)",
    label_seed_volume_actual: "種子實際調製總體積 (mL)",
    acb_title: "ACB 溶液參數",
    label_acb_default_dose: "ACB 預設劑量 (g/kg)",
    label_acb_volume_actual: "ACB 實際調製總體積 (mL)",
    label_acb_pool_supp: "預配補充 ACB 重量 (g)",
    summary_title: "理論需求總量摘要",
    summary_count: "受試者總數",
    summary_weight: "總體重",
    summary_seed_weight: "理論總種子重",
    summary_acb_weight: "理論總基礎 ACB 重",
    summary_acb_supp_weight: "受試者補充總 ACB 重",
    summary_acb_total_subject: "受試者 ACB 總需求重",
    summary_acb_total_prepared: "實際配置 ACB 總重",
    table_title: "受試者體重與分裝劑量清單",
    btn_add_subject: "新增一列 (Tab)",
    btn_clear_all: "清空資料",
    btn_save_config: "儲存設定檔",
    btn_save_config_title: "儲存配置設定為 JSON 檔案",
    btn_load_config: "載入設定檔",
    btn_load_config_title: "讀取先前下載的 JSON 設定檔",
    btn_export_csv: "匯出 CSV",
    th_id: "編號",
    th_name: "受試者名稱",
    th_weight: "體重 (kg)",
    th_acb_dose: "ACB 基礎劑量 (g/kg)",
    th_acb_supp_dose: "ACB 補充劑量 (g/kg)",
    th_seed_weight: "計算種子重 (g)",
    th_acb_calc: "計算基礎 ACB 重 (g)",
    th_acb_supp_calc: "計算補充 ACB 重 (g)",
    th_acb_total_calc: "計算 ACB 總重 (g)",
    th_seed_ratio: "種子比例 (%)",
    th_acb_ratio: "ACB 比例 (%)",
    th_seed_volume: "需使用種子體積 (mL)",
    th_acb_volume: "需使用基礎 ACB 體積 (mL)",
    th_acb_supp_volume: "需使用補充 ACB 體積 (mL)",
    th_action: "操作",
    table_footer_tip: "💡 提示：在表格中可以直接點擊並修改「受試者名稱」、「體重」與「ACB 基礎劑量」及「ACB 補充劑量」，所有計算欄位將立即自動更新！資料會自動存在瀏覽器中（重新整理也不會不見）。您也可以點擊「儲存設定檔」備份資料到電腦中。",
    
    // status & prompt
    status_synced: "資料已同步至本地快取",
    status_cache_error: "⚠️ 無法寫入本地快取（請確認未開啟無痕模式）",
    toast_cache_updated: "快取已更新",
    toast_csv_ok: "CSV 匯出成功",
    toast_config_saved: "設定檔 config.json 下載成功",
    toast_config_loaded: "設定檔匯入成功！",
    alert_clear_confirm: "確定要清空所有受試者數據嗎？此操作無法還原。",
    alert_load_fail: "載入失敗，檔案格式不正確！\n",
    warning_exceed: "⚠️ 警示：補充總重 ({0}g) 已超出預配補充池 ({1}g)！",
    
    // csv text
    csv_total_weight: "體重加總 (kg)",
    csv_total_seed_weight: "理論總種子重 (g)",
    csv_seed_volume_actual: "種子實際總體積 (mL)",
    csv_total_base_acb_weight: "理論總基礎 ACB 重 (g)",
    csv_pool_supp_acb_weight: "預配補充 ACB 重 (g)",
    csv_acb_volume_actual: "ACB 實際總體積 (mL)",
    csv_total_subject_acb_weight: "受試者 ACB 總需求重 (g)",
    csv_total_prepared_acb_weight: "實際配置 ACB 總重 (g)",
    csv_global_params: "全域參數",
    csv_summary: "實驗配置總摘要"
  },
  en: {
    logo_sub: "Experimental Dosage Calculation & Distribution System",
    config_title: "Experimental Config Parameters",
    seed_title: "Seed Solution Parameters",
    label_seed_dose: "Seed Dose (g/kg)",
    label_seed_volume_actual: "Seed Prep Vol (mL)",
    acb_title: "ACB Solution Parameters",
    label_acb_default_dose: "ACB Default Dose (g/kg)",
    label_acb_volume_actual: "ACB Prep Vol (mL)",
    label_acb_pool_supp: "Pool Supp ACB Wt (g)",
    summary_title: "Theoretical Summary",
    summary_count: "Total Subjects",
    summary_weight: "Total Weight",
    summary_seed_weight: "Theoretical Total Seed Wt",
    summary_acb_weight: "Theoretical Total Base ACB Wt",
    summary_acb_supp_weight: "Total Supplementary ACB Wt",
    summary_acb_total_subject: "Total Subject ACB Wt",
    summary_acb_total_prepared: "Total Prepared ACB Wt",
    table_title: "Subject Weight & Dosage List",
    btn_add_subject: "Add Row (Tab)",
    btn_clear_all: "Clear All",
    btn_save_config: "Backup Config",
    btn_save_config_title: "Save configuration profiles as a JSON file",
    btn_load_config: "Restore Config",
    btn_load_config_title: "Load previously downloaded JSON configuration file",
    btn_export_csv: "Export CSV",
    th_id: "ID",
    th_name: "Subject Name",
    th_weight: "Weight (kg)",
    th_acb_dose: "ACB Base Dose (g/kg)",
    th_acb_supp_dose: "ACB Supp Dose (g/kg)",
    th_seed_weight: "Calc Seed Wt (g)",
    th_acb_calc: "Calc Base ACB Wt (g)",
    th_acb_supp_calc: "Calc Supp ACB Wt (g)",
    th_acb_total_calc: "Calc Total ACB Wt (g)",
    th_seed_ratio: "Seed Ratio (%)",
    th_acb_ratio: "ACB Ratio (%)",
    th_seed_volume: "Seed Volume (mL)",
    th_acb_volume: "Base ACB Vol (mL)",
    th_acb_supp_volume: "Supp ACB Vol (mL)",
    th_action: "Action",
    table_footer_tip: "💡 Tip: You can click and edit \"Subject Name\", \"Weight\", \"ACB Base Dose\", and \"ACB Supp Dose\" directly in the table. All calculated columns will update immediately! Data is auto-saved locally.",
    
    // status & prompt
    status_synced: "Data synced to local cache",
    status_cache_error: "⚠️ Unable to save locally (check Private Browsing)",
    toast_cache_updated: "Cache Updated",
    toast_csv_ok: "CSV exported successfully",
    toast_config_saved: "Config config.json exported",
    toast_config_loaded: "Config restored successfully!",
    alert_clear_confirm: "Are you sure you want to clear all subject data? This action cannot be undone.",
    alert_load_fail: "Restore failed, incorrect file format!\n",
    warning_exceed: "⚠️ Alert: Supplementary demand ({0}g) exceeds the pool ({1}g)!",
    
    // csv text
    csv_total_weight: "Total Weight (kg)",
    csv_total_seed_weight: "Theoretical Total Seed Wt (g)",
    csv_seed_volume_actual: "Seed Actual Vol (mL)",
    csv_total_base_acb_weight: "Theoretical Total Base ACB Wt (g)",
    csv_pool_supp_acb_weight: "Pool Supp ACB Wt (g)",
    csv_acb_volume_actual: "ACB Actual Vol (mL)",
    csv_total_subject_acb_weight: "Total Subject ACB Wt (g)",
    csv_total_prepared_acb_weight: "Total Prepared ACB Wt (g)",
    csv_global_params: "Global Parameters",
    csv_summary: "Summary"
  }
};

// --- Default State ---
const DEFAULT_STATE = {
  seedDose: 0.05,
  seedVolumeActual: 50,
  acbDefaultDose: 0.1,
  acbVolumeActual: 100,
  acbPoolSupp: 50.00,
  language: 'zh',
  subjects: [
    { id: 1, name: 'Subject 1', weight: 2.0, acbDose: 0.1, acbSuppDose: 0.0 },
    { id: 2, name: 'Subject 2', weight: 3.0, acbDose: 0.1, acbSuppDose: 0.0 }
  ]
};

// --- App State ---
const STORAGE_KEY = 'chemdose_pro_state_v9';
let storageWriteFailed = false;

function createDefaultState() {
  return {
    ...DEFAULT_STATE,
    subjects: DEFAULT_STATE.subjects.map(s => ({ ...s }))
  };
}

let state = createDefaultState();

// --- DOM Elements ---
const elSeedDose = document.getElementById('seed-dose');
const elSeedVolumeActual = document.getElementById('seed-volume-actual');
const elAcbDefaultDose = document.getElementById('acb-default-dose');
const elAcbVolumeActual = document.getElementById('acb-volume-actual');
const elAcbPoolSupp = document.getElementById('acb-pool-supp');

const elSummaryCount = document.getElementById('summary-count');
const elSummaryWeight = document.getElementById('summary-weight');
const elSummarySeedWeight = document.getElementById('summary-seed-weight');
const elSummaryAcbWeight = document.getElementById('summary-acb-weight');
const elSummaryAcbSuppWeight = document.getElementById('summary-acb-supp-weight');
const elSummaryAcbTotalSubject = document.getElementById('summary-acb-total-subject');
const elSummaryAcbTotalPrepared = document.getElementById('summary-acb-total-prepared');

const elSubjectsTbody = document.getElementById('subjects-tbody');
const elBtnAddSubject = document.getElementById('btn-add-subject');
const elBtnClearAll = document.getElementById('btn-clear-all');
const elBtnExportCsv = document.getElementById('btn-export-csv');
const elSaveStatus = document.getElementById('save-status');

// Save / Load Configuration Buttons
const elBtnSaveConfig = document.getElementById('btn-save-config');
const elBtnLoadConfig = document.getElementById('btn-load-config');
const elInputLoadConfig = document.getElementById('input-load-config');

// Language toggle Elements
const elBtnLangToggle = document.getElementById('btn-lang-toggle');
const elLangText = document.getElementById('lang-text');

// --- Helper: Format Decimals ---
function formatNumber(value, decimals = 4) {
  if (value === undefined || value === null || isNaN(value)) return '0.0000';
  return Number(value).toFixed(decimals);
}

// --- Helper: Format Warning/Status Messages ---
function formatString(template, ...args) {
  return template.replace(/{(\d+)}/g, (match, number) => {
    return typeof args[number] !== 'undefined' ? args[number] : match;
  });
}

// --- Helper: Escape HTML for input values ---
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// --- Helper: Normalize Loaded State ---
function normalizeState(raw) {
  const base = createDefaultState();
  if (typeof raw !== 'object' || raw === null) {
    return base;
  }

  const normalized = {
    seedDose: raw.seedDose !== undefined && !isNaN(parseFloat(raw.seedDose)) ? parseFloat(raw.seedDose) : base.seedDose,
    seedVolumeActual: raw.seedVolumeActual !== undefined && !isNaN(parseFloat(raw.seedVolumeActual)) ? parseFloat(raw.seedVolumeActual) : base.seedVolumeActual,
    acbDefaultDose: raw.acbDefaultDose !== undefined && !isNaN(parseFloat(raw.acbDefaultDose))
      ? parseFloat(raw.acbDefaultDose)
      : (raw.acbDose !== undefined && !isNaN(parseFloat(raw.acbDose)) ? parseFloat(raw.acbDose) : base.acbDefaultDose),
    acbVolumeActual: raw.acbVolumeActual !== undefined && !isNaN(parseFloat(raw.acbVolumeActual)) ? parseFloat(raw.acbVolumeActual) : base.acbVolumeActual,
    acbPoolSupp: raw.acbPoolSupp !== undefined && !isNaN(parseFloat(raw.acbPoolSupp)) ? parseFloat(raw.acbPoolSupp) : base.acbPoolSupp,
    language: raw.language === 'en' ? 'en' : 'zh',
    subjects: []
  };

  if (Array.isArray(raw.subjects) && raw.subjects.length > 0) {
    const usedIds = new Set();
    let nextId = 1;
    normalized.subjects = raw.subjects.map((s, idx) => {
      const parsedId = parseInt(s?.id, 10);
      let id = (!isNaN(parsedId) && parsedId > 0 && !usedIds.has(parsedId)) ? parsedId : nextId;
      while (usedIds.has(id)) id++;
      usedIds.add(id);
      nextId = Math.max(nextId, id + 1);

      return {
        id,
        name: s?.name !== undefined && s?.name !== null ? String(s.name) : `Subject ${idx + 1}`,
        weight: s?.weight !== undefined && !isNaN(parseFloat(s.weight)) ? parseFloat(s.weight) : 0,
        acbDose: s?.acbDose !== undefined && !isNaN(parseFloat(s.acbDose)) ? parseFloat(s.acbDose) : normalized.acbDefaultDose,
        acbSuppDose: s?.acbSuppDose !== undefined && !isNaN(parseFloat(s.acbSuppDose)) ? parseFloat(s.acbSuppDose) : 0.0
      };
    });
  } else {
    normalized.subjects = base.subjects;
  }

  return normalized;
}

// --- Load / Save Cache ---
function loadStateFromCache() {
  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      state = normalizeState(parsed);
      return;
    }
  } catch (e) {
    console.error('Failed to read or parse cached state', e);
  }
  state = createDefaultState();
}

let saveTimeout = null;
function saveStateToCache(showNotification = true) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    storageWriteFailed = false;
  } catch (e) {
    storageWriteFailed = true;
    console.error('Failed to save state to localStorage', e);
    const lang = state.language || 'zh';
    elSaveStatus.innerHTML = `<span style="color: #f87171; font-weight: 700;">${TRANSLATIONS[lang].status_cache_error}</span>`;
    return;
  }

  if (!showNotification) return;

  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    const lang = state.language || 'zh';
    showToast(TRANSLATIONS[lang].toast_cache_updated);
  }, 1200);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
}

// --- i18n Dom Render ---
function updatePageLanguage() {
  const lang = state.language || 'zh';
  
  // 1. Update text content
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (TRANSLATIONS[lang][key]) {
      el.textContent = TRANSLATIONS[lang][key];
    }
  });

  // 2. Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (TRANSLATIONS[lang][key]) {
      el.placeholder = TRANSLATIONS[lang][key];
    }
  });

  // 3. Update titles
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.dataset.i18nTitle;
    if (TRANSLATIONS[lang][key]) {
      el.setAttribute('title', TRANSLATIONS[lang][key]);
    }
  });

  // 4. Update language toggle button label
  // When lang is 'zh' (Traditional Chinese), show 'English' indicating the switch target.
  // When lang is 'en' (English), show '繁體中文'.
  elLangText.textContent = lang === 'zh' ? 'English' : '繁體中文';
  
  // Set HTML lang attribute
  document.documentElement.lang = lang === 'zh' ? 'zh-TW' : 'en';
}

// --- Initialize Inputs ---
function initInputs() {
  elSeedDose.value = state.seedDose;
  elSeedVolumeActual.value = state.seedVolumeActual;
  elAcbDefaultDose.value = state.acbDefaultDose;
  elAcbVolumeActual.value = state.acbVolumeActual;
  elAcbPoolSupp.value = state.acbPoolSupp !== undefined ? state.acbPoolSupp : 50.00;
}

// --- Dynamic Table Structure Creation ---
function renderTable() {
  elSubjectsTbody.innerHTML = '';
  const lang = state.language || 'zh';

  // Retrieve translation labels for mobile card views
  const tId = TRANSLATIONS[lang].th_id;
  const tName = TRANSLATIONS[lang].th_name;
  const tWeight = TRANSLATIONS[lang].th_weight;
  const tAcbDose = TRANSLATIONS[lang].th_acb_dose;
  const tAcbSuppDose = TRANSLATIONS[lang].th_acb_supp_dose;
  const tSeedWeight = TRANSLATIONS[lang].th_seed_weight;
  const tAcbCalc = TRANSLATIONS[lang].th_acb_calc;
  const tAcbSuppCalc = TRANSLATIONS[lang].th_acb_supp_calc;
  const tAcbTotalCalc = TRANSLATIONS[lang].th_acb_total_calc;
  const tSeedRatio = TRANSLATIONS[lang].th_seed_ratio;
  const tAcbRatio = TRANSLATIONS[lang].th_acb_ratio;
  const tSeedVolume = TRANSLATIONS[lang].th_seed_volume;
  const tAcbVolume = TRANSLATIONS[lang].th_acb_volume;
  const tAcbSuppVolume = TRANSLATIONS[lang].th_acb_supp_volume;
  const tAction = TRANSLATIONS[lang].th_action;

  state.subjects.forEach((subject, index) => {
    const tr = document.createElement('tr');
    tr.className = 'table-row-item';
    tr.dataset.id = subject.id;
    
    if (subject.isNew) {
      tr.classList.add('tr-new');
      delete subject.isNew;
    }

    const namePlaceholder = lang === 'zh' ? `例如: S${index + 1}` : `e.g. S${index + 1}`;

    tr.innerHTML = `
      <td data-label="${tId}" style="text-align: center; color: var(--text-muted); font-weight: 600;">${index + 1}</td>
      <td data-label="${tName}">
        <input type="text" class="td-input text-main" 
               value="${escapeHtml(subject.name)}" 
               data-id="${subject.id}" 
               data-field="name" 
               placeholder="${namePlaceholder}" />
      </td>
      <td data-label="${tWeight}">
        <input type="number" class="td-input font-numeric" step="0.01" min="0"
               value="${subject.weight !== undefined ? subject.weight : ''}" 
               data-id="${subject.id}" 
               data-field="weight" 
               placeholder="0.00" />
      </td>
      <td data-label="${tAcbDose}">
        <input type="number" class="td-input font-numeric" style="color: var(--color-acb-light);" step="0.0001" min="0"
               value="${subject.acbDose !== undefined ? subject.acbDose : ''}" 
               data-id="${subject.id}" 
               data-field="acbDose" 
               placeholder="0.0000" />
      </td>
      <td data-label="${tAcbSuppDose}">
        <input type="number" class="td-input font-numeric" style="color: var(--color-primary-light);" step="0.0001" min="0"
               value="${subject.acbSuppDose !== undefined ? subject.acbSuppDose : '0.0000'}" 
               data-id="${subject.id}" 
               data-field="acbSuppDose" 
               placeholder="0.0000" />
      </td>
      <td class="td-readonly text-seed cell-seed-weight" data-label="${tSeedWeight}" style="text-align: right;">-</td>
      <td class="td-readonly text-acb cell-acb-calc" data-label="${tAcbCalc}" style="text-align: right;">-</td>
      <td class="td-readonly text-supp-light cell-acb-supp-calc" data-label="${tAcbSuppCalc}" style="text-align: right;">-</td>
      <td class="td-readonly text-total-light cell-acb-total-calc" data-label="${tAcbTotalCalc}" style="text-align: right;">-</td>
      <td class="td-readonly text-seed cell-seed-ratio" data-label="${tSeedRatio}" style="text-align: right;">-</td>
      <td class="td-readonly text-acb cell-acb-ratio" data-label="${tAcbRatio}" style="text-align: right;">-</td>
      <td class="td-readonly text-seed cell-seed-volume" data-label="${tSeedVolume}" style="text-align: right; font-weight: 700; background-color: rgba(16, 185, 129, 0.03);">-</td>
      <td class="td-readonly text-acb cell-acb-volume" data-label="${tAcbVolume}" style="text-align: right; font-weight: 700; background-color: rgba(6, 182, 212, 0.03);">-</td>
      <td class="td-readonly text-supp-light cell-acb-supp-volume" data-label="${tAcbSuppVolume}" style="text-align: right; font-weight: 700; background-color: rgba(99, 102, 241, 0.03);">-</td>
      <td data-label="${tAction}" style="text-align: center;">
        <button class="btn-delete" data-id="${subject.id}" title="${lang === 'zh' ? '刪除此行' : 'Delete Row'}">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
        </button>
      </td>
    `;

    elSubjectsTbody.appendChild(tr);
  });
}

// --- Core Calculation Engine & In-Place DOM Updates ---
function updateCalculations(showCacheToast = true) {
  const seedDose = parseFloat(elSeedDose.value) || 0;
  const seedVolumeActual = parseFloat(elSeedVolumeActual.value) || 0;
  const acbVolumeActual = parseFloat(elAcbVolumeActual.value) || 0;
  const acbPoolSupp = parseFloat(elAcbPoolSupp.value) || 0;
  const lang = state.language || 'zh';

  // Sync state values
  state.seedDose = seedDose;
  state.seedVolumeActual = seedVolumeActual;
  state.acbDefaultDose = parseFloat(elAcbDefaultDose.value) || 0;
  state.acbVolumeActual = acbVolumeActual;
  state.acbPoolSupp = acbPoolSupp;

  // 1. Calculate Intermediate Sums
  let totalWeight = 0;
  let totalSeedWeight = 0;
  let totalAcbWeightCalc = 0;
  let totalAcbSuppWeightCalc = 0;

  state.subjects.forEach(subject => {
    const w = parseFloat(subject.weight) || 0;
    totalWeight += w;
    
    // Seed Weight = Body Weight * Seed Dose
    subject.seedWeight = w * seedDose;
    totalSeedWeight += subject.seedWeight;

    // Base ACB Weight = Body Weight * Individual Base ACB Dose
    const individualAcbDose = parseFloat(subject.acbDose) || 0;
    subject.acbWeightCalc = w * individualAcbDose;
    totalAcbWeightCalc += subject.acbWeightCalc;

    // Supp ACB Weight = Body Weight * Individual Supp ACB Dose
    const individualSuppAcbDose = parseFloat(subject.acbSuppDose) || 0;
    subject.acbSuppWeight = w * individualSuppAcbDose;
    totalAcbSuppWeightCalc += subject.acbSuppWeight;
  });

  // Total ACB dissolved in this bottle = Base Total + Supplementary Pool
  const totalAcbWeightActual = totalAcbWeightCalc + acbPoolSupp;
  state.acbTotalNeeded = totalAcbWeightActual;

  // Calculate individual allocations & volumes based on divided ratios!
  state.subjects.forEach(subject => {
    // Seed Ratio = Individual Seed Weight / Total Seed Weight
    if (totalSeedWeight > 0) {
      subject.seedRatio = (subject.seedWeight / totalSeedWeight) * 100;
    } else {
      subject.seedRatio = 0;
    }

    // ACB Ratio = Individual Theoretical Base ACB Weight / Total Theoretical Base ACB Weight
    if (totalAcbWeightCalc > 0) {
      subject.acbRatio = (subject.acbWeightCalc / totalAcbWeightCalc) * 100;
    } else {
      subject.acbRatio = 0;
    }

    // Individual Volumes (Calculated by actual Concentration C = totalAcbWeightActual / acbVolumeActual)
    // Seed volume distributed by Seed Ratio
    subject.seedVolume = seedVolumeActual * (subject.seedRatio / 100);
    
    // Base & Supp volumes (Using actual concentration scale)
    if (totalAcbWeightActual > 0) {
      subject.acbVolume = acbVolumeActual * (subject.acbWeightCalc / totalAcbWeightActual);
      subject.acbSuppVolume = acbVolumeActual * (subject.acbSuppWeight / totalAcbWeightActual);
    } else {
      subject.acbVolume = 0;
      subject.acbSuppVolume = 0;
    }
  });

  // 2. Update Global Summary Panels
  elSummaryCount.textContent = state.subjects.length;
  elSummaryWeight.textContent = `${formatNumber(totalWeight, 2)} kg`;
  elSummarySeedWeight.textContent = `${formatNumber(totalSeedWeight, 4)} g`;
  elSummaryAcbWeight.textContent = `${formatNumber(totalAcbWeightCalc, 4)} g`;
  elSummaryAcbSuppWeight.textContent = `${formatNumber(totalAcbSuppWeightCalc, 4)} g`;
  
  const totalAcbTotalSubject = totalAcbWeightCalc + totalAcbSuppWeightCalc;
  const totalAcbTotalPrepared = totalAcbWeightCalc + acbPoolSupp;
  elSummaryAcbTotalSubject.textContent = `${formatNumber(totalAcbTotalSubject, 4)} g`;
  elSummaryAcbTotalPrepared.textContent = `${formatNumber(totalAcbTotalPrepared, 4)} g`;

  // Check if supplementary dosage requested exceeds the supplementary pool weight
  if (totalAcbSuppWeightCalc > acbPoolSupp) {
    elAcbPoolSupp.classList.add('input-error');
    elSaveStatus.innerHTML = `<span style="color: #f87171; font-weight: 700; text-shadow: 0 0 10px rgba(239, 68, 68, 0.4);">${formatString(TRANSLATIONS[lang].warning_exceed, formatNumber(totalAcbSuppWeightCalc, 3), formatNumber(acbPoolSupp, 3))}</span>`;
  } else {
    elAcbPoolSupp.classList.remove('input-error');
    elSaveStatus.textContent = TRANSLATIONS[lang].status_synced;
  }

  // 3. Update Read-only Columns In-Place
  state.subjects.forEach(subject => {
    const tr = elSubjectsTbody.querySelector(`tr[data-id="${subject.id}"]`);
    if (tr) {
      tr.querySelector('.cell-seed-weight').textContent = formatNumber(subject.seedWeight, 4);
      tr.querySelector('.cell-acb-calc').textContent = formatNumber(subject.acbWeightCalc, 4);
      tr.querySelector('.cell-acb-supp-calc').textContent = formatNumber(subject.acbSuppWeight, 4);
      tr.querySelector('.cell-acb-total-calc').textContent = formatNumber(subject.acbWeightCalc + subject.acbSuppWeight, 4);
      tr.querySelector('.cell-seed-ratio').textContent = formatNumber(subject.seedRatio, 2) + '%';
      tr.querySelector('.cell-acb-ratio').textContent = formatNumber(subject.acbRatio, 2) + '%';
      tr.querySelector('.cell-seed-volume').textContent = formatNumber(subject.seedVolume, 3);
      tr.querySelector('.cell-acb-volume').textContent = formatNumber(subject.acbVolume, 3);
      tr.querySelector('.cell-acb-supp-volume').textContent = formatNumber(subject.acbSuppVolume, 3);
    }
  });

  // Save Cache
  saveStateToCache(showCacheToast);

  if (storageWriteFailed && totalAcbSuppWeightCalc <= acbPoolSupp) {
    elSaveStatus.innerHTML = `<span style="color: #f87171; font-weight: 700;">${TRANSLATIONS[lang].status_cache_error}</span>`;
  }
}

// --- Add Subject ---
function addSubject(isNewFlag = true) {
  const newId = state.subjects.length > 0 ? Math.max(...state.subjects.map(s => s.id)) + 1 : 1;
  const newRow = {
    id: newId,
    name: `Subject ${newId}`,
    weight: 0.0,
    acbDose: parseFloat(elAcbDefaultDose.value) || 0.1,
    acbSuppDose: 0.0,
    isNew: isNewFlag
  };
  state.subjects.push(newRow);
  
  renderTable();
  updateCalculations();
  
  // Focus and select the new Name input immediately
  setTimeout(() => {
    const inputName = elSubjectsTbody.querySelector(`input[data-id="${newId}"][data-field="name"]`);
    if (inputName) {
      inputName.focus();
      inputName.select();
    }
  }, 50);
}

// --- Delete Subject ---
function deleteSubject(id) {
  state.subjects = state.subjects.filter(s => s.id !== id);
  if (state.subjects.length === 0) {
    addSubject(false);
  } else {
    renderTable();
    updateCalculations();
  }
}

// --- Clear All ---
function clearAll() {
  const lang = state.language || 'zh';
  if (confirm(TRANSLATIONS[lang].alert_clear_confirm)) {
    state.subjects = [];
    addSubject(false);
    showToast(lang === 'zh' ? '資料已清空' : 'Data cleared');
  }
}

  // --- Export CSV ---
function exportCsv() {
  const lang = state.language || 'zh';
  let csvContent = '\uFEFF'; // UTF-8 BOM
  
  // Dynamic header based on language
  if (lang === 'zh') {
    csvContent += '編號,受試者名稱,體重 (kg),ACB 基礎劑量 (g/kg),ACB 補充劑量 (g/kg),計算種子重 (g),計算基礎 ACB 重 (g),計算補充 ACB 重 (g),計算 ACB 總重 (g),種子比例 (%),ACB 比例 (%),需使用種子體積 (mL),需使用基礎 ACB 體積 (mL),需使用補充 ACB 體積 (mL)\n';
  } else {
    csvContent += 'ID,Subject Name,Weight (kg),ACB Base Dose (g/kg),ACB Supp Dose (g/kg),Calc Seed Wt (g),Calc Base ACB Wt (g),Calc Supp ACB Wt (g),Calc Total ACB Wt (g),Seed Ratio (%),ACB Ratio (%),Seed Volume (mL),Base ACB Vol (mL),Supp ACB Vol (mL)\n';
  }
  
  state.subjects.forEach((subject, index) => {
    csvContent += [
      index + 1,
      `"${subject.name.replace(/"/g, '""')}"`,
      subject.weight || 0,
      subject.acbDose || 0,
      subject.acbSuppDose || 0,
      formatNumber(subject.seedWeight, 4),
      formatNumber(subject.acbWeightCalc, 4),
      formatNumber(subject.acbSuppWeight, 4),
      formatNumber(subject.acbWeightCalc + subject.acbSuppWeight, 4),
      formatNumber(subject.seedRatio, 2) + '%',
      formatNumber(subject.acbRatio, 2) + '%',
      formatNumber(subject.seedVolume, 3),
      formatNumber(subject.acbVolume, 3),
      formatNumber(subject.acbSuppVolume, 3)
    ].join(',') + '\n';
  });

  const totalWeight = state.subjects.reduce((sum, s) => sum + (parseFloat(s.weight) || 0), 0);
  const totalSeedWeight = state.subjects.reduce((sum, s) => sum + (s.seedWeight || 0), 0);
  const totalAcbWeight = state.subjects.reduce((sum, s) => sum + (s.acbWeightCalc || 0), 0);
  const totalAcbSuppWeight = state.subjects.reduce((sum, s) => sum + (s.acbSuppWeight || 0), 0);
  const seedVolumeActual = parseFloat(elSeedVolumeActual.value) || 0;
  const acbVolumeActual = parseFloat(elAcbVolumeActual.value) || 0;
  const acbPoolSupp = parseFloat(elAcbPoolSupp.value) || 0;

  csvContent += '\n';
  
  // Dynamic summary row
  const tGlobal = TRANSLATIONS[lang].csv_global_params;
  const tSummary = TRANSLATIONS[lang].csv_summary;
  const colWeight = TRANSLATIONS[lang].csv_total_weight;
  const colSeedWeight = TRANSLATIONS[lang].csv_total_seed_weight;
  const colSeedVol = TRANSLATIONS[lang].csv_seed_volume_actual;
  const colBaseAcb = TRANSLATIONS[lang].csv_total_base_acb_weight;
  const colPoolAcb = TRANSLATIONS[lang].csv_pool_supp_acb_weight;
  const colAcbVol = TRANSLATIONS[lang].csv_acb_volume_actual;
  const colSubjectAcbTotal = TRANSLATIONS[lang].csv_total_subject_acb_weight;
  const colPreparedAcbTotal = TRANSLATIONS[lang].csv_total_prepared_acb_weight;
  
  csvContent += `${tGlobal},,${colWeight},${colSeedWeight},${colSeedVol},${colBaseAcb},${colPoolAcb},${colAcbVol},${colSubjectAcbTotal},${colPreparedAcbTotal}\n`;
  csvContent += `${tSummary},,${formatNumber(totalWeight, 2)},${formatNumber(totalSeedWeight, 4)},${formatNumber(seedVolumeActual, 2)},${formatNumber(totalAcbWeight, 4)},${formatNumber(acbPoolSupp, 4)},${formatNumber(acbVolumeActual, 2)},${formatNumber(totalAcbWeight + totalAcbSuppWeight, 4)},${formatNumber(totalAcbWeight + acbPoolSupp, 4)}\n`;

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  
  const now = new Date();
  const dateStr = now.getFullYear() + 
                  String(now.getMonth() + 1).padStart(2, '0') + 
                  String(now.getDate()).padStart(2, '0') + '_' +
                  String(now.getHours()).padStart(2, '0') + 
                  String(now.getMinutes()).padStart(2, '0') + 
                  String(now.getSeconds()).padStart(2, '0');
  
  const csvFileName = lang === 'zh' ? `實驗劑量計算清單_${dateStr}.csv` : `chemical_dosage_sheet_${dateStr}.csv`;
  link.setAttribute('href', url);
  link.setAttribute('download', csvFileName);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  
  showToast(TRANSLATIONS[lang].toast_csv_ok);
}

// --- Save Config JSON File ---
function saveConfigJson() {
  const lang = state.language || 'zh';
  const jsonString = JSON.stringify(state, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const downloadAnchor = document.createElement('a');
  
  downloadAnchor.setAttribute('href', url);
  downloadAnchor.setAttribute('download', 'config.json');
  downloadAnchor.style.visibility = 'hidden';
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  document.body.removeChild(downloadAnchor);
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  
  showToast(TRANSLATIONS[lang].toast_config_saved);
}

// --- Load Config JSON File ---
function loadConfigJson(e) {
  const lang = state.language || 'zh';
  const fileReader = new FileReader();
  const file = e.target.files[0];
  if (!file) return;
  
  fileReader.onload = function(event) {
    try {
      const parsed = JSON.parse(event.target.result);
      if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
        throw new Error(lang === 'zh' ? '無效的設定檔格式' : 'Invalid config format');
      }
      if (!Array.isArray(parsed.subjects) || parsed.subjects.length === 0) {
        throw new Error(lang === 'zh' ? '設定檔中缺少有效的受試者清單 (subjects)' : 'Missing valid subjects list in config');
      }

      state = normalizeState(parsed);
      
      initInputs();
      updatePageLanguage();
      renderTable();
      updateCalculations(false);
      
      showToast(TRANSLATIONS[state.language || 'zh'].toast_config_loaded);
    } catch (err) {
      alert(TRANSLATIONS[lang].alert_load_fail + err.message);
    } finally {
      e.target.value = '';
    }
  };
  fileReader.onerror = function() {
    alert(TRANSLATIONS[lang].alert_load_fail + (lang === 'zh' ? '無法讀取檔案' : 'Failed to read file'));
    e.target.value = '';
  };
  fileReader.readAsText(file, 'utf-8');
}

// --- Register Event Listeners ---

// Global inputs
[elSeedDose, elSeedVolumeActual, elAcbDefaultDose, elAcbVolumeActual, elAcbPoolSupp].forEach(el => {
  const handleGlobalChange = () => {
    if (el === elAcbDefaultDose) {
      const newDose = parseFloat(elAcbDefaultDose.value) || 0;
      state.subjects.forEach(subject => {
        subject.acbDose = newDose;
        const input = elSubjectsTbody.querySelector(`input[data-id="${subject.id}"][data-field="acbDose"]`);
        if (input) input.value = newDose;
      });
    }
    updateCalculations();
  };
  el.addEventListener('input', handleGlobalChange);
  el.addEventListener('change', handleGlobalChange);
});

// Custom spinner button click handler
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.spin-btn');
  if (btn) {
    e.preventDefault();
    const wrapper = btn.closest('.input-wrapper');
    const input = wrapper.querySelector('input[type="number"]');
    if (input && !input.disabled) {
      const step = parseFloat(input.step) || 1;
      const val = parseFloat(input.value) || 0;
      const isUp = btn.classList.contains('spin-up');
      
      let newVal = isUp ? val + step : val - step;
      
      // Enforce min constraint
      const min = parseFloat(input.min);
      if (!isNaN(min) && newVal < min) {
        newVal = min;
      }
      
      const stepStr = input.step || '';
      const stepDecimals = stepStr.includes('.') ? stepStr.split('.')[1].length : 0;
      input.value = stepDecimals ? newVal.toFixed(stepDecimals) : newVal;
      
      // Trigger update
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }
});

// Table edits (Updates memory in-place and triggers calculations)
function handleTableInput(e) {
  if (e.target.classList.contains('td-input')) {
    const id = parseInt(e.target.dataset.id, 10);
    const field = e.target.dataset.field;
    const value = e.target.value;

    const subject = state.subjects.find(s => s.id === id);
    if (subject) {
      if (field === 'weight') {
        subject.weight = value === '' ? 0 : (parseFloat(value) || 0);
      } else if (field === 'acbDose') {
        subject.acbDose = value === '' ? 0 : (parseFloat(value) || 0);
      } else if (field === 'acbSuppDose') {
        subject.acbSuppDose = value === '' ? 0 : (parseFloat(value) || 0);
      } else {
        subject.name = value;
      }
      updateCalculations();
    }
  }
}
elSubjectsTbody.addEventListener('input', handleTableInput);
elSubjectsTbody.addEventListener('change', handleTableInput);

// Delete buttons
elSubjectsTbody.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-delete');
  if (btn) {
    const id = parseInt(btn.dataset.id);
    deleteSubject(id);
  }
});

// Keyboard navigation (Tab, Enter, Arrow keys)
elSubjectsTbody.addEventListener('keydown', (e) => {
  const activeEl = document.activeElement;
  if (!activeEl || !activeEl.classList.contains('td-input')) return;

  const id = parseInt(activeEl.dataset.id);
  const field = activeEl.dataset.field;
  const currentIndex = state.subjects.findIndex(s => s.id === id);

  if (e.key === 'Enter') {
    e.preventDefault();
    if (e.shiftKey) {
      // Shift + Enter: Move Backward (leftwards)
      if (field === 'acbSuppDose') {
        const target = elSubjectsTbody.querySelector(`input[data-id="${id}"][data-field="acbDose"]`);
        if (target) { target.focus(); target.select(); }
      } else if (field === 'acbDose') {
        const target = elSubjectsTbody.querySelector(`input[data-id="${id}"][data-field="weight"]`);
        if (target) { target.focus(); target.select(); }
      } else if (field === 'weight') {
        const target = elSubjectsTbody.querySelector(`input[data-id="${id}"][data-field="name"]`);
        if (target) { target.focus(); target.select(); }
      } else if (field === 'name') {
        if (currentIndex > 0) {
          const prevSubject = state.subjects[currentIndex - 1];
          const target = elSubjectsTbody.querySelector(`input[data-id="${prevSubject.id}"][data-field="acbSuppDose"]`);
          if (target) { target.focus(); target.select(); }
        }
      }
    } else {
      // Enter: Move Forward (rightwards)
      if (field === 'name') {
        const target = elSubjectsTbody.querySelector(`input[data-id="${id}"][data-field="weight"]`);
        if (target) { target.focus(); target.select(); }
      } else if (field === 'weight') {
        const target = elSubjectsTbody.querySelector(`input[data-id="${id}"][data-field="acbDose"]`);
        if (target) { target.focus(); target.select(); }
      } else if (field === 'acbDose') {
        const target = elSubjectsTbody.querySelector(`input[data-id="${id}"][data-field="acbSuppDose"]`);
        if (target) { target.focus(); target.select(); }
      } else if (field === 'acbSuppDose') {
        if (currentIndex < state.subjects.length - 1) {
          const nextSubject = state.subjects[currentIndex + 1];
          const target = elSubjectsTbody.querySelector(`input[data-id="${nextSubject.id}"][data-field="name"]`);
          if (target) { target.focus(); target.select(); }
        } else {
          addSubject(true);
        }
      }
    }
  } else if (e.key === 'ArrowUp') {
    if (currentIndex > 0) {
      e.preventDefault();
      const prevSubject = state.subjects[currentIndex - 1];
      const target = elSubjectsTbody.querySelector(`input[data-id="${prevSubject.id}"][data-field="${field}"]`);
      if (target) { target.focus(); target.select(); }
    }
  } else if (e.key === 'ArrowDown') {
    if (currentIndex < state.subjects.length - 1) {
      e.preventDefault();
      const nextSubject = state.subjects[currentIndex + 1];
      const target = elSubjectsTbody.querySelector(`input[data-id="${nextSubject.id}"][data-field="${field}"]`);
      if (target) { target.focus(); target.select(); }
    }
  } else if (e.key === 'ArrowLeft') {
    const shouldMove = (field !== 'name') || (activeEl.selectionStart === 0 && activeEl.selectionEnd === 0);
    if (shouldMove) {
      e.preventDefault();
      if (field === 'weight') {
        const target = elSubjectsTbody.querySelector(`input[data-id="${id}"][data-field="name"]`);
        if (target) { target.focus(); target.select(); }
      } else if (field === 'acbDose') {
        const target = elSubjectsTbody.querySelector(`input[data-id="${id}"][data-field="weight"]`);
        if (target) { target.focus(); target.select(); }
      } else if (field === 'acbSuppDose') {
        const target = elSubjectsTbody.querySelector(`input[data-id="${id}"][data-field="acbDose"]`);
        if (target) { target.focus(); target.select(); }
      } else if (field === 'name' && currentIndex > 0) {
        const prevSubject = state.subjects[currentIndex - 1];
        const target = elSubjectsTbody.querySelector(`input[data-id="${prevSubject.id}"][data-field="acbSuppDose"]`);
        if (target) { target.focus(); target.select(); }
      }
    }
  } else if (e.key === 'ArrowRight') {
    const shouldMove = (field !== 'name') || 
                      (activeEl.selectionStart === activeEl.value.length && activeEl.selectionEnd === activeEl.value.length);
    if (shouldMove) {
      e.preventDefault();
      if (field === 'name') {
        const target = elSubjectsTbody.querySelector(`input[data-id="${id}"][data-field="weight"]`);
        if (target) { target.focus(); target.select(); }
      } else if (field === 'weight') {
        const target = elSubjectsTbody.querySelector(`input[data-id="${id}"][data-field="acbDose"]`);
        if (target) { target.focus(); target.select(); }
      } else if (field === 'acbDose') {
        const target = elSubjectsTbody.querySelector(`input[data-id="${id}"][data-field="acbSuppDose"]`);
        if (target) { target.focus(); target.select(); }
      } else if (field === 'acbSuppDose' && currentIndex < state.subjects.length - 1) {
        const nextSubject = state.subjects[currentIndex + 1];
        const target = elSubjectsTbody.querySelector(`input[data-id="${nextSubject.id}"][data-field="name"]`);
        if (target) { target.focus(); target.select(); }
      }
    }
  } else if (e.key === 'Tab' && !e.shiftKey) {
    if (field === 'acbSuppDose') {
      const lastSubject = state.subjects[state.subjects.length - 1];
      if (id === lastSubject.id) {
        e.preventDefault();
        addSubject(true);
      }
    }
  }
});

// Select-all logic on click or focus for easy editing
document.addEventListener('focusin', (e) => {
  if (e.target.tagName === 'INPUT' && (e.target.type === 'number' || e.target.type === 'text')) {
    setTimeout(() => {
      e.target.select();
    }, 0);
  }
});

document.addEventListener('click', (e) => {
  if (e.target.tagName === 'INPUT' && (e.target.type === 'number' || e.target.type === 'text')) {
    e.target.select();
  }
});

// Action buttons
elBtnAddSubject.addEventListener('click', () => addSubject(true));
elBtnClearAll.addEventListener('click', clearAll);
elBtnExportCsv.addEventListener('click', exportCsv);

// Configuration Backup (Save / Load JSON)
elBtnSaveConfig.addEventListener('click', saveConfigJson);
elBtnLoadConfig.addEventListener('click', () => elInputLoadConfig.click());
elInputLoadConfig.addEventListener('change', loadConfigJson);

// Language Toggle Listener
elBtnLangToggle.addEventListener('click', () => {
  state.language = state.language === 'zh' ? 'en' : 'zh';
  updatePageLanguage();
  renderTable();
  updateCalculations();
  showToast(state.language === 'zh' ? '已切換至繁體中文' : 'Switched to English');
});

// Flush cache when page is hidden/closed (especially important on iOS Safari)
window.addEventListener('pagehide', () => saveStateToCache(false));
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    saveStateToCache(false);
  }
});

// --- App Startup ---
function initApp() {
  loadStateFromCache();
  initInputs();
  updatePageLanguage(); // Translate layout
  renderTable(); // First DOM creation
  updateCalculations(false); // First calculations & cell updates (without startup toast)
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
