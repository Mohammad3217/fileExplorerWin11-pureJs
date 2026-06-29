function saveData(data) {
  window.localStorage.setItem("state", JSON.stringify(data));
}
function saveRootId(id) {
  window.localStorage.setItem("rootId", JSON.stringify(id));
}
function loadData() {
  const data = window.localStorage.getItem("state");
  if (data) return JSON.parse(data);
  return null;
}

function loadeRootId() {
  const data = window.localStorage.getItem("rootId");
  if (data) return JSON.parse(data);
  return null;
}
