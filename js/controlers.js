import showModal from "./modal.js";
import * as repository from "./state.js";
import * as render from "./ui.js";
import * as services from "./services.js";
import { translateErrors, sanitizeInput } from "./utils.js";
export function openFolder(folderId) {
  if (folderId && repository.isFolder(folderId)) {
    repository.changeCurrentFolderId(folderId);
  } else {
    repository.changeCurrentFolderId(repository.getRootId());
  }
  clearSelected();
  render.renderAllView();
}
export function getParentFolder() {
  const parentFolderId = repository.getItemParentId(
    repository.getCurrentFolderId(),
  );
  if (parentFolderId) {
    repository.changeCurrentFolderId(parentFolderId);
    clearSelected();
    render.renderAllView();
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
    render.renderNavigationView();
  }
  if (response?.error) {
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
  render.renderSelectView();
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

      render.renderMainViwe();
    } else {
      render.showToast(translateErrors(response.error));
    }
  });
}
export async function handleDelete() {
  const title = await showModal({
    title: "حذف موارد انتخاب شده!",
    placeholder: "برای حذف  بنویسید delete",
    defaultValue: "delete",
  });
  if (title == "delete") {
    repository.getSelectedItemsId().forEach(async (itemId) => {
      let response;

      response = services.deleteItem(itemId);

      if (response?.ok) {
        saveData(repository.getAllData());
        render.renderAllView();
      }
      if (response.error) {
        render.showToast(translateErrors(response.error));
      }
    });
  }
}

export function handleSearsh(input) {
  const searchText = sanitizeInput(input.toString()).trim();
  services.search(searchText);
  render.renderMainViwe();
}

export function handleCopy() {
  repository.clearItemIdisToCopy();
  repository.changeTypeToMove(false);
  repository.getSelectedItemsId().forEach((itemId) => {
    repository.addItemIdisToCopy(itemId);
  });
}
export function handleCut() {
  repository.clearItemIdisToCopy();
  repository.changeTypeToMove(true);
  repository.getSelectedItemsId().forEach((itemId) => {
    repository.addItemIdisToCopy(itemId);
  });
}
export function handleCutBTN() {
  handleCut();
  render.renderAllView();
}
export function handleCopyBTN() {
  handleCopy();
  render.renderMainViwe();
}
export function handlePaste(targetFolderId) {
  const items = repository.getItemIdisToCopy();
  let response;
  if (items.size > 0) {
    if (repository.getTypeToMove() == "cut") {
      items.forEach((itemId) => {
        response = services.moveItem(targetFolderId, itemId);
      });
    } else {
      items.forEach((itemId) => {
        response = services.copyItem(targetFolderId, itemId);
      });
    }
    if (response?.ok) {
      saveData(repository.getAllData());
      repository.clearItemIdisToCopy();
      render.renderAllView();
    }
    if (response?.error) {
      render.showToast(translateErrors(response.error));
    }
  } else {
    render.showToast(translateErrors("NON_ITEMS"));
  }
}
export function handleDrag(itemId) {
  repository.clearItemIdisToCopy();
  handleCut();
  repository.addItemIdisToCopy(itemId);
}
export function handleDrop(folderId) {
  handlePaste(folderId);
}
