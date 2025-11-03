// Admin login
const loginBtn = document.getElementById('loginBtn');
const adminCodeInput = document.getElementById('adminCode');
const settingsPanel = document.getElementById('settingsPanel');

loginBtn.addEventListener('click', () => {
  if(adminCodeInput.value === '2513'){
    settingsPanel.classList.remove('hidden');
    adminCodeInput.value = '';
    document.getElementById('adminLogin').classList.add('hidden');
    loadTextStyles();
    applyTextStyles();
  } else {
    alert('Wrong Admin Code!');
  }
});

// Save & Apply Styles
const saveBtn = document.getElementById('saveTextStyle');
saveBtn.addEventListener('click', () => {
  const styles = {
    nameColor: document.getElementById('nameColor').value,
    nameFontSize: document.getElementById('nameFontSize').value,
    emailColor: document.getElementById('emailColor').value,
    emailFontSize: document.getElementById('emailFontSize').value,
    phoneColor: document.getElementById('phoneColor').value,
    phoneFontSize: document.getElementById('phoneFontSize').value,
    notesColor: document.getElementById('notesColor').value,
    notesFontSize: document.getElementById('notesFontSize').value,
  };
  localStorage.setItem('employeeTextStyles', JSON.stringify(styles));
  applyTextStyles();
  alert('Styles saved!');
});

// Load saved styles
function loadTextStyles(){
  const styles = JSON.parse(localStorage.getItem('employeeTextStyles')) || {};
  document.getElementById('nameColor').value = styles.nameColor || '#000000';
  document.getElementById('nameFontSize').value = styles.nameFontSize || 16;
  document.getElementById('emailColor').value = styles.emailColor || '#333333';
  document.getElementById('emailFontSize').value = styles.emailFontSize || 14;
  document.getElementById('phoneColor').value = styles.phoneColor || '#333333';
  document.getElementById('phoneFontSize').value = styles.phoneFontSize || 14;
  document.getElementById('notesColor').value = styles.notesColor || '#666666';
  document.getElementById('notesFontSize').value = styles.notesFontSize || 14;
}

// Apply styles
function applyTextStyles(){
  const styles = JSON.parse(localStorage.getItem('employeeTextStyles')) || {};
  document.querySelectorAll('.employee-name').forEach(el => {
    el.style.color = styles.nameColor || '#000';
    el.style.fontSize = (styles.nameFontSize || 16) + 'px';
  });
  document.querySelectorAll('.employee-email').forEach(el => {
    el.style.color = styles.emailColor || '#333';
    el.style.fontSize = (styles.emailFontSize || 14) + 'px';
  });
  document.querySelectorAll('.employee-phone').forEach(el => {
    el.style.color = styles.phoneColor || '#333';
    el.style.fontSize = (styles.phoneFontSize || 14) + 'px';
  });
  document.querySelectorAll('.employee-notes').forEach(el => {
    el.style.color = styles.notesColor || '#666';
    el.style.fontSize = (styles.notesFontSize || 14) + 'px';
  });
}
