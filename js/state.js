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
////primitive oprations
function addItem(type, whosParent, name) {
  const item = {};
  item.id = crypto.randomUUID();
  item.itemType = type || "folder";
  item.itemName = name || "untitle";
  item.parentId = whosParent;
  if (item.itemType == "folder") item.children = [];
  state.itemsById[item.id] = item;
  return item.id;
}

function removeItem(id) {
  // state.itemsById[id]?.children.forEach(childId => {
  //     removeItem(childId)
  // });
  delete state.itemsById[id];
}

function renameItem(id, newName) {
  state.itemsById[id].itemName = newName;
}
function addChild(childId, whosParent, wherIndex) {
  if (wherIndex != undefined && wherIndex >= 0) {
    state.itemsById[whosParent].children.splice(wherIndex, 0, childId);
  } else {
    state.itemsById[whosParent].children.push(childId);
  }
}
function removeChild(folderId, childId) {
  const indexInFolder = state.itemsById[folderId]?.children.findIndex(
    (id) => id == childId,
  );
  //   removeItem(childId)
  state.itemsById[folderId].children.splice(indexInFolder, 1);
}
function updateParent() {}

// const item = state.itemsById[id];
//   const parentId = item.parentId;
//   const indexInParent = state.itemsById[parentId]?.children.findIndex(
//     (childId) => childId == id,
//   );
//   state.itemsById[parentId].children.splice(indexInParent, 1);
//   if (item.children?.length)
//     item.children.forEach((childId) => removeItem(childId));

// function moveItem(itemsId, folderId, targetFolderId) {
//   const targetParentChildren = state.itemsById[targetFolderId]?.children;
//   const parentChildren = state.itemsById[folderId]?.children;
//   itemsId.forEach((itemId) => {
//     targetParentChildren.push(itemId);
//     parentChildren.findIndex((childId) => childId == itemId);
//     parentChildren.splice(indexInParent, 1);
//   });
// }
// function copyItems(itemsId, folderId){

// }

// function pasteItems(itemsIdArray, folderId) {
//   const targetFolderChildren = state.itemsById[folderId]?.children;
//   itemsIdArray.forEach((itemId) => {
//     targetFolderChildren.findIndex((childId) => childId == itemId);
//     targetFolderChildren.splice(indexInParent, 1);
//   });
// }

// function openFolder(id) {
//   if (state.itemsById[id].itemType == "folder") state.ui.currentFolderId = id;
//   return state.itemsById[id];
// }
// function expanedFolder(id) {
//   state.ui.expandedFolderIds.add(id);
// }

//  if (state.ui.currentFolderId == id) {
//     state.ui.currentFolderId = parentId;
//   }
// state.ui.selectedItemsId.delete(id)
//   state.ui.expandedFolderIds.delete(id)
