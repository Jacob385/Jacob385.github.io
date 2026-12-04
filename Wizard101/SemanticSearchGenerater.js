window.onload = init;




// type wand,robe...
//school
//crafted
//https://wiki.wizard101central.com/wiki/index.php?title=Special:Ask&q=[[Category:Item Cards]]
//https://wiki.wizard101central.com/wiki/index.php?title=Special:Ask&q=[[Category:Pets]][[GivesCard::ItemCard:Sharpened Blade]]

//mob///////////////
//monstrolagy

//jewel

//mon in the deep sea

//Abyss spirt destruction    mon
//trench creation spirit    magic mon wepon
//island creation destruction  magic wepon

//wepons heart and dark    //island and
//magic trench storm       // trench storm

//[[Category:Item Card Giving Pets]][[GivesCardVariant::Fireblade:1]]

//https://wiki.wizard101central.com/w/api.php?action=ask&query=%5B%5BCategory:Item+Cards%5D%5D&format=json&utm_source=chatgpt.com
function init() {
  //populates the itemcard search feild
  fetch("itemCards.json")
    .then((res) => res.json())
    .then((text) => {
      text.forEach(function (currentValue, index, array) {
        var newElement = document.createElement("option");
        newElement.value = currentValue.replace("ItemCard:", "");
        document.getElementById("spell-options").appendChild(newElement);
      });
    })
    .catch((e) => console.error(e));

  setUpCheckboxALL("CardVariant", "allCardVariants");
  setUpCheckboxALL("item-category", "item-category-any");
}

//sets up EventListeners so that
// when "all" is selected everything else is unselected
// when anything else is selected "all" is unselected
function setUpCheckboxALL(selectionName, allName) {
  Array.from(document.getElementById(selectionName).children).forEach(
    function (box) {
      box.children[0].addEventListener("change", function () {
        if (document.getElementById(allName) !== this) {
          document.getElementById(allName).checked = false;
          return;
        }

        Array.from(document.getElementById(selectionName).children).forEach(
          function (box) {
            if (box.children[0].id !== allName) {
              box.children[0].checked = false;
            }
          },
        );
      });
    },
  );
}

//Swaps the tabs
function openTab(evt, tabName) {
  document.querySelectorAll(".tabcontent").forEach((panel) => {
    panel.hidden = true;
    panel.style.display = "none";
  });
  document.querySelectorAll(".tablinks").forEach((button) => {
    button.classList.remove("active");
    button.setAttribute("aria-selected", "false");
  });
  const panel = document.getElementById(tabName);
  panel.hidden = false;
  panel.style.display = "block";
  evt.currentTarget.classList.add("active");
  evt.currentTarget.setAttribute("aria-selected", "true");
  document.getElementById("search-feedback").textContent = "";
}

//Turns a list of Propertys into the Parameters for the link
function getPropertyDisplayParameters(parameterList) {
  if (parameterList.length < 1) return "";

  const PropertyDisplayParameterStart = "&po=?";
  const delimiter = "%0D%0A%3F";
  var out = PropertyDisplayParameterStart;

  parameterList.forEach(function (parameter, index) {
    out += (index ? delimiter : "") + parameter;
  });
  return out;
}

function openSemanticSearch() {
  document.querySelectorAll(".tablinks").forEach((button) => {
    if (!button.classList.contains("active")) {
      return;
    }

    if (button.id === "tab-item") searchItemCard();
  });
}

function searchItemCard() {
  const linkStart =
    "https://wiki.wizard101central.com/wiki/index.php?title=Special:Ask&q=";

  const selectedValue = document.getElementById("item-card-spell").value;
  const validOptions = Array.from(
    document.getElementById("spell-options").options,
  ).map((opt) => opt.value);

  if (!validOptions.includes(selectedValue)) {
    alert("Pick valid option. ");
    return;
  }

  //Card Variants
  let variants = "[[GivesCardVariant::";

  let afterFrist = false;
  let allVariants = false;
  Array.from(document.getElementById("CardVariant").children).forEach(
    (variantBox) => {
      //alert(variantBox.children[0].value +"\n"+variantBox.children[0].checked);
      if (variantBox.children[0].checked || allVariants) {
        if (variantBox.children[0].id === "allCardVariants") {
          allVariants = true;
        } else {
          variants +=
            (afterFrist ? "||" : "") +
            selectedValue +
            ":" +
            variantBox.children[0].value;
          afterFrist = true;
        }
      }
    },
  );

  variants += "]]";

  //School
  let school = "[[School::Any";
  const selected = document.querySelector('input[name="item-school"]:checked');

  if (!selected || selected.value === "No") school = "";
  else if (selected.value === "Any") school += "]]";
  else school += "||" + selected.value + "]]";

  //More Options
  let moreOptions = "";

  if (document.getElementById("bazaar").checked) {
    moreOptions += "[[Auction::true]]";
  }

  if (document.getElementById("crafted").checked) {
    moreOptions += "[[Crafted::Yes]]";
  }
  if (document.getElementById("vender").checked) {
    moreOptions += "<q>[[BoughtWithGold::Yes]]OR[[Category:Bought Pets]]</q>";
  }

  //Item category

  let itemType = "[[ItemType::";
  afterFrist = false;
  let gearTypeSreachList = [];
  Array.from(document.getElementById("item-category").children).forEach(
    (itemTypeBox) => {
      if (itemTypeBox.children[0].checked) {
        if (itemTypeBox.children[0].id === "item-category-pet") {
          gearTypeSreachList.push("[[Category:Pets]]");
        } else if (itemTypeBox.children[0].id === "item-category-jewel") {
          gearTypeSreachList.push("[[Category:Jewels]]");
        } else {
          itemType += (afterFrist ? "||" : "") + itemTypeBox.children[0].value;
          afterFrist = true;
        }
      }
    },
  );

  itemType += "]]";

  if (!document.getElementById("item-category-any").checked && afterFrist) {
    gearTypeSreachList.push(itemType);
  }

  let itemTypeSearchUrl = gearTypeSreachList.join("OR");
  if (gearTypeSreachList.length > 1) {
    itemTypeSearchUrl = "<q>" + itemTypeSearchUrl + "</q>";
  }

  //[[Category:Pets]]

  //[[Category:Jewels]]

  let PropertyDisplayParametersArray = ["ItemType", "Level", "School"];

  if (
    document.getElementById("item-category-any").checked ||
    (document.getElementById("item-category-jewel").checked &&
      gearTypeSreachList.length > 1)
  ) {
    PropertyDisplayParametersArray.push("Category:Jewels=Jewels");
  }

  if (
    document.getElementById("item-category-any").checked ||
    (document.getElementById("item-category-pet").checked &&
      gearTypeSreachList.length > 1)
  ) {
    PropertyDisplayParametersArray.push("Category:Pets=Pets");
  }

 /* alert(
    variants +
      school +
      moreOptions +
      itemTypeSearchUrl +
      getPropertyDisplayParameters(PropertyDisplayParametersArray),
  );
*/
  //return;// DO NOT remove until ban is lifted!

  window.open(
    linkStart +
      variants +
      school +
      moreOptions +
      itemTypeSearchUrl +
      getPropertyDisplayParameters(PropertyDisplayParametersArray), 
    "_blank",
  );
}

//////////////////////////////
/*
https://wiki.wizard101central.com/wiki/index.php?title=Category:Item_Cards&pagefrom=Disarm%0ADisarm#mw-pages


*/
////////////////////////////////
