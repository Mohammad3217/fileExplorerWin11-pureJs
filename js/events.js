import * as controlers from "./controlers.js";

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

    if (folderInView) {
      if (!e.ctrlKey) controlers.clearSelected();
      controlers.handleSelect(folderInView.id.split("_")[1]);
    }
    if (!folderInView && (!renameBTN && !removeBTN)) controlers.handleSelect();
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
  }
});

document.addEventListener("dblclick", (e) => {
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
