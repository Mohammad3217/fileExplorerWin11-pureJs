import * as repository from "./state.js";
function createFolder(currentFolderId, folderName) {
  if (typeof currentFolderId != "string" || typeof folderName != "string")
    return { ok: false, error: "INVALID_ARGIUMENTS" };
  if (!folderName?.trim()) return { ok: false, error: "EMPTY_FOLDERNAME" };
  const targetFolder = repository.getItem(currentFolderId);
  if (!targetFolder || !repository.isFolder(currentFolderId))
    return { ok: false, error: "NOT_FOLDDER" };
  if (repository.hasChildName(currentFolderId, folderName))
    return { ok: false, error: "ALRADY_EXIST" };
  const folderId = repository.addItem(null, currentFolderId, folderName);
  repository.addChild(currentFolderId, folderId);
  return { ok: true, id: folderId };
}
function moveItem(targetFolderId, itemId) {
  if (typeof targetFolderId != "string" || typeof itemId != "string")
    return { ok: false, error: "INVALID_ARGIUMENTS" };
  if (!repository.getItem(targetFolderId) || !repository.getItem(itemId))
    return { ok: false, error: "INVALID_ID" };
  if (!repository.isFolder(targetFolderId))
    return { ok: false, error: "NOT_FOLDDER" };
  if (targetFolderId === itemId) return { ok: false, error: "INVALID_TARGET" };
  if (repository.hasChildName(targetFolderId, repository.getItemName(itemId)))
    return { ok: false, error: "ALRADY_EXIST" };
  if (repository.isDescendant(targetFolderId, itemId))
    return { ok: false, error: "MAKE_LOOP" };
  repository.removeChild(repository.getItemParentId(itemId), itemId);
  repository.addChild(targetFolderId, itemId);
  repository.updateParent(itemId, targetFolderId);
  return { ok: true };
}
function renameItem(itemId, newName) {
  if (typeof newName != "string" || typeof itemId != "string")
    return { ok: false, error: "INVALID_ARGIUMENTS" };
  if (repository.hasChildName(repository.getItemParentId(itemId), newName))
    return { ok: false, error: "ALRADY_EXIST" };
  repository.renameItem(itemId, newName);
  return { ok: true };
}
function deleteItem(itemId) {
  if (typeof itemId != "string")
    return { ok: false, error: "INVALID_ARGIUMENTS" };
  if (repository.getRootId() == itemId)
    return { ok: false, error: "ACCESS_DENIE" };
  if (repository.getChildren(itemId)?.length) {
    repository.removeChild(repository.getItemParentId(itemId), itemId);
    repository.recerciveRemoveItem(itemId);
  } else {
    repository.removeChild(repository.getItemParentId(itemId), itemId);
    repository.removeItem(itemId);
  }
}
function copyItem() {}
function pasteItems() {}
function search() {}
