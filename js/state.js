const state = {
  itemsById: Object.create(null),
  rootId: "",
  ui: {
    currentFolderId: "",
    searchedText: "",
    selectedItemsId: new Set(),
    expandedFolderIds: new Set(),
    moveType: "copy",
    itemIdisToCopy: new Set(),
  },
};
function initializeState() {
  let rootId = loadeRootId();
  let data = loadData();
  if (rootId && data) {
    state.itemsById = data;
    state.rootId = rootId;
    state.ui.currentFolderId = rootId;
    state.ui.expandedFolderIds.add(rootId);
  } else {
    rootId = addItem(null, null, "This PC");
    state.rootId = rootId;
    state.ui.currentFolderId = rootId;
    state.ui.expandedFolderIds.add(rootId);

    addItem(null, rootId, "Desktop");

    saveRootId(rootId);
    saveData(state.itemsById);
    return rootId;
  }
}
initializeState();

//////////////primitive oprations
export function getAllData() {
  return state.itemsById;
}
function setAllData(allData) {
  state.itemsById = allData;
}
export function addItem(type, parentId, name, icon = "📄", itemSize = 0) {
  const item = {};
  item.id = crypto.randomUUID();
  item.itemType = type || "folder";
  item.itemName = name.trim() || "untitle";
  item.parentId = parentId;
  item.icon =
    item.itemType == "folder"
      ? `<svg data-name="Capa 2" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 106.63 104.31"><defs><linearGradient id="a" data-name="Degradado sin nombre 57" x1="53.32" y1="84.9" x2="53.32" y2="62.39" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f0b92d"/><stop offset=".43" stop-color="#f5c548"/><stop offset="1" stop-color="#feda74"/></linearGradient><linearGradient id="b" data-name="Degradado sin nombre 57" x1="53.31" x2="53.31" y2="9.07" xlink:href="#a"/><linearGradient id="c" data-name="Degradado sin nombre 17" x1="26.19" y1="17.93" x2="26.19" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d18b00"/><stop offset=".16" stop-color="#d59100"/><stop offset=".54" stop-color="#dd9b00"/><stop offset="1" stop-color="#e09f00"/></linearGradient></defs><g data-name="Capa 3"><path d="M35.71 62.39V84.9h35.22V62.39z" style="fill:url(#a)"/><path d="M 106.63 14.91 v 64.14 c 0 3.23 -2.62 5.85 -5.85 5.85 V 84.9 H 5.85 C 2.62 84.9 0 82.28 0 79.05 V 17.93 h 41.12 c 0.95 0 1.88 -0.31 2.64 -0.89 c 0.06 -0.04 0.12 -0.09 0.18 -0.14 l 0.12 -0.11 l 8.31 -7.72 h 48.41 a 5.84 5.84 0 0 1 5.84 5.84 Z " style="fill:url(#b)"/><path d="m52.38 9.07-8.31 7.71c-.1.1-.2.18-.3.26-.76.58-1.69.89-2.64.89H0V6.05C0 2.71 2.71 0 6.05 0h34.08c1.73 0 3.4.66 4.67 1.84 2.53 2.41 5.05 4.82 7.58 7.23" style="fill:url(#c)"/></g></svg>`
      : icon;
  if (item.itemType != "folder") item.itemSize = itemSize || 0;
  if (item.itemType == "folder") item.children = [];
  state.itemsById[item.id] = item;
  return item.id;
}
export function removeItem(id) {
  delete state.itemsById[id];
}
export function renameItem(id, newName) {
  state.itemsById[id].itemName = newName;
}
export function addChild(parentId, childId, wherIndex) {
  if (wherIndex != undefined && wherIndex >= 0) {
    state.itemsById[parentId].children.splice(wherIndex, 0, childId);
  } else {
    state.itemsById[parentId].children.push(childId);
  }
}
export function removeChild(folderId, childId) {
  const indexInFolder = state.itemsById[folderId]?.children.findIndex(
    (id) => id == childId,
  );
  state.itemsById[folderId].children.splice(indexInFolder, 1);
}
export function updateParent(id, newParentId) {
  state.itemsById[id].parentId = newParentId;
}
/////////////primitive oprations

//////////////helper operation////////////////
export function getItem(id) {
  return state.itemsById[id];
}
export function isFolder(id) {
  return getItem(id).itemType == "folder";
}
export function getItemName(id) {
  return getItem(id).itemName;
}
export function getItemParentId(id) {
  return getItem(id).parentId;
}
export function getChildren(itemId) {
  return getItem(itemId)?.children;
}

export function hasChildName(parentId, name) {
  return getChildren(parentId).some((id) => getItemName(id) === name);
}
export function isDescendant(targetFolderId, itemId) {
  const parentId = getItemParentId(targetFolderId);
  if (!parentId) return false;
  if (parentId == itemId) return true;
  return isDescendant(parentId, itemId);
}
export function recerciveRemoveItem(itemId) {
  getChildren(itemId)?.forEach((id) => {
    recerciveRemoveItem(id);
  });
  removeItem(itemId);
}
export function recerciveCopyItem(itemId, targetFolderId) {
  const item = getItem(itemId);
  const newItemId = addItem(
    item?.itemType,
    targetFolderId,
    item?.itemName,
    item.icon,
  );
  let newChildIdis = [];
  if (item?.children) {
    newChildIdis = item.children.map((childId) =>
      recerciveCopyItem(childId, newItemId),
    );
    newChildIdis.forEach((newChildId) => addChild(newItemId, newChildId));
  }
  return newItemId;
}
//////////////end helper////////////////
//////////////ui api///////
export function getRootId() {
  return state.rootId;
}
export function getCurrentFolderId() {
  return state.ui.currentFolderId;
}
export function getSearchedText() {
  return state.ui.searchedText;
}
export function getSelectedItemsId() {
  return state.ui.selectedItemsId;
}
export function getExpanedFolderIds() {
  return state.ui.expandedFolderIds;
}
export function changeCurrentFolderId(id) {
  return (state.ui.currentFolderId = id);
}
export function changeSearchedText(newText) {
  return (state.ui.searchedText = newText);
}
export function clearSelectedItems() {
  state.ui.selectedItemsId.clear();
}
export function removeSelectedItem(itemId) {
  state.ui.selectedItemsId.delete(itemId);
}
export function removeExpandedFolder(itemId) {
  state.ui.expandedFolderIds.delete(itemId);
}
export function addSelectedItem(itemId) {
  state.ui.selectedItemsId.add(itemId);
}
export function addExpandedFolder(itemId) {
  state.ui.expandedFolderIds.add(itemId);
}
export function getItemIdisToCopy() {
  return state.ui.itemIdisToCopy;
}
export function clearItemIdisToCopy() {
  return state.ui.itemIdisToCopy.clear();
}
export function addItemIdisToCopy(itemId) {
  state.ui.itemIdisToCopy.add(itemId);
}
export function changeTypeToMove(yes = false) {
  if (yes) {
    state.ui.moveType = "cut";
  } else {
    state.ui.moveType = "copy";
  }
}
export function getTypeToMove(){
  return state.ui.moveType
}

//////////////end ui api///////
