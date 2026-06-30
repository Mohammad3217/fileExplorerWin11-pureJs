import * as repository from "./state.js";

function createExpandableTree(container, treeData, options = {}) {
  const {
    rootTitle = "This PC",
    rootIcon = "images/this-pc.png",
    indentClass = "pr-5",
    itemClass = "nav-item",
    openItems = new Set(), // آرایه‌ای از idهایی که باید باز باشند
  } = options;

  // تابع بازگشتی برای ساخت هر گره
  function renderNode(nodeId, level = 0) {
    const node = repository.getItem(nodeId);
    if (node) {
      const wrapper = document.createElement("div");
      wrapper.className = "relative";

      // آیا این گره باید باز باشد؟
      const isOpen = openItems.has(node?.id) || openItems.has(node?.itemName);

      // چک‌باکس مخفی
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = `tree-${node?.id}`;
      checkbox.className = "tree-toggle";
      if (isOpen) checkbox.checked = true;
      wrapper.appendChild(checkbox);

      // هدر
      const header = document.createElement("label");
      header.className = `tree-header flex sticky items-center justify-between tree-item text-xs`;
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
        arrow.textContent = ">";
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
  rootWrapper.className = "relative overflow-y-scroll ";

  // ریشه همیشه باز باشد
  const rootCheckbox = document.createElement("input");
  rootCheckbox.type = "checkbox";
  rootCheckbox.id = "tree-root";
  rootCheckbox.className = "tree-toggle";
  rootCheckbox.checked = true; // همیشه باز
  rootWrapper.appendChild(rootCheckbox);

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
  rootArrow.textContent = ">"; //  برای نشان دادن باز بودن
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
  container.appendChild(rootWrapper);
}

// استفاده
const leftTree = document.getElementById("leftTree");
const cuickAccessTree = document.getElementById("cuickAccessTree");
function renderLeftTree() {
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
function renderQuickAccessTree() {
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
function renderNetWorkTree() {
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
function renderCardView() {
  const currentFolderId = repository.getCurrentFolderId();
  const currentFolderChilds = repository.getChildren(currentFolderId);
  if (currentFolderChilds?.length >= 0) {
    const cardView = document.createElement("div");
    cardView.className =
      "grid grid-cols-[repeat(auto-fill,minmax(100px,1fr))]  gap-4";

    const cards = repository
      .getChildren(currentFolderId)
      ?.map((childId) => createCard(childId));
    cardView.replaceChildren(...cards);
    cardViewElement.replaceChildren(cardView);
  } else {
    const emptyView = document.createElement("div");
    emptyView.className = " flex justify-center items-center";
    emptyView.textContent = "پوشه خالی است";
    cardViewElement.replaceChildren(emptyView);
  }
}
function createCard(childId) {
  const data = repository.getItem(childId);
  const cardItem = document.createElement("div");
  cardItem.className =
    "border border-transparent hover:border-winBorder hover:bg-winHover/50 p-3 rounded flex flex-col items-center text-center cursor-pointer group transition-all duration-150";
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
function renderBreadcrumb() {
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
    divideSpan.innerHTML = "&gt;";
    const span = document.createElement("span");
    span.className =
      "hover:bg-winHover px-1 rounded cursor-pointer text-winText";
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
// //////////first render ????????????
renderCardView();
// renderQuickAccessTree()
renderLeftTree();
// renderNetWorkTree()
renderBreadcrumb();
