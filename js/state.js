const state = {
  itemsById: Object.create(null),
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
  console.log(state.itemsById);
  return state.itemsById;
}
function setAllData(allData) {
  state.itemsById = allData;
}
export function addItem(type, parentId, name,icon="📄",itemSize=0) {
  const item = {};
  item.id = crypto.randomUUID();
  item.itemType = type || "folder";
  item.itemName = name.trim() || "untitle";
  item.parentId = parentId;
  item.icon =(item.itemType == "folder")?"images/folder.svg": icon;
  if (item.itemType != "folder")item.itemSize = itemSize || 0;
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

//////////////end ui api///////
