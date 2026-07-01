import * as controlers from "./controlers.js";

let clickTimer = null;

document.addEventListener("click", function (e) {
  // اگر این کلیک دوم است (یعنی دابل‌کلیک در حال رخ دادن)
  if (e.detail === 2) {
    // کاری نکن، اجازه بده dblclick کارش را بکند
    return;
  }

  // ===== کلیک اول =====
  const getParentFolderBtn = e.target.closest("#getParentFolder");
  const creatNewFolderBTN = e.target.closest("#creatNewFolderBTN");
  const folderInView = e.target.closest(".folder");
  const breadcrumb_span = e.target.closest(".breadcrumb_span");

  if (e.detail == 1) {
    if (folderInView) {
      if (!e.ctrlKey) controlers.clearSelected();
      controlers.handleSelect(folderInView.id.split("_")[1]);
    }
    if (getParentFolderBtn) controlers.getParentFolder();
    if (creatNewFolderBTN) controlers.createNewFolder();
  }

  // پاک کردن تایمر قبلی
  if (clickTimer) {
    clearTimeout(clickTimer);
    clickTimer = null;
  }
});

document.addEventListener("dblclick", function (e) {
  // پاک کردن تایمر
  if (clickTimer) {
    clearTimeout(clickTimer);
    clickTimer = null;
  }
  const getParentFolderBtn = e.target.closest("#getParentFolder");
  const folderInView = e.target.closest(".folder");
  if (folderInView) controlers.openFolder(folderInView.id.split("_")[1]);
});


// document.addEventListener("click",(e)=>{

// })
// document.addEventListener("click",(e)=>{

// })
// document.addEventListener("click",(e)=>{

// })
