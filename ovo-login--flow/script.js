(function(){
  "use strict";

  var screens = {
    splash: document.getElementById('screen-splash'),
    login: document.getElementById('screen-login'),
    otp: document.getElementById('screen-otp')
  };

  function showScreen(name){
    Object.keys(screens).forEach(function(k){
      screens[k].classList.toggle('active', k === name);
    });
  }

  // ---------- Screen 1: Splash ----------
  document.getElementById('btn-lanjutkan-splash').addEventListener('click', function(){
    showScreen('login');
  });

  // ---------- Screen 2: Masuk atau Daftar ----------
  var phoneField   = document.getElementById('phone-field');
  var phoneInput   = document.getElementById('phone-input');
  var clearBtn     = document.getElementById('btn-clear-phone');
  var continueBtn  = document.getElementById('btn-lanjutkan-login');
  var sheetBackdrop = document.getElementById('sheet-backdrop');
  var sheetPhone   = document.getElementById('sheet-phone');
  var otpPhoneDisplay = document.getElementById('otp-phone-display');

  function syncPhoneState(){
    var val = phoneInput.value.replace(/\D/g, '');
    phoneField.classList.toggle('has-value', val.length > 0);
    continueBtn.disabled = val.length < 8;
  }

  phoneInput.addEventListener('input', function(){
    phoneInput.value = phoneInput.value.replace(/\D/g, '');
    syncPhoneState();
  });

  clearBtn.addEventListener('click', function(){
    phoneInput.value = '';
    syncPhoneState();
    phoneInput.focus();
  });

  document.getElementById('btn-back-login').addEventListener('click', function(){
    showScreen('splash');
  });

  continueBtn.addEventListener('click', function(){
    if (continueBtn.disabled) return;
    var full = '+62' + phoneInput.value;
    sheetPhone.textContent = full;
    otpPhoneDisplay.textContent = full;
    sheetBackdrop.classList.add('active');
  });

  // Tap outside the sheet closes it
  sheetBackdrop.addEventListener('click', function(e){
    if (e.target === sheetBackdrop) sheetBackdrop.classList.remove('active');
  });

  // ---------- Screen 3: Bottom sheet actions ----------
  document.getElementById('btn-kirim-whatsapp').addEventListener('click', function(){
    sheetBackdrop.classList.remove('active');
    goToOtp();
  });
  document.getElementById('link-kirim-sms').addEventListener('click', function(e){
    e.preventDefault();
    sheetBackdrop.classList.remove('active');
    goToOtp();
  });

  function goToOtp(){
    showScreen('otp');
    resetOtp();
    startResendTimer();
  }

  // ---------- Screen 4: OTP verification ----------
  var otpBoxes = Array.prototype.slice.call(document.querySelectorAll('.otp-box'));
  var otpRealInput = document.getElementById('otp-real-input');
  var otpTimerEl = document.getElementById('otp-timer');
  var otpResendEl = document.getElementById('otp-resend');
  var resendInterval = null;

  function renderOtp(){
    var val = otpRealInput.value;
    otpBoxes.forEach(function(box, i){
      box.innerHTML = '';
      box.classList.remove('active');
      if (val[i]) {
        box.textContent = val[i];
      } else if (i === val.length) {
        box.classList.add('active');
        var caret = document.createElement('span');
        caret.className = 'caret';
        box.appendChild(caret);
      }
    });
    if (val.length === 4) {
      // auto "verify" simulation: brief flash then back to start for demo purposes
      setTimeout(function(){ /* frontend-only: no further reference screen */ }, 150);
    }
  }

  otpRealInput.addEventListener('input', function(){
    otpRealInput.value = otpRealInput.value.replace(/\D/g, '').slice(0, 4);
    renderOtp();
  });

  otpBoxes.forEach(function(box){
    box.addEventListener('click', function(){ otpRealInput.focus(); });
  });

  function resetOtp(){
    otpRealInput.value = '';
    renderOtp();
    setTimeout(function(){ otpRealInput.focus(); }, 50);
  }

  function startResendTimer(){
    var seconds = 58;
    otpTimerEl.textContent = seconds;
    otpResendEl.innerHTML = 'Belum dapet kode? Kirim ulang dalam <b id="otp-timer">' + seconds + '</b> detik.';
    otpTimerEl = document.getElementById('otp-timer');
    if (resendInterval) clearInterval(resendInterval);
    resendInterval = setInterval(function(){
      seconds -= 1;
      if (seconds <= 0) {
        clearInterval(resendInterval);
        otpResendEl.innerHTML = 'Belum dapet kode? <a href="#" id="resend-link">Kirim ulang</a>';
        document.getElementById('resend-link').addEventListener('click', function(e){
          e.preventDefault();
          startResendTimer();
        });
      } else {
        document.getElementById('otp-timer').textContent = seconds;
      }
    }, 1000);
  }

  document.getElementById('btn-back-otp').addEventListener('click', function(){
    if (resendInterval) clearInterval(resendInterval);
    showScreen('login');
  });

})();
