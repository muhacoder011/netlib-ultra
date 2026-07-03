// ===== NETLIB ULTRA - MAIN APPLICATION =====
(function () {
  'use strict';

  // ===== STATE =====
  let schoolsData = null;
  let selectedRegion = null;
  let selectedDistrict = null;
  let selectedSchool = null;
  let selectedGrade = null;

  // ===== DOM ELEMENTS =====
  const regionSelect = document.getElementById('regionSelect');
  const districtSelect = document.getElementById('districtSelect');
  const schoolSelect = document.getElementById('schoolSelect');
  const gradeSelect = document.getElementById('gradeSelect');
  
  const subjectsCard = document.getElementById('subjectsCard');
  const subjectsList = document.getElementById('subjectsList');
  const scheduleTable = document.getElementById('scheduleTable');

  // Homework
  const hwDaySelect = document.getElementById('hwDaySelect');
  const hwSubjectSelect = document.getElementById('hwSubjectSelect');
  const hwTextarea = document.getElementById('hwTextarea');
  const saveHwBtn = document.getElementById('saveHwBtn');
  const hwBadge = document.getElementById('hwBadge');

  // DTM
  const dtmGrade = document.getElementById('dtmGrade');
  const dtmTestsList = document.getElementById('dtmTestsList');
  
  // Navigation
  window.showSection = function(sectionId) {
    document.querySelectorAll('section').forEach(s => {
      s.classList.add('hidden');
      s.classList.remove('animate-in');
    });
    const activeSection = document.getElementById(sectionId + 'Section');
    activeSection.classList.remove('hidden');
    // Force reflow for animation
    void activeSection.offsetWidth;
    activeSection.classList.add('animate-in');

    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    document.getElementById('nav-' + sectionId).classList.add('active');
  };

  // ===== INITIALIZATION =====
  fetch('data/schools.json')
    .then(res => res.json())
    .then(data => {
      schoolsData = data;
      populateRegions();
    })
    .catch(err => {
      console.error(err);
      showToast('Xatolik: Ma`lumotlar bazasi topilmadi. Terminalda `npm run dev` ni qaytadan ishga tushiring.', 'error');
    });

  function populateRegions() {
    regionSelect.innerHTML = '<option value="">-- Viloyatni tanlang --</option>';
    schoolsData.regions.forEach((r, idx) => {
      const opt = document.createElement('option');
      opt.value = idx;
      opt.textContent = r.name;
      regionSelect.appendChild(opt);
    });
    regionSelect.disabled = false;
  }

  // ===== EVENT LISTENERS =====
  regionSelect.addEventListener('change', (e) => {
    const idx = e.target.value;
    districtSelect.innerHTML = '<option value="">-- Tuman tanlang --</option>';
    schoolSelect.innerHTML = '<option value="">-- Maktab tanlang --</option>';
    gradeSelect.innerHTML = '<option value="">-- Sinf tanlang --</option>';
    schoolSelect.disabled = true;
    gradeSelect.disabled = true;
    subjectsCard.classList.add('hidden');

    if (idx === "") {
      selectedRegion = null;
      districtSelect.disabled = true;
      return;
    }

    selectedRegion = schoolsData.regions[idx];
    selectedRegion.districts.forEach((d, i) => {
      const opt = document.createElement('option');
      opt.value = i;
      opt.textContent = d.name;
      districtSelect.appendChild(opt);
    });
    districtSelect.disabled = false;
  });

  districtSelect.addEventListener('change', (e) => {
    const idx = e.target.value;
    schoolSelect.innerHTML = '<option value="">-- Maktab tanlang --</option>';
    gradeSelect.innerHTML = '<option value="">-- Sinf tanlang --</option>';
    gradeSelect.disabled = true;
    subjectsCard.classList.add('hidden');

    if (idx === "") {
      selectedDistrict = null;
      schoolSelect.disabled = true;
      return;
    }

    selectedDistrict = selectedRegion.districts[idx];
    selectedDistrict.schools.forEach((s, i) => {
      const o = document.createElement('option');
      o.value = i;
      o.textContent = s.name + ' (' + s.type + ')';
      schoolSelect.appendChild(o);
    });
    schoolSelect.disabled = false;
  });

  schoolSelect.addEventListener('change', (e) => {
    const idx = e.target.value;
    gradeSelect.innerHTML = '<option value="">-- Sinf tanlang --</option>';
    subjectsCard.classList.add('hidden');

    if (idx === "") {
      selectedSchool = null;
      gradeSelect.disabled = true;
      return;
    }

    selectedSchool = selectedDistrict.schools[idx];
    
    // Determine grades based on school type
    let grades = [];
    const type = selectedSchool.type.toLowerCase();
    
    if (type.includes("o'rta")) {
      grades = Array.from({length: 11}, (_, i) => i + 1); // 1-11
    } else {
      grades = Array.from({length: 7}, (_, i) => i + 5); // 5-11
    }

    grades.forEach(g => {
      const o = document.createElement('option');
      o.value = g;
      o.textContent = g + '-sinf';
      gradeSelect.appendChild(o);
    });
    gradeSelect.disabled = false;
  });

  gradeSelect.addEventListener('change', (e) => {
    const g = e.target.value;
    if (g === "") {
      selectedGrade = null;
      subjectsCard.classList.add('hidden');
      return;
    }
    
    selectedGrade = parseInt(g);
    renderSubjectsAndSchedule();
    subjectsCard.classList.remove('hidden');
  });

  // ===== RENDER SCHEDULE =====
  function renderSubjectsAndSchedule() {
    subjectsList.innerHTML = '';
    scheduleTable.innerHTML = '';
    
    const subjects = SUBJECTS_BY_GRADE[selectedGrade] || [];
    subjects.forEach(s => {
      const li = document.createElement('li');
      li.textContent = s;
      subjectsList.appendChild(li);
    });

    const schedule = SCHEDULE_BY_GRADE[selectedGrade] || {};
    
    const thead = document.createElement('thead');
    thead.innerHTML = '<tr><th>Kun</th><th>Fanlar</th></tr>';
    scheduleTable.appendChild(thead);

    const tbody = document.createElement('tbody');
    DAYS.forEach(day => {
      if (schedule[day]) {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td><span class="day-badge">${day}</span></td><td>${schedule[day].join(', ')}</td>`;
        tbody.appendChild(tr);
      }
    });
    scheduleTable.appendChild(tbody);
  }

  // ===== PDF EXPORT (TEXTBOOKS) =====
  window.exportTextbooksPDF = function () {
    if (!selectedSchool || !selectedGrade) {
      showToast("Avval maktab va sinfni tanlang!", "error");
      return;
    }
    const subjects = SUBJECTS_BY_GRADE[selectedGrade] || [];
    
    showToast("Darsliklar avtomatik tarzda PDF formatida yuklanmoqda. Iltimos kuting...", "success");

    const { jsPDF } = window.jspdf;
    
    subjects.forEach((subject, index) => {
      setTimeout(() => {
        const doc = new jsPDF();
        
        doc.setFontSize(22);
        doc.text(`Maktab: ${selectedSchool.name}`, 14, 20);
        doc.setFontSize(16);
        doc.text(`Sinf: ${selectedGrade}-sinf`, 14, 30);
        doc.text(`Fan: ${subject}`, 14, 40);
        
        doc.setFontSize(12);
        doc.text("Ushbu hujjat elektron darslik nusxasi hisoblanadi.", 14, 60);
        doc.text("Mualliflik huquqi Netlib Ultra ta'lim portaliga tegishli emas.", 14, 70);
        
        doc.save(`${selectedGrade}_sinf_${subject.replace(/\\s+/g, '_')}_darsligi.pdf`);
      }, index * 1000); // 1 soniyalik kechikish bilan yuklash
    });
  };

  // ===== DTM LOGIC =====
  function initDTM() {
    DTM_TESTS.forEach(t => {
      const li = document.createElement('li');
      li.textContent = `${t.name} (Sana: ${t.date})`;
      dtmTestsList.appendChild(li);
    });
    
    const targetDate = new Date("2026-06-25T09:00:00").getTime();
    
    setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      
      if (distance < 0) {
        document.getElementById('countdown').innerHTML = "<h2>DTM Boshlandi!</h2>";
        return;
      }
      
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      document.getElementById('tmDays').textContent = String(days).padStart(2, '0');
      document.getElementById('tmHours').textContent = String(hours).padStart(2, '0');
      document.getElementById('tmMins').textContent = String(minutes).padStart(2, '0');
      document.getElementById('tmSecs').textContent = String(seconds).padStart(2, '0');
    }, 1000);
  }

  window.startDTM = function() {
    const firstName = document.getElementById('dtmFirstName').value.trim();
    const lastName = document.getElementById('dtmLastName').value.trim();
    const grade = document.getElementById('dtmGrade').value;
    
    if(!firstName || !lastName) {
      showToast("Iltimos, ism va familiyangizni kiriting!", "error");
      return;
    }
    
    document.getElementById('dtmSetupCard').classList.add('hidden');
    document.getElementById('dtmIframeContainer').classList.remove('hidden');
    
    // Iframe orqali ochish
    const url = 'https://dtm-train-1.vercel.app/?name=' + encodeURIComponent(firstName + ' ' + lastName) + '&grade=' + grade;
    document.getElementById('dtmIframe').src = url;
  };

  window.closeDTM = function() {
    document.getElementById('dtmIframe').src = "";
    document.getElementById('dtmIframeContainer').classList.add('hidden');
    document.getElementById('dtmSetupCard').classList.remove('hidden');
  };

  // ===== HOMEWORK LOGIC =====
  hwDaySelect.addEventListener('change', (e) => {
    const day = e.target.value;
    hwSubjectSelect.innerHTML = '<option value="">-- Fan tanlang --</option>';
    hwTextarea.value = '';
    hwTextarea.disabled = true;
    saveHwBtn.disabled = true;
    hwBadge.textContent = '...';

    if (!day || !selectedGrade) {
      if(!selectedGrade && day) {
        showToast("Uyga vazifani ko'rish uchun Asosiy bo'limdan avval sinfni tanlang!", "error");
        hwDaySelect.value = "";
      }
      hwSubjectSelect.disabled = true;
      return;
    }

    hwSubjectSelect.disabled = false;
    hwBadge.textContent = day;
    
    const schedule = SCHEDULE_BY_GRADE[selectedGrade] || {};
    const subjectsForDay = schedule[day] || [];
    
    if(subjectsForDay.length === 0) {
      hwSubjectSelect.innerHTML = '<option value="">Bu kunda dars yo`q</option>';
      hwSubjectSelect.disabled = true;
      return;
    }

    subjectsForDay.forEach(s => {
      const opt = document.createElement('option');
      opt.value = s;
      opt.textContent = s;
      hwSubjectSelect.appendChild(opt);
    });
  });

  hwSubjectSelect.addEventListener('change', (e) => {
    const subject = e.target.value;
    if(!subject) {
      hwTextarea.disabled = true;
      saveHwBtn.disabled = true;
      hwTextarea.value = '';
      return;
    }
    
    hwTextarea.disabled = false;
    saveHwBtn.disabled = false;
    
    const day = hwDaySelect.value;
    const key = `hw_${selectedGrade}_${day}_${subject}`;
    const saved = localStorage.getItem(key);
    hwTextarea.value = saved || '';
  });

  window.saveHomework = function() {
    const day = hwDaySelect.value;
    const subject = hwSubjectSelect.value;
    const text = hwTextarea.value;
    
    if(day && subject && selectedGrade) {
      const key = `hw_${selectedGrade}_${day}_${subject}`;
      localStorage.setItem(key, text);
      showToast(`${day} kungi ${subject} fani vazifasi saqlandi!`, "success");
    }
  };

  // ===== TOAST NOTIFICATIONS =====
  function showToast(msg, type='success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    if(type === 'error') {
      toast.style.borderColor = 'var(--danger)';
      toast.style.borderLeft = '4px solid var(--danger)';
    } else {
      toast.style.borderColor = 'var(--success)';
      toast.style.borderLeft = '4px solid var(--success)';
    }
    toast.textContent = msg;
    
    container.appendChild(toast);
    
    setTimeout(() => {
      toast.style.animation = 'fadeOut 0.3s ease-out forwards';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // Init
  initDTM();

})();
