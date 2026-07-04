import showModal from "./modal.js";
import * as repository from "./state.js";
import * as render from "./ui.js";
import * as services from "./services.js";
import { translateErrors } from "./utils.js";
export function openFolder(folderId) {
  if (folderId && repository.isFolder(folderId)) {
    repository.changeCurrentFolderId(folderId);
  } else {
    repository.changeCurrentFolderId(repository.getRootId());
  }
  clearSelected();
  setTimeout(() => {
    render.renderItemCount();
    render.renderCountItemSelected();
    render.renderNavOprationBTNs();
    render.renderBreadcrumb();
    render.renderCardView();
    render.renderLeftTree();
    render.renderNavigationBTN();
  }, 20);
}
export function getParentFolder() {
  const parentFolderId = repository.getItemParentId(
    repository.getCurrentFolderId(),
  );
  if (parentFolderId) {
    repository.changeCurrentFolderId(parentFolderId);
    clearSelected();
    setTimeout(() => {
      render.renderItemCount();
      render.renderCountItemSelected();
      render.renderBreadcrumb();
      render.renderCardView();
      render.renderLeftTree();
      render.renderNavigationBTN();
    }, 20);
  }
}
export async function createNewFolder() {
  const currentFolderId = repository.getCurrentFolderId();
  let response;
  const title = await showModal({
    title: "یک نام برای پوشه جدید انتخاب کنید",
    placeholder: "نام پوشه...",
    defaultValue: "new-folder",
  });
  if (title) response = services.createFolder(currentFolderId, title);
  if (response?.ok) {
    clearSelected();
    saveData(repository.getAllData());
    setTimeout(() => {
      render.renderNavOprationBTNs();
      render.renderCountItemSelected();
      render.renderCardView();
      render.renderLeftTree();
    }, 20);
  } else {
    render.showToast(translateErrors(response.error));
  }
}
export function clearSelected() {
  repository.clearSelectedItems();
  render.renderCountItemSelected();
}

export function handleSelect(itemId) {
  if (itemId) {
    const selected = repository.getSelectedItemsId();
    if (selected.has(itemId)) {
      repository.removeSelectedItem(itemId);
    } else {
      repository.addSelectedItem(itemId);
    }
  } else {
    clearSelected();
  }
  render.renderCardView();
  render.renderNavOprationBTNs();
  render.renderCountItemSelected();
}
export function toggleExpandTree(folderId) {
  const expanedIds = repository.getExpanedFolderIds();
  if (expanedIds.has(folderId)) {
    repository.removeExpandedFolder(folderId);
  } else {
    repository.addExpandedFolder(folderId);
    setTimeout(() => {
      render.renderLeftTree();
    }, 20);
  }
}
export function handleRename() {
  repository.getSelectedItemsId().forEach(async (itemId) => {
    let response;
    const title = await showModal({
      title: "تغییر نام ",
      placeholder: "نام جدید انتخاب کنید",
      defaultValue: repository.getItemName(itemId),
    });
    if (title) response = services.renameItem(itemId, title);
    if (response?.ok) {
      console.log("rename item is successfully");
      saveData(repository.getAllData());

      setTimeout(() => {
        render.renderNavOprationBTNs();
        render.renderBreadcrumb();
        render.renderCardView();
        render.renderLeftTree();
        render.renderNavigationBTN();
      }, 20);
    } else {
      render.showToast(translateErrors(response.error));
    }
  });
}
export async function handleDelete() {
  repository.getSelectedItemsId().forEach(async (itemId) => {
    let response;
    const title = await showModal({
      title: "مطمعنی میخای پاک بشن؟",
      placeholder: "برای حذف  بنویسید delete",
      defaultValue: "delete",
    });
    if (title == "delete") {
      response = services.deleteItem(itemId);
    }
    if (response?.ok) {
      saveData(repository.getAllData());
      setTimeout(() => {
        render.renderNavOprationBTNs();
        render.renderCountItemSelected();
        render.renderCardView();
        render.renderLeftTree();
      }, 20);
    } else {
      render.showToast(translateErrors(response.error));
    }
  });
}
export function handleSearsh() {}
export function handleCopy() {}
export function handleCut() {}
export function handlePaste() {}
