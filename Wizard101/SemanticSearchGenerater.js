window.onload = init;    
    // var linkStart =
      //    "https://wiki.wizard101central.com/wiki/index.php?title=Special:Ask&q=";
      //  alert(document.getElementsByClassName("active")[0].innerHTML);

        // openLink(document.getElementById("outBox").value);
        //https://wiki.wizard101central.com/wiki/index.php?title=Special:Ask&q=[[GivesCard::Balanceblade]][[Auction::true]][[School::Any]]
        //[[Category:Item Cards]]
        //item////////////////////////
        // type wand,robe...
        //school
        //crafted

        //mob///////////////
        //monstrolagy

        function init(){
fetch("things.txt")
  .then((res) => res.text())
  .then((text) => {
    document.getElementById("spell-options").append(createElement("option").value=text)
   })
  .catch((e) => console.error(e));
        }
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

    function openSemanticSearch() {
      const activeTab = document.querySelector(".tablinks.active");
      const panel = document.querySelector(".tabcontent:not([hidden])");
      const selected = [...panel.querySelectorAll("input:checked")].map((input) => {
        const label = input.closest("label");
        return label ? label.innerText.trim() : input.value;
      });
      const textFields = [...panel.querySelectorAll('input[type="text"]')]
        .map((input) => input.value.trim()).filter(Boolean);
      const filters = [...textFields, ...selected.filter((value) => value !== "Any category" && value !== "Any school" && value !== "Any type" && value !== "Any source")];
      const message = filters.length
        ? `${activeTab.textContent}: ${filters.join(" · ")}`
        : `Choose at least one filter in ${activeTab.textContent} to narrow your search.`;
      document.getElementById("search-feedback").textContent = message;
    }

    //document.getElementById("Item").style.display = "block";