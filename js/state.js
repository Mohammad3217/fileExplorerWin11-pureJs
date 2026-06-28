const state = {
  itemsById: {},
  rootId: "",
  ui: {
    currentFolderId: "",
    searchedText: "",
    selectedItemsId: new Set(),
    expandedFolderIds: new Set(),
  },
};
function initializeState() {
  let rootId = loadeRootId();
  if (!rootId) rootId = addItem(null, null, "This PC");
  state.rootId = rootId;
  state.ui.currentFolderId = rootId;
  state.ui.expandedFolderIds.add(rootId);
  addItem(null,rootId,"Desktop")
  addItem(null,rootId,"Downloads")
  addItem(null,rootId,"Documents")
  return rootId;
}
initializeState();

//////////////primitive oprations
export function addItem(type, parentId, name) {
  const item = {};
  item.id = crypto.randomUUID();
  item.itemType = type || "folder";
  item.itemName = name.trim() || "untitle";
  item.parentId = parentId;
  if (item.itemType == "folder") item.children = [];
  state.itemsById[item.id] = item;
  return item.id;
}
export function removeItem(id) {
  // state.itemsById[id]?.children.forEach(childId => {
  //     removeItem(childId)
  // });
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
//////////////end ui api///////
