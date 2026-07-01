import * as repository from "./state.js";
import * as render from "./ui.js";
export function openFolder(folderId) {
  if (repository.isFolder(folderId)) {
    repository.changeCurrentFolderId(folderId);
  }
  clearSelected();
  setTimeout(() => {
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
      render.renderBreadcrumb();
      render.renderCardView();
      render.renderLeftTree();
      render.renderNavigationBTN();
    }, 20);
  }
}
export function createNewFolder() {
  const currentFolderId = repository.getCurrentFolderId();
  console.log(currentFolderId);
}
export function clearSelected() {
  repository.clearSelectedItems();
}

export function handleSelect(itemId) {
  const selected = repository.getSelectedItemsId();
  if (selected.has(itemId)) {
    repository.removeSelectedItem(itemId);
  } else {
    repository.addSelectedItem(itemId);
  }

  render.renderCardView();
}
