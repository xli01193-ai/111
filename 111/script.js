document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------------
  // 1. THEME SWITCHER (Light/Dark Mode)
  // -------------------------------------------------------------
  const htmlElement = document.documentElement;
  const themeToggleBtn = document.getElementById('themeToggleBtn');

  // Load saved theme or default to dark
  const savedTheme = localStorage.getItem('theme') || 'dark';
  htmlElement.setAttribute('data-theme', savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });

  // -------------------------------------------------------------
  // 2. FORM DOM REFERENCES
  // -------------------------------------------------------------
  const form = document.getElementById('registrationForm');
  const fullName = document.getElementById('fullName');
  const emailAddress = document.getElementById('emailAddress');
  const phoneNumber = document.getElementById('phoneNumber');
  const password = document.getElementById('password');
  const passwordToggle = document.getElementById('passwordToggle');
  const strengthBar = document.getElementById('strengthBar');
  const strengthText = document.getElementById('strengthText');
  const selectCourse = document.getElementById('selectCourse');
  const startDate = document.getElementById('startDate');
  const agreeTerms = document.getElementById('agreeTerms');

  // Set default min date for date picker to today
  const todayStr = new Date().toISOString().split('T')[0];
  startDate.setAttribute('min', todayStr);
  // Default to a week from now for a premium experience
  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 7);
  startDate.value = defaultDate.toISOString().split('T')[0];

  // -------------------------------------------------------------
  // 3. PASSWORD VISIBILITY TOGGLE & STRENGTH METER
  // -------------------------------------------------------------
  passwordToggle.addEventListener('click', () => {
    const isPassword = password.getAttribute('type') === 'password';
    password.setAttribute('type', isPassword ? 'text' : 'password');
    
    // Toggle FontAwesome icons
    const icon = passwordToggle.querySelector('i');
    if (isPassword) {
      icon.className = 'fa-regular fa-eye';
    } else {
      icon.className = 'fa-regular fa-eye-slash';
    }
  });

  password.addEventListener('input', () => {
    const val = password.value;
    let score = 0;
    
    if (val.length === 0) {
      strengthBar.style.width = '0%';
      strengthBar.style.backgroundColor = 'var(--error-color)';
      strengthText.textContent = '密碼強度：尚未輸入';
      return;
    }

    // Base checks
    if (val.length >= 8) score += 1;
    if (val.length >= 12) score += 1;
    
    // Character variations
    if (/[A-Z]/.test(val)) score += 1; // Uppercase
    if (/[a-z]/.test(val)) score += 1; // Lowercase
    if (/[0-9]/.test(val)) score += 1; // Number
    if (/[^A-Za-z0-9]/.test(val)) score += 1; // Special character

    // Color/Width mapping
    let width = '0%';
    let color = 'var(--error-color)';
    let desc = '弱 (請填寫更長或更複雜的密碼)';

    if (score <= 2) {
      width = '25%';
      color = 'var(--error-color)';
      desc = '弱 (建議混合大小寫字母或數字)';
    } else if (score <= 4) {
      width = '60%';
      color = '#f59e0b'; // Amber 500
      desc = '中等 (密碼安全性尚可)';
    } else {
      width = '100%';
      color = 'var(--success-color)';
      desc = '高強度 (極佳的密碼防護)';
    }

    strengthBar.style.width = width;
    strengthBar.style.backgroundColor = color;
    strengthText.textContent = `密碼強度：${desc}`;
    
    // Realtime visual validator integration
    if (val.length >= 8) {
      setSuccess(password.closest('.form-group'));
    } else {
      setError(password.closest('.form-group'), '密碼長度必須至少為 8 個字元');
    }
  });

  // -------------------------------------------------------------
  // 4. INLINE FIELD REALTIME VALIDATION RULES
  // -------------------------------------------------------------
  function setError(groupElement, message) {
    groupElement.classList.add('has-error');
    groupElement.classList.remove('has-success');
    const errorEl = groupElement.querySelector('.error-msg');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.style.display = 'flex';
    }
  }

  function setSuccess(groupElement) {
    groupElement.classList.remove('has-error');
    groupElement.classList.add('has-success');
    const errorEl = groupElement.querySelector('.error-msg');
    if (errorEl) {
      errorEl.style.display = 'none';
    }
  }

  function clearValidationState(groupElement) {
    groupElement.classList.remove('has-error');
    groupElement.classList.remove('has-success');
    const errorEl = groupElement.querySelector('.error-msg');
    if (errorEl) {
      errorEl.style.display = 'none';
    }
  }

  // Full Name Validator
  fullName.addEventListener('input', () => {
    const val = fullName.value.trim();
    if (val.length > 0) {
      setSuccess(fullName.closest('.form-group'));
    } else {
      setError(fullName.closest('.form-group'), '姓名為必填欄位');
    }
  });

  // Email Format Validator
  emailAddress.addEventListener('input', () => {
    const val = emailAddress.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (val.length === 0) {
      setError(emailAddress.closest('.form-group'), '電子郵件為必填欄位');
    } else if (!emailRegex.test(val)) {
      setError(emailAddress.closest('.form-group'), '請輸入正確格式的 Email');
    } else {
      setSuccess(emailAddress.closest('.form-group'));
    }
  });

  // Taiwan Phone Format Validator (10 numbers e.g. 0912345678 or generic international)
  phoneNumber.addEventListener('input', () => {
    const val = phoneNumber.value.trim();
    // Validates 09xxxxxxxx formats
    const phoneRegex = /^09\d{8}$/;
    
    if (val.length === 0) {
      setError(phoneNumber.closest('.form-group'), '聯絡電話為必填欄位');
    } else if (!phoneRegex.test(val)) {
      setError(phoneNumber.closest('.form-group'), '請輸入正確的台灣手機號碼 (10碼，例如 0912345678)');
    } else {
      setSuccess(phoneNumber.closest('.form-group'));
    }
  });

  // Course dropdown choice
  selectCourse.addEventListener('change', () => {
    if (selectCourse.value) {
      setSuccess(selectCourse.closest('.form-group'));
    }
  });

  // Terms and conditions
  agreeTerms.addEventListener('change', () => {
    if (agreeTerms.checked) {
      setSuccess(agreeTerms.closest('.form-group'));
    } else {
      setError(agreeTerms.closest('.form-group'), '您必須同意條款才能送出表單');
    }
  });

  // -------------------------------------------------------------
  // 5. ADVANCED DRAG AND DROP FILE UPLOADER
  // -------------------------------------------------------------
  const fileUploadZone = document.getElementById('fileUploadZone');
  const fileInput = document.getElementById('fileInput');
  const selectedFileInfo = document.getElementById('selectedFileInfo');
  const fileNameText = document.getElementById('fileNameText');
  const fileSizeText = document.getElementById('fileSizeText');
  const fileTypeIcon = document.getElementById('fileTypeIcon');
  const removeFileBtn = document.getElementById('removeFileBtn');
  
  let uploadedFile = null;

  // File type and icon matching helper
  function getFileIconClass(fileName) {
    const ext = fileName.split('.').pop().toLowerCase();
    switch (ext) {
      case 'pdf': return 'fa-regular fa-file-pdf';
      case 'doc':
      case 'docx': return 'fa-regular fa-file-word';
      case 'png':
      case 'jpg':
      case 'jpeg': return 'fa-regular fa-file-image';
      default: return 'fa-regular fa-file';
    }
  }

  // Visual highlights on dragging over the zone
  ['dragenter', 'dragover'].forEach(eventName => {
    fileUploadZone.addEventListener(eventName, (e) => {
      e.preventDefault();
      fileUploadZone.classList.add('dragover');
    }, false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    fileUploadZone.addEventListener(eventName, (e) => {
      e.preventDefault();
      fileUploadZone.classList.remove('dragover');
    }, false);
  });

  // Drop File action
  fileUploadZone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;
    handleFiles(files);
  });

  // Click on zone to open system file dialogue
  fileUploadZone.addEventListener('click', (e) => {
    // Only trigger if click wasn't on the remove file button
    if (!e.target.closest('#removeFileBtn') && !e.target.closest('#selectedFileInfo')) {
      fileInput.click();
    }
  });

  // Native input change event
  fileInput.addEventListener('change', () => {
    handleFiles(fileInput.files);
  });

  // Common file handler
  function handleFiles(files) {
    if (files.length === 0) return;
    
    const file = files[0];
    const maxSize = 5 * 1024 * 1024; // 5MB

    // Check size
    if (file.size > maxSize) {
      alert('檔案容量超過上限！請上傳小於 5MB 的檔案。');
      return;
    }

    uploadedFile = file;
    
    // Display file stats
    fileNameText.textContent = file.name;
    const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
    fileSizeText.textContent = `(${sizeInMB} MB)`;
    fileTypeIcon.className = `${getFileIconClass(file.name)} file-type-icon`;
    
    // Show File Dashboard layout and styling adjustment
    selectedFileInfo.style.display = 'flex';
    fileUploadZone.querySelector('.upload-icon').style.display = 'none';
    fileUploadZone.querySelector('.upload-text').style.display = 'none';
    fileUploadZone.querySelector('.upload-subtext').style.display = 'none';
  }

  // Remove File action
  removeFileBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Stop click from propagating to fileUploadZone click trigger
    resetFileUploader();
  });

  function resetFileUploader() {
    uploadedFile = null;
    fileInput.value = '';
    selectedFileInfo.style.display = 'none';
    fileUploadZone.querySelector('.upload-icon').style.display = 'flex';
    fileUploadZone.querySelector('.upload-text').style.display = 'block';
    fileUploadZone.querySelector('.upload-subtext').style.display = 'block';
  }

  // -------------------------------------------------------------
  // 6. CUSTOM SUCCESS MODAL INTERACTIONS
  // -------------------------------------------------------------
  const successModal = document.getElementById('successModal');
  const modalCloseX = document.getElementById('modalCloseX');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  
  // Modal Fields elements
  const summaryName = document.getElementById('summaryName');
  const summaryEmail = document.getElementById('summaryEmail');
  const summaryPhone = document.getElementById('summaryPhone');
  const summaryGender = document.getElementById('summaryGender');
  const summaryCourse = document.getElementById('summaryCourse');
  const summaryStartDate = document.getElementById('summaryStartDate');
  const summaryInterests = document.getElementById('summaryInterests');
  const summaryFileName = document.getElementById('summaryFileName');

  function openModal(data) {
    // Fill text properties
    summaryName.textContent = data.name;
    summaryEmail.textContent = data.email;
    summaryPhone.textContent = data.phone;
    summaryGender.textContent = data.gender;
    summaryCourse.textContent = data.course;
    summaryStartDate.textContent = data.startDate;
    summaryInterests.textContent = data.interests || '無特別勾選';
    summaryFileName.textContent = data.fileName ? `已上傳 (${data.fileName})` : '未上傳資料';

    // Show modal overlay
    successModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock background scrolling
  }

  function closeModal() {
    successModal.classList.remove('active');
    document.body.style.overflow = ''; // Unlock scrolling
    
    // Reset Form completely after modal closes
    form.reset();
    resetFileUploader();
    
    // Clean all validation success/error visual wrappers
    document.querySelectorAll('.form-group').forEach(group => {
      clearValidationState(group);
    });
    
    // Reset Password meter UI
    strengthBar.style.width = '0%';
    strengthText.textContent = '密碼強度：尚未輸入';
  }

  modalCloseX.addEventListener('click', closeModal);
  modalCloseBtn.addEventListener('click', closeModal);
  
  // Close Modal on overlay background clicks
  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      closeModal();
    }
  });

  // -------------------------------------------------------------
  // 7. FORM SUBMISSION INTERCEPTER
  // -------------------------------------------------------------
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Trigger full checks
    let isValid = true;
    let firstInvalidField = null;

    // 1. Full name checking
    const nameVal = fullName.value.trim();
    if (nameVal.length === 0) {
      setError(fullName.closest('.form-group'), '姓名為必填欄位');
      isValid = false;
      if (!firstInvalidField) firstInvalidField = fullName;
    } else {
      setSuccess(fullName.closest('.form-group'));
    }

    // 2. Email checking
    const emailVal = emailAddress.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailVal.length === 0) {
      setError(emailAddress.closest('.form-group'), '電子郵件為必填欄位');
      isValid = false;
      if (!firstInvalidField) firstInvalidField = emailAddress;
    } else if (!emailRegex.test(emailVal)) {
      setError(emailAddress.closest('.form-group'), '請輸入正確格式的 Email');
      isValid = false;
      if (!firstInvalidField) firstInvalidField = emailAddress;
    } else {
      setSuccess(emailAddress.closest('.form-group'));
    }

    // 3. Phone checking
    const phoneVal = phoneNumber.value.trim();
    const phoneRegex = /^09\d{8}$/;
    if (phoneVal.length === 0) {
      setError(phoneNumber.closest('.form-group'), '聯絡電話為必填欄位');
      isValid = false;
      if (!firstInvalidField) firstInvalidField = phoneNumber;
    } else if (!phoneRegex.test(phoneVal)) {
      setError(phoneNumber.closest('.form-group'), '請輸入正確的台灣手機號碼 (10碼，例如 0912345678)');
      isValid = false;
      if (!firstInvalidField) firstInvalidField = phoneNumber;
    } else {
      setSuccess(phoneNumber.closest('.form-group'));
    }

    // 4. Course Select checking
    if (!selectCourse.value) {
      setError(selectCourse.closest('.form-group'), '請選擇一門主流科技課程');
      isValid = false;
      if (!firstInvalidField) firstInvalidField = selectCourse;
    } else {
      setSuccess(selectCourse.closest('.form-group'));
    }

    // 5. Password checking (min length)
    const passwordVal = password.value;
    if (passwordVal.length < 8) {
      setError(password.closest('.form-group'), '密碼長度必須至少為 8 個字元');
      isValid = false;
      if (!firstInvalidField) firstInvalidField = password;
    } else {
      setSuccess(password.closest('.form-group'));
    }

    // 6. Agreement Terms check
    if (!agreeTerms.checked) {
      setError(agreeTerms.closest('.form-group'), '您必須同意服務條款與隱私權保護政策才能送出');
      isValid = false;
      if (!firstInvalidField) firstInvalidField = agreeTerms;
    } else {
      setSuccess(agreeTerms.closest('.form-group'));
    }

    // Process Invalid or Compile Valid receipt
    if (!isValid) {
      // Scroll to the first invalid field with an elegant block centering
      if (firstInvalidField) {
        firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstInvalidField.focus();
      }
      return;
    }

    // Gather Form Values
    const selectedGender = form.querySelector('input[name="gender"]:checked').value;
    
    // Checked interests
    const interestElements = form.querySelectorAll('input[name="interests"]:checked');
    const selectedInterests = Array.from(interestElements).map(el => el.value).join('、');

    // Selected Course text formatting (strip emoji prefix for cleaner receipt)
    let courseText = selectCourse.options[selectCourse.selectedIndex].text;
    courseText = courseText.replace(/[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD00-\uDFFF]/g, '').trim();

    const dataReceipt = {
      name: nameVal,
      email: emailVal,
      phone: phoneVal,
      gender: selectedGender,
      course: courseText,
      startDate: startDate.value,
      interests: selectedInterests,
      fileName: uploadedFile ? uploadedFile.name : null
    };

    // Open Success Modal dashboard!
    openModal(dataReceipt);
  });

});
