import * as repository from "./state.js";
export function createFolder(currentFolderId, folderName) {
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
export function moveItem(targetFolderId, itemId) {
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
export function renameItem(itemId, newName) {
  if (typeof newName != "string" || typeof itemId != "string")
    return { ok: false, error: "INVALID_ARGIUMENTS" };
  if (repository.hasChildName(repository.getItemParentId(itemId), newName))
    return { ok: false, error: "ALRADY_EXIST" };
  repository.renameItem(itemId, newName);
  return { ok: true };
}
export function deleteItem(itemId) {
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
  return { ok: true };
}
export function copyItem(targetFolderId, itemId) {
  if (typeof targetFolderId != "string" || typeof itemId != "string")
    return { ok: false, error: "INVALID_ARGIUMENTS" };
  if (!repository.getItem(targetFolderId) || !repository.getItem(itemId))
    return { ok: false, error: "INVALID_ID" };
  if (!repository.isFolder(targetFolderId))
    return { ok: false, error: "NOT_FOLDDER" };
  if (targetFolderId === itemId) return { ok: false, error: "INVALID_TARGET" };
  if (repository.hasChildName(targetFolderId, repository.getItemName(itemId)))
    return { ok: false, error: "ALRADY_EXIST" };
  if (repository.getChildren(itemId)?.length) {
    const newItemId=repository.recerciveCopyItem(itemId,targetFolderId)
    repository.addChild(targetFolderId,newItemId)
  } else {
    const item=repository.getItem(itemId)
    const newItemId=repository.addItem(item?.itemType,targetFolderId,item?.itemName,item.icon)
    repository.addChild(targetFolderId,newItemId)
  }
  return {ok:true}
}
export function search(searchText) {
  if (searchText) {
    repository.changeSearchedText(searchText);
  } else {
    repository.changeSearchedText("");
  }
}
let cachedItem = [];
export function getVisibleItems(needRefrash = true) {
  if (!needRefrash) {
    return cachedItem;
  }
  const sortIdis = (a, b) => {
    const itemA = repository.getItem(a);
    const itemB = repository.getItem(b);
    if (itemA.itemType != itemB.itemType) {
      return itemA.itemType == "folder" ? -1 : 1;
    }
    return itemA.itemName.localeCompare(itemB.itemName);
  };
  let idis = [...repository.getChildren(repository.getCurrentFolderId())];
  const searchedText = repository.getSearchedText();
  if (searchedText) {
    idis = idis
      .filter((id) =>
        repository
          .getItemName(id)
          .toLocaleLowerCase()
          .includes(searchedText.toLocaleLowerCase()),
      )
      .sort(sortIdis);
  }
  cachedItem = idis;
  return idis.sort(sortIdis);
}
//////////////////////tests
createFolder(repository.getRootId(), "Desktop");
createFolder(repository.getRootId(), "Downloads");
createFolder(repository.getRootId(), "Documents");
let movie;
//  movie = createFolder(repository.getRootId(), "movie");
// let Movie1 = createFolder(repository.getRootId(), "Movie1");
// let Movie2 = createFolder(repository.getRootId(), "Movie2");
// let Movie3 = createFolder(repository.getRootId(), "Movie3");
// let Movie4 = createFolder(repository.getRootId(), "Movie4");
// console.log(movie);
if (movie && movie?.id) {
  console.log(moveItem(movie?.id, Movie1?.id));
  console.log(moveItem(movie?.id, Movie2?.id));
  console.log(moveItem(movie?.id, Movie3?.id));
  console.log(moveItem(movie?.id, Movie4?.id));
  repository.changeCurrentFolderId(movie?.id);
  repository.addExpandedFolder(movie?.id);
  console.log(movie);
}
saveData(repository.getAllData());
