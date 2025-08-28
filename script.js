// active nav highlighting
(function(){
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar .nav-link").forEach(a=>{
    const href = a.getAttribute("href");
    if(href === path) a.classList.add("active");
  });
})();

// reservation form handler (shows modal and stores a temp record)
(function(){
  const form = document.getElementById("reservationForm");
  if(!form) return;

  const successModal = new bootstrap.Modal(document.getElementById("resvSuccessModal"));

  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    // naive validation fallback (Bootstrap handles HTML5 validity)
    if(!form.checkValidity()){
      form.reportValidity();
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    // store lightweight confirmation
    const reservations = JSON.parse(localStorage.getItem("reservations")||"[]");
    reservations.push({...data, createdAt: new Date().toISOString()});
    localStorage.setItem("reservations", JSON.stringify(reservations));

    // reset & show modal
    form.reset();
    successModal.show();
  });
})();

// feedback form handler
(function(){
  const form = document.getElementById("feedbackForm");
  if(!form) return;
  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    if(!form.checkValidity()){
      form.reportValidity();
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    const feedback = JSON.parse(localStorage.getItem("feedback")||"[]");
    feedback.push({...data, submittedAt: new Date().toISOString()});
    localStorage.setItem("feedback", JSON.stringify(feedback));
    // quick toast
    const toastEl = document.getElementById('fbToast');
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
    form.reset();
  });
})();
