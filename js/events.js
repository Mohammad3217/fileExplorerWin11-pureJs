import * as controlers from "./controlers.js";
import * as repository from "./state.js";

document.addEventListener("click", (e) => {
  e.stopPropagation();
  // اگر این کلیک دوم است (یعنی دابل‌کلیک در حال رخ دادن)
  if (e.detail === 2) {
    // کاری نکن، اجازه بده dblclick کارش را بکند
    return;
  }
  if (e.detail == 1) {
    // ===== کلیک اول =====
    const getParentFolderBtn = e.target.closest("#getParentFolder");
    const creatNewFolderBTN = e.target.closest("#creatNewFolderBTN");
    const folderInView = e.target.closest(".folder");
    const treeHeaderWrapper = e.target.closest(".tree-header:has(.tree-arrow)");
    const treeItem = e.target.closest(".tree-header:not(.tree-arrow)");
    const breadcrumb_span = e.target.closest(".breadcrumb_span");
    const renameBTN = e.target.closest("#renameBTN");
    const removeBTN = e.target.closest("#removeBTN");
    const copyBTN = e.target.closest("#copyBTN");
    const cutBTN = e.target.closest("#cutBTN");

    if (folderInView) {
      if (!e.ctrlKey) controlers.clearSelected();
      controlers.handleSelect(folderInView.id.split("_")[1]);
    }
    if (!folderInView && !renameBTN && !removeBTN && !cutBTN && !copyBTN)
      controlers.handleSelect();
    if (getParentFolderBtn) controlers.getParentFolder();
    if (creatNewFolderBTN) controlers.createNewFolder();
    if (treeHeaderWrapper) {
      const id = treeHeaderWrapper.parentElement.firstChild.id.split("_")[1];
      if (id) controlers.toggleExpandTree(id);
    }
    if (treeItem) {
      const id = treeItem.parentElement.firstChild.id.split("_")[1];
      if (id) controlers.openFolder(id);
    }
    if (breadcrumb_span)
      controlers.openFolder(breadcrumb_span.id.split("_")[1]);
    if (renameBTN) controlers.handleRename();
    if (removeBTN) controlers.handleDelete();
    if (copyBTN) controlers.handleCopyBTN();
    if (cutBTN) controlers.handleCutBTN();
  }
});

document.addEventListener("dblclick", (e) => {
  const getParentFolderBtn = e.target.closest("#getParentFolder");
  const folderInView = e.target.closest(".folder");
  if (folderInView) controlers.openFolder(folderInView.id.split("_")[1]);
});
const searchBox = document.getElementById("searchBox");
let searchDebunce;
searchBox.addEventListener("input", (e) => {
  clearTimeout(searchDebunce);
  searchDebunce = setTimeout(() => {
    controlers.handleSearsh(e.target.value);
  }, 800);
});
const mainView = document.getElementById("mainView");

// document.addEventListener("click",(e)=>{

// })
// در فایل اصلی پروژه (مثلاً main.js یا app.js)
import "./contextMenu.js";
import "./contextMenuEvents.js";
import "./contextMenuActions.js";

// گوش دادن به رویدادهای منو (اختیاری)
document.addEventListener("DOMContentLoaded", function () {
  const menu = document.querySelector(".context-menu");

  if (menu) {
    menu.addEventListener("menuaction", function (e) {
      const { action, target } = e.detail;
      // انجام کارهای مورد نظر
    });
  }
});

document.addEventListener("dragstart", (e) => {
  const folderInView = e.target.closest(".folder");

  controlers.handleDrag(folderInView.id.split("_")[1]);
  e.dataTransfer.setData(
    "text/plain",
    JSON.stringify([...repository.getItemIdisToCopy()]),
  );
});
document.addEventListener("dragover", (e) => {
  e.preventDefault();
  const folderInView = e.target.closest(".folder");
  if (folderInView) {
    folderInView.classList.add("ondrag");
  }
});
document.addEventListener("dragleave", (e) => {
  const folderInView = e.target.closest(".folder");
  if (folderInView) {
    folderInView.classList.remove("ondrag");
  }
});
document.addEventListener("drop", (e) => {
  e.preventDefault();
  const folderInView = e.target.closest(".folder");
  const data = JSON.parse(e.dataTransfer.getData("text/plain"));

  if (data && folderInView) {
    data.forEach((itemId) => {
      controlers.handleDrop(folderInView.id.split("_")[1]);
    });
  }
});
