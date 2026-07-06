import * as repository from "./state.js";
import * as services from "./services.js";
const navigationBTNs = document.getElementById("navigationBTNs");
export function renderNavigationBTN() {
  const div = document.createElement("div");
  div.className = "flex";
  const getParentBTN = document.createElement("button");
  const styles =
    "p-1.5 hover:bg-winHover rounded disabled:opacity-30 text-winText";
  getParentBTN.className = styles;
  getParentBTN.disabled =
    repository.getRootId() == repository.getCurrentFolderId();
  getParentBTN.id = "getParentFolder";
  getParentBTN.innerHTML = `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" >  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 15l7-7 7 7" ></path> </svg>`;
  const getBackward = document.createElement("button");
  getBackward.className = styles;
  getBackward.disabled = true; //repository.getRootId()==repository.getCurrentFolderId()
  getBackward.innerHTML = `<svg class="w-4 h-4 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" > <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" ></path> </svg>`;
  const getForward = document.createElement("button");
  getForward.className = styles;
  getForward.disabled = true; //repository.getRootId()==repository.getCurrentFolderId()
  getForward.innerHTML = `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" > <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" ></path> </svg>`;
  div.replaceChildren(getBackward, getForward, getParentBTN);
  navigationBTNs.replaceChildren(div);
}
const navOprationBTNs = document.getElementById("navOprationBTNs");
export function renderNavOprationBTNs() {
  navOprationBTNs.style.opacity = repository.getSelectedItemsId().size
    ? 1
    : 0.3;
}

function createExpandableTree(container, treeData, options = {}) {
  const {
    rootTitle = "This PC",
    rootIcon = "images/this-pc.png",
    indentClass = "pr-5",
    itemClass = "nav-item",
    openItems = new Set(),
  } = options;

  // تابع بازگشتی برای ساخت هر گره
  function renderNode(nodeId, level = 0) {
    const node = repository.getItem(nodeId);
    if (node) {
      const wrapper = document.createElement("div");
      wrapper.className = " wrapper relative";

      // آیا این گره باید باز باشد؟
      const isOpen = openItems.has(node?.id) || openItems.has(node?.itemName);

      // چک‌باکس مخفی
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = `tree_${node?.id}`;
      checkbox.className = "tree-toggle";
      if (isOpen) checkbox.checked = true;
      wrapper.appendChild(checkbox);

      // هدر
      const header = document.createElement("label");
      header.className = `tree-header flex sticky items-center justify-between tree-item ${repository.getCurrentFolderId() == node.id ? " bg-winSelected/40" : ""} hover:bg-winHover text-xs`;
      header.setAttribute("for", checkbox.id);

      // بخش چپ هدر (آیکون + عنوان)
      const leftPart = document.createElement("div");
      leftPart.className = "flex items-center gap-2";

      // آیکون
      if (node?.icon) {
        if (node?.icon.startsWith("<")) {
          // آیکون به صورت HTML
          const span = document.createElement("span");
          span.className = `w-4 h-4`;
          span.innerHTML = node?.icon;
          leftPart.appendChild(span);
        } else if (node?.icon.match(/\.(png|jpg|jpeg|svg|gif)$/i)) {
          // آیکون به صورت تصویر
          const img = document.createElement("img");
          img.src = node?.icon;
          img.className = "w-3.5 h-3.5 object-contain -mt-1";
          img.alt = node?.itemType;
          leftPart.appendChild(img);
        } else {
          // آیکون به صورت متن (مثل 📁)
          const span = document.createElement("span");
          span.className = `w-4 h-4`;
          span.textContent = node?.icon;
          leftPart.appendChild(span);
        }
      }

      const titleSpan = document.createElement("span");
      titleSpan.textContent = node?.itemName;
      leftPart.appendChild(titleSpan);

      header.appendChild(leftPart);

      // فلش (فقط اگر زیرمجموعه داشته باشد)
      if (node?.children && node?.children.length > 0) {
        const arrow = document.createElement("span");
        arrow.className = "tree-arrow text-gray-400";
        arrow.innerHTML = `<svg class="w-3 h-3 text-winSecondaryText transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" ><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>`;
        header.appendChild(arrow);
      }

      wrapper.appendChild(header);

      // محتوای داخلی (زیرمجموعه‌ها)
      if (
        node?.children &&
        node?.children.length > 0 &&
        repository.getExpanedFolderIds().has(node?.id)
      ) {
        const content = document.createElement("div");
        content.className = `tree-content tree-indent space-y-0.5`;

        // رندر کردن فرزندان به صورت بازگشتی
        node?.children.forEach((child) => {
          const childNode = renderNode(child, level + 1);
          content.appendChild(childNode);
        });

        wrapper.appendChild(content);
      }

      return wrapper;
    }
    return "";
  }

  // ساخت ریشه (root)
  const rootWrapper = document.createElement("div");
  rootWrapper.className = "relative overflow-y-auto max-h-[60vh] ";

  // ریشه همیشه باز باشد
  const rootCheckbox = document.createElement("input");
  rootCheckbox.type = "checkbox";
  rootCheckbox.id = "tree-root";
  rootCheckbox.className = "tree-toggle";
  rootCheckbox.checked = true; // همیشه باز
  rootWrapper.replaceChildren(rootCheckbox);

  // هدر ریشه
  const rootHeader = document.createElement("label");
  rootHeader.className = `tree-header flex items-center justify-between tree-item text-xs font-semibold`;
  rootHeader.setAttribute("for", "tree-root");

  const rootLeft = document.createElement("div");
  rootLeft.className = "flex items-center gap-2";

  const rootImg = document.createElement("img");
  rootImg.src = rootIcon;
  rootImg.className = "w-4 h-4";
  rootImg.alt = rootTitle;
  rootLeft.appendChild(rootImg);

  const rootTitleSpan = document.createElement("span");
  rootTitleSpan.textContent = rootTitle;
  rootLeft.appendChild(rootTitleSpan);

  rootHeader.appendChild(rootLeft);

  const rootArrow = document.createElement("span");
  rootArrow.className = "tree-arrow text-gray-500";
  rootArrow.innerHTML = `<svg class="w-3 h-3 text-winSecondaryText transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" > <path stroke-linecapround" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" ></path></svg>`; //  برای نشان دادن باز بودن
  rootHeader.appendChild(rootArrow);

  rootWrapper.appendChild(rootHeader);

  // محتوای ریشه
  const rootContent = document.createElement("div");
  rootContent.className = `tree-content tree-indent space-y-0.5`;

  // رندر کردن فرزندان سطح اول
  treeData.forEach((node) => {
    const childNode = renderNode(node);
    rootContent.appendChild(childNode);
  });

  rootWrapper.appendChild(rootContent);

  // اضافه کردن کل درخت به container
  container.replaceChildren(rootWrapper);
}

// استفاده
const leftTree = document.getElementById("leftTree");
const cuickAccessTree = document.getElementById("cuickAccessTree");
export function renderLeftTree() {
  createExpandableTree(
    leftTree,
    repository.getChildren(repository.getRootId()),
    {
      rootTitle: "this Pc",
      rootIcon: "images/this-pc.png",
      openItems: repository.getExpanedFolderIds(), // این موارد باز خواهند بود
    },
  );
}
export function renderQuickAccessTree() {
  createExpandableTree(
    cuickAccessTree,
    repository.getChildren(repository.getRootId()),
    {
      rootTitle: "Quick Access ",
      rootIcon: "images/Quick-Access.png",
      openItems: repository.getExpanedFolderIds(), // این موارد باز خواهند بود
    },
  );
}
export function renderNetWorkTree() {
  createExpandableTree(
    cuickAccessTree,
    repository.getChildren(repository.getRootId()),
    {
      rootTitle: "Network",
      rootIcon: "images/networks.png",
      openItems: repository.getExpanedFolderIds(), // این موارد باز خواهند بود
    },
  );
}

const cardViewElement = document.getElementById("cardView");

export function renderCardView(childArray = []) {
  if (childArray?.length > 0) {
    const cardView = document.createElement("div");
    cardView.className =
      "grid grid-cols-[repeat(auto-fill,minmax(100px,1fr))] t-4 mb-8 gap-4";

    const cards = childArray?.map((childId) => createCard(childId));
    cardView.replaceChildren(...cards);
    cardViewElement.replaceChildren(cardView);
  } else {
    const emptyView = document.createElement("div");
    emptyView.className = " flex justify-center  my-8 items-center";
    emptyView.textContent = " موردی وجود ندارد";
    cardViewElement.replaceChildren(emptyView);
  }
}
function createCard(childId) {
  const data = repository.getItem(childId);
  const selected = repository.getSelectedItemsId();
  const itemIdisToCopy = repository.getItemIdisToCopy();
  const cardItem = document.createElement("div");
  cardItem.draggable=true
  cardItem.setAttribute("data-context", "file");
  cardItem.setAttribute("data-type", "file");
  cardItem.id = `cardItem_${data.id}`;
  cardItem.className = `context-trigger folder border  p-3 rounded flex flex-col items-center text-center cursor-pointer group transition-all duration-150 
    ${selected.has(data.id) ? " bg-winSelected/50 hover:bg-winSelected/70 border-winSelected" : "border-transparent hover:border-winBorder hover:bg-winHover/50"}
    ${itemIdisToCopy.has(data.id) && repository.getTypeToMove() == "cut" ? "opacity-50 " : "opacity-100"}`;
  const icon = document.createElement("div");
  if (data?.icon) {
    if (data?.icon.startsWith("<")) {
      // آیکون به صورت HTML
      icon.className =
        "w-12 h-12 object-contain  flex items-center justify-center mb-2";
      icon.innerHTML = data?.icon;
    } else if (data?.icon.match(/\.(png|jpg|jpeg|svg|gif)$/i)) {
      // آیکون به صورت تصویر
      const img = document.createElement("img");
      img.src = data?.icon;
      img.className =
        "w-12 h-12 object-contain  flex items-center justify-center mb-2";
      img.alt = data?.itemType;
      icon.appendChild(img);
    } else {
      // آیکون به صورت متن (مثل 📁)
      const span = document.createElement("span");
      span.className = `w-12 h-12  shadow-sm flex items-center justify-center mb-2`;
      span.textContent = data?.icon;
      icon.appendChild(span);
    }
  }
  const title = document.createElement("span");
  title.className = "text-xs text-winText font-normal truncate w-full";
  title.textContent = data?.itemName;
  const detale = document.createElement("span");
  detale.className = "text-[10px] text-winSecondaryText";
  detale.textContent = repository.isFolder(childId)
    ? ""
    : data?.itemType.toUpperCase();
  cardItem.replaceChildren(icon, title, detale);
  return cardItem;
}

const breadcrumb = document.getElementById("breadcrumb");
export function renderBreadcrumb() {
  const currentFolderId = repository.getCurrentFolderId();
  if (currentFolderId == repository.getRootId()) {
    breadcrumb.innerHTML = `<span class="hover:bg-winHover px-1 rounded cursor-pointer text-winText" >This PC</span >`;
  } else {
    const spans = createBreadcrumb(currentFolderId);
    breadcrumb.replaceChildren(spans);
  }
}
function createBreadcrumb(currentFolderId) {
  let parentId = currentFolderId;
  const fragment = document.createDocumentFragment();
  function recerciveBreadcrumb(folderId) {
    const divideSpan = document.createElement("span");
    divideSpan.innerHTML = `<svg class="w-3 h-3 text-winSecondaryText transform rotate-180" fill="none"  stroke="currentColor" viewBox="0 0 24 24" > <path  stroke-linecap="round" stroke-linejoin="round"  stroke-width="2"  d="M15 19l-7-7 7-7" ></path></svg>`;
    const span = document.createElement("span");
    span.id = `breadcrumb_${folderId}`;
    span.className =
      "breadcrumb_span hover:bg-winHover px-1 rounded cursor-pointer text-winText";
    span.textContent = repository.getItemName(folderId);
    if (folderId != repository.getRootId()) {
      return [divideSpan, span];
    }
    return [span];
  }
  do {
    fragment.prepend(...recerciveBreadcrumb(parentId));
    parentId = repository.getItemParentId(parentId);
  } while (parentId);
  return fragment;
}
export function createCuntextMenu() {
  // <div class="top-10 left-12 w-56 bg-white/95 backdrop-blur border border-winBorder rounded-lg shadow-xl py-1 z-40 text-xs text-winText">
  //   <div class="flex items-center justify-between px-3 py-1.5 hover:bg-winHover cursor-pointer">
  //     <span class="font-normal">View</span>
  //     <svg
  //       class="w-3 h-3 text-winSecondaryText transform rotate-180"
  //       fill="none"
  //       stroke="currentColor"
  //       viewBox="0 0 24 24"
  //     >
  //       <path
  //         stroke-linecap="round"
  //         stroke-linejoin="round"
  //         stroke-width="2"
  //         d="M15 19l-7-7 7-7"
  //       ></path>
  //     </svg>
  //   </div>
  //   <div class="flex items-center justify-between px-3 py-1.5 hover:bg-winHover cursor-pointer">
  //     <span class="font-normal">Sort by</span>
  //     <svg
  //       class="w-3 h-3 text-winSecondaryText transform rotate-180"
  //       fill="none"
  //       stroke="currentColor"
  //       viewBox="0 0 24 24"
  //     >
  //       <path
  //         stroke-linecap="round"
  //         stroke-linejoin="round"
  //         stroke-width="2"
  //         d="M15 19l-7-7 7-7"
  //       ></path>
  //     </svg>
  //   </div>
  //   <div class="px-3 py-1.5 hover:bg-winHover cursor-pointer">Refresh</div>
  //   <div class="my-1 border-t border-winBorder/60"></div>
  //   <div class="flex items-center justify-between px-3 py-1.5 hover:bg-winHover cursor-pointer">
  //     <span class="font-normal">New</span>
  //     <svg
  //       class="w-3 h-3 text-winSecondaryText transform rotate-180"
  //       fill="none"
  //       stroke="currentColor"
  //       viewBox="0 0 24 24"
  //     >
  //       <path
  //         stroke-linecap="round"
  //         stroke-linejoin="round"
  //         stroke-width="2"
  //         d="M15 19l-7-7 7-7"
  //       ></path>
  //     </svg>
  //   </div>
  //   <div class="my-1 border-t border-winBorder/60"></div>
  //   <div class="px-3 py-1.5 hover:bg-winHover cursor-pointer opacity-40">
  //     Paste
  //   </div>
  //   <div class="px-3 py-1.5 hover:bg-winHover cursor-pointer font-medium">
  //     Properties
  //   </div>
  // </div>;
}

const itemsCount = document.getElementById("itemsCount");
export function renderItemCount() {
  itemsCount.textContent = `${repository.getChildren(repository.getCurrentFolderId())?.length || 0} items`;
}
const countItemSelected = document.getElementById("countItemSelected");
export function renderCountItemSelected() {
  countItemSelected.textContent = `Selected ${repository.getSelectedItemsId()?.size || 0} item`;
}
const toast = document.getElementById("toast");
const toastText = document.getElementById("toast-text");
export function showToast(message) {
  toastText.textContent = message;
  toast.style.height = "36px";
  setTimeout(() => {
    toast.style.height = "0px";
  }, 8000);
}
// //////////first render ????????????
renderAllView();

export function renderAllView() {
  renderItemCount();
  renderCountItemSelected();
  renderNavOprationBTNs();
  renderBreadcrumb();
  renderCardView(services.getVisibleItems());
  renderLeftTree();
  renderNavigationBTN();
}
export function renderNavigationView() {
  renderNavOprationBTNs();
  renderCountItemSelected();
  renderCardView(services.getVisibleItems());
  renderLeftTree();
}
export function renderSelectView() {
  renderCardView(services.getVisibleItems(false));
  renderNavOprationBTNs();
  renderCountItemSelected();
  renderItemCount();
}
export function renderMainViwe() {
  renderItemCount();
  renderCardView(services.getVisibleItems());
  renderLeftTree();
}
