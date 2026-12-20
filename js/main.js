var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailAddressInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var searchInput = document.getElementById("searchInput");
var totalContacts = document.getElementById("totalContacts");
var contactsCount = document.getElementById("contactsCount");
var favoritesCountInput = document.getElementById("favoritesCount");
var emergencyCountInput = document.getElementById("emergencyCount");
var isFavorite = document.getElementById("isFavorite");
var isEmergency = document.getElementById("isEmergency");
var saveContactBtn = document.getElementById("saveContactBtn");
var updateContactBtn = document.getElementById("updateContactBtn");
var favoritesList = document.getElementById("favoritesList");
var emergencyList = document.getElementById("emergencyList");

var colors = [
  "#3b82f6",
  "#ef4444",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f97316",
];

var contactList = [];

if (localStorage.getItem("contactList") !== null) {
  contactList = JSON.parse(localStorage.getItem("contactList"));
  displayContact(contactList);
}

var allRegex = {
  regexName: /^[a-zA-Z ]{3,30}$/,
  regexPhone: /^01[0125][0-9]{8}$/,
  regexEmail: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  regexAddress: /^[a-zA-Z0-9 ]{5,100}$/,
  regexGroup: /^(family|friends|work|school|other)$/,
  regexNotes: /^.{0,500}$/,
};

function addContact() {
  if (
    isProductsValid(allRegex.regexName, fullNameInput) &&
    isProductsValid(allRegex.regexEmail, emailAddressInput) &&
    isProductsValid(allRegex.regexPhone, phoneNumberInput) &&
    isProductsValid(allRegex.regexGroup, groupInput) &&
    isProductsValid(allRegex.regexNotes, notesInput) &&
    isProductsValid(allRegex.regexAddress, addressInput)
  ) {
    var contact = {
      fullName: fullNameInput.value,
      phoneNumber: phoneNumberInput.value,
      emailAddress: emailAddressInput.value,
      address: addressInput.value,
      group: groupInput.value,
      notes: notesInput.value,
      isFavorite: isFavorite.checked,
      isEmergency: isEmergency.checked,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
    contactList.push(contact);

    // save data to localstorage
    localStorage.setItem("contactList", JSON.stringify(contactList));
    displayContact(contactList);

    resetToInputs();

    Swal.fire({
      title: "Added!",
      text: "You added a new contact!",
      icon: "success",
      timer: 1000,
      showConfirmButton: false,
    });
  }
}

function resetToInputs() {
  fullNameInput.value = "";
  phoneNumberInput.value = "";
  emailAddressInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  notesInput.value = "";
  isFavorite.checked = false;
  isEmergency.checked = false;

  fullNameInput.classList.remove("is-valid");
  phoneNumberInput.classList.remove("is-valid");
  emailAddressInput.classList.remove("is-valid");
  groupInput.classList.remove("is-valid");
  notesInput.classList.remove("is-valid");
  addressInput.classList.remove("is-valid");

  modelHide();
}

function displayContact(contacts) {
  // Put the count
  totalContacts.textContent = contactList.length;
  contactsCount.textContent = contactList.length;

  // function to count the number of favourite and emergency contaccts
  count();

  var cartona = "";

  for (var i = 0; i < contacts.length; i++) {
    cartona += `

     <div class="col-md-6">

              <div class="contact-card">
                <div class="contact-header">
                  <div style="background: ${contacts[i].color}" class="contact-avatar ${contacts[i].isFavorite ? "favorite" : ""} ${contacts[i].isEmergency ? "emergency" : ""}">
                       ${contacts[i].fullName.slice(0, 1).toUpperCase()}
                 </div>
                  <div class="contact-info">
                    <h4>${contacts[i].fullName}</h4>
                  </div>
                </div>
                <div class="contact-details">
                  <div class="contact-detail phone">
                    <i class="fas fa-phone"></i>
                    <span>${contacts[i].phoneNumber}</span>
                  </div>
                  <div class="contact-detail email">
                    <i class="fas fa-envelope"></i>
                    <span>${contacts[i].emailAddress}</span>
                  </div>
                  <div class="contact-detail address">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${contacts[i].address}</span>
                  </div>
                </div>

                <div class="contact-tags">

                   <span class="tag other">${contacts[i].group}</span>

                      ${
                        contacts[i].isEmergency
                          ? `
                         <span class="tag emergency">
                            <i class="fas fa-heartbeat"></i> Emergency
                         </span>
                          `
                          : ""
                      }

                </div>

                <div class="contact-actions">

                  <a href="tel:${contacts[i].phoneNumber}" class="contact-action call" title="Call">
                       <i class="fas fa-phone"></i>
                  </a>
                  <a href="mailto:${contacts[i].emailAddress}" class="contact-action email" title="Email">
                      <i class="fas fa-envelope"></i>
                  </a>
                  <button  onclick="addFavorite(${contacts.length < contactList.length ? contacts[i].oldIndex : i})" class="contact-action favorite  ${contacts[i].isFavorite ? "favourit-badge" : ""} " title="Favorite">
                    <i class="far fa-star"></i>
                  </button>
                  <button  onclick="addEmergency(${contacts.length < contactList.length ? contacts[i].oldIndex : i})" class="contact-action emergency ${contacts[i].isEmergency ? "emergency-badge" : ""}" title="Emergency">
                    <i class="far fa-heart"></i>
                  </button>
                  <button onclick="setData(${contacts.length < contactList.length ? contacts[i].oldIndex : i}); model()" class="contact-action" title="Edit">
                    <i class="fas fa-edit"></i>
                  </button>
                  <button onclick="deleteProduct(${contacts.length < contactList.length ? contacts[i].oldIndex : i})" class="contact-action delete" title="Delete">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>

     </div>
`;
  }

  //  show the empty
  if (contacts.length === 0) {
    cartona = `
      <div class="col-12">
        <div class="empty-state">
          <div class="empty-icon">
            <i class="fas fa-address-book"></i>
          </div>
          <h3>No contacts found</h3>
          <p>${
            contactList.length === 0
              ? 'Click "Add Contact" to get started'
              : "Try a different search"
          }</p>
        </div>
      </div>
    `;
  }

  document.getElementById("rowData").innerHTML = cartona;

  // function of adding favourite and emergency in rightside
  displaySideLists();
}

function deleteProduct(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure you want to delete basmla? This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#6B7280",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      // save data to localstorage
      localStorage.setItem("contactList", JSON.stringify(contactList));
      displayContact(contactList);
      Swal.fire({
        title: "Deleted!",
        text: "Your contact has been deleted.",
        icon: "success",
        timer: 1000,
        showConfirmButton: false,
      });
    }
  });
}

function search() {
  var searchContact = searchInput.value;

  var filteredContact = [];
  for (var i = 0; i < contactList.length; i++) {
    if (
      contactList[i].fullName
        .toLowerCase()
        .includes(searchContact.toLowerCase()) ||
      contactList[i].emailAddress
        .toLowerCase()
        .includes(searchContact.toLowerCase()) ||
      contactList[i].phoneNumber
        .toLowerCase()
        .includes(searchContact.toLowerCase())
    ) {
      contactList[i].oldIndex = i;
      filteredContact.push(contactList[i]);
    }
  }
  displayContact(filteredContact);
  resetToInputs();
}

var x = 0;
function setData(index) {
  x = index;
  fullNameInput.value = contactList[index].fullName;
  phoneNumberInput.value = contactList[index].phoneNumber;
  emailAddressInput.value = contactList[index].emailAddress;
  addressInput.value = contactList[index].address;
  groupInput.value = contactList[index].group;
  notesInput.value = contactList[index].notes;
  isFavorite.checked = contactList[index].isFavorite;
  isEmergency.checked = contactList[index].isEmergency;

  //  hide add button and show update button
  saveContactBtn.classList.add("d-none");
  updateContactBtn.classList.remove("d-none");
}

function updateData(x) {
  contactList[x].fullName = fullNameInput.value;
  contactList[x].phoneNumber = phoneNumberInput.value;
  contactList[x].emailAddress = emailAddressInput.value;
  contactList[x].address = addressInput.value;
  contactList[x].group = groupInput.value;
  contactList[x].notes = notesInput.value;
  contactList[x].isFavorite = isFavorite.checked;
  contactList[x].isEmergency = isEmergency.checked;
  localStorage.setItem("contactList", JSON.stringify(contactList));
  displayContact(contactList);

  saveContactBtn.classList.remove("d-none");
  updateContactBtn.classList.add("d-none");

  resetToInputs();
  modelHide();

  Swal.fire({
    title: "Updated!",
    text: "You updated the contact!",
    icon: "success",
    timer: 1000,
    showConfirmButton: false,
  });
}
//  show model when update button is clicked
function model() {
  var modalElement = document.getElementById("addContactModal");
  var addContactModal = bootstrap.Modal.getOrCreateInstance(modalElement);
  addContactModal.show();
}
function modelHide() {
  var modalElement = document.getElementById("addContactModal");
  var addContactModal = bootstrap.Modal.getOrCreateInstance(modalElement);
  addContactModal.hide();
}

// addfavorite

function addFavorite(index) {
  contactList[index].isFavorite = !contactList[index].isFavorite;

  localStorage.setItem("contactList", JSON.stringify(contactList));
  displayContact(contactList);
}

function addEmergency(index) {
  contactList[index].isEmergency = !contactList[index].isEmergency;
  localStorage.setItem("contactList", JSON.stringify(contactList));
  displayContact(contactList);
}

// count both favourite and emergency
function count() {
  var favCount = 0;
  var emergencyCount = 0;

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].isFavorite) {
      favCount++;
    }
    if (contactList[i].isEmergency) {
      emergencyCount++;
    }
  }

  favoritesCountInput.textContent = favCount;
  emergencyCountInput.textContent = emergencyCount;
}

function displaySideLists() {
  var favHtml = "";
  var emergencyHtml = "";

  for (var i = 0; i < contactList.length; i++) {
    var card = `
      <div class="sidebar-contact-card">
        <div  class="sidebar-contact-avatar"  style="background: ${contactList[i].color}" >
          ${contactList[i].fullName.slice(0, 1).toUpperCase()}
        </div>
        <div class="sidebar-contact-info">
          <h5>${contactList[i].fullName}</h5>
          <p>${contactList[i].phoneNumber}</p>
        </div>
        <a href="tel:${contactList[i].phoneNumber}" class="sidebar-call-btn favorites-call">
          <i class="fas fa-phone"></i>
        </a>
      </div>
    `;

    if (contactList[i].isFavorite) {
      favHtml += card;
    }
    if (contactList[i].isEmergency) {
      emergencyHtml += card;
    }
  }

  if (favHtml !== "") {
    favoritesList.innerHTML = favHtml;
  } else {
    favoritesList.innerHTML = `<p class="text-muted small">No favorites yet</p>`;
  }

  if (emergencyHtml !== "") {
    emergencyList.innerHTML = emergencyHtml;
  } else {
    emergencyList.innerHTML = `<p class="text-muted small">No emergency contacts yet</p>`;
  }
}

function isProductsValid(regex, productInput) {
  if (regex.test(productInput.value)) {
    productInput.classList.remove("is-invalid");
    productInput.classList.add("is-valid");
    productInput.nextElementSibling.classList.replace("d-block", "d-none");
    return true;
  } else {
    productInput.classList.remove("is-valid");
    productInput.classList.add("is-invalid");
    productInput.nextElementSibling.classList.replace("d-none", "d-block");
    return false;
  }
}
