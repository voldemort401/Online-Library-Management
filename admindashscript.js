const tabLinks = document.querySelectorAll(".nav-link[data-tab]");
const tabPanels = document.querySelectorAll(".tab-panel");

const BookRequests = JSON.parse(localStorage.getItem("BookRequests"));
const defaultBooks=[
    {Title:"The Lord of the rings", Synopsis:"The title refers to the story's main antagonist, the Dark Lord Sauron, who in an earlier age created the One Ring\
        allowing him to rule the other Rings of Power given to men, dwarves, and elves, in his campaign to conquer all of Middle-earth.\
        From homely beginnings in the Shire, a hobbit land reminiscent of the English countryside, the story ranges across Middle-earth,\
        following the quest to destroy the One Ring, seen mainly through the eyes of the hobbits Frodo, Sam, Merry, and Pippin", genre:"Fantasy", price: 500 ,Image_File:"assets/Lordofrings.jpg", Quantity:2, avail_quantity:2, BorrowedBy:[{username:"demo", borrowed_date:0}], author: "J. R. R. Tolkien"},

    {Title:"The Hound of the Baskervilles", Synopsis:"The Hound of the Baskervilles is the third of the four crime novels by British writer \
                                                      Arthur Conan Doyle featuring the detective Sherlock Holmes. Originally serialised in \
                                                      The Strand Magazine from August 1901 to April 1902, it is set largely on Dartmoor, \
                                                      Devon, in England's West Country, and follows Holmes and Watson investigating the legend\
                                                       of a fearsome, diabolical hound of supernatural origin.", genre:"Mystrey",price:500 ,Image_File:"assets/HoundofBaskerville.jpg", Quantity:2, avail_quantity:2, BorrowedBy:[], author: "Arthur Conan Doyle"},

    {Title:"Crime and Punishment", Synopsis:"The protagonist, a destitute former law student named \
                                             Raskolnikov, commits the titular crime on approximately page 75 of 500. On the other hand, \
                                             the rest of the story—the punishment—is like walking a highwire over the Grand Canyon while \
                                             trying to shave with a straight razor.", genre: "Fantasy", Image_File:"assets/CrimeAndPunishment.jpg", price: 500,Quantity:2,avail_quantity:2, BorrowedBy:[], author: "Fyodor Dostevsky"},

    {Title:"The Hobbit", Synopsis:"The Hobbit is set in Middle-earth and follows home-loving Bilbo Baggins, \
                                the titular hobbit who joins the wizard Gandalf and the thirteen dwarves of Thorin's Company on a quest to\
                                reclaim the dwarves' home and treasure from the dragon Smaug. Bilbo's journey takes him from his peaceful\
                                rural surroundings into more sinister territory. The story is told in the form of a picaresque or episodic\
                                quest; several chapters introduce a new type of monster or threat as Bilbo progresses through the landscape", price: 350,Image_File:"assets/TheHobbit.jpg", Quantity:2, avail_quantity:2, BorrowedBy:[],author: "J. R. R. Tolkien"},

    {Title:"Concept Of Physics", Synopsis:"A deep dive into conceptual and differential physics" , genre: "Educational", price: 300,Image_File: "assets/concept-of-physics.webp", Quantity: 16, avail_quantity:2,BorrowedBy:[], author: "HC Verma"},
];

if (! localStorage.getItem("Books")){
    localStorage.setItem("Books", JSON.stringify(defaultBooks));
}
const accounts = JSON.parse(localStorage.getItem("accounts"))
const books = JSON.parse(localStorage.getItem("Books"));
const book_issue_report_container = document.getElementById("book_issue_report_container");
const book_issue_report_template = document.getElementById("book_issue_report_template");

book_issue_report_container.replaceChildren();
var _book_count = 1;
books.forEach(book => {
  book.BorrowedBy.forEach(entry => {
      const book_issue_report = book_issue_report_template.content.cloneNode(true);
      book_issue_report.querySelector("#sn").textContent = _book_count;
      book_issue_report.querySelector("#borrowed_book_title").textContent = book.Title;

      const years =  new Date(entry.borrowed_date).getFullYear();
      const months = new Date(entry.borrowed_date).getMonth()+1; // MONTHS 0-11
      const day    = new Date(entry.borrowed_date).getDate();

        // 1209600000miliseconds ~~ 14 days
      const return_date = entry.borrowed_date+1209600000;
      const remaining = return_date - Date.now();
        

      const return_year =  new Date(return_date).getFullYear();
      const return_month = new Date(return_date).getMonth()+1; // MONTHS 0-11
      const return_day    = new Date(return_date).getDate();

      book_issue_report.querySelector("#borrowed_book_date").textContent = `${years}-${months}-${day}`;
      book_issue_report.querySelector("#return_book_date").textContent = `${return_year}-${return_month}-${return_day}`;
      // if return date has not passed
      if (remaining > 0){
        book_issue_report.querySelector("#book_fine").textContent = "Rs 0";
      }        
      else{
        const fine = Math.floor(Math.abs(remaining) / 86400000) * 10;
        book_issue_report.querySelector("#book_fine").textContent = `Rs ${fine}`;
      }

      accounts.forEach(account => {
        if (account.username === entry.username){
          book_issue_report.querySelector("#account_type").textContent = account.account_type;
          book_issue_report.querySelector("#borrowed_user").textContent = entry.username;
        }
      })
      
      book_issue_report_container.appendChild(book_issue_report);
      _book_count++;
    })
  })

function student_report(){
  const student_report_template = document.getElementById("student_report_template");
  const student_report_container = document.getElementById("student_report_container");

  student_report_container.replaceChildren();
  let sn = 1;
  accounts.forEach(account =>{
    const _student_report = student_report_template.content.cloneNode(true);

    _student_report.querySelector("#username").textContent = account.username;
    _student_report.querySelector("#account_type").textContent = account.account_type;
    _student_report.querySelector("#email").textContent = account.mail;
    _student_report.querySelector("#sn").textContent = sn;
    sn++;

    _student_report.querySelector("#delete").addEventListener("click", ()=>{
      deleteAccount(account.username);
    })
    
    student_report_container.appendChild(_student_report);
  })

  
}

function book_requests(){
  const book_request_container = document.getElementById("book_request_container");
  const book_request_template  = document.getElementById("book_request_template");
  const book_requests          = JSON.parse(localStorage.getItem("BookRequests"));
  book_request_container.replaceChildren();
  let sn = 1;
  book_requests.forEach(book_req => {
    const _book_request = book_request_template.content.cloneNode(true);
    _book_request.querySelector("#book_request_username").textContent = book_req.requested_by;
    _book_request.querySelector("#book_request_title").textContent = book_req.Title;
    
    books.forEach(book =>{
        if (book.Title === book_req.Title){
          _book_request.querySelector("#book_request_approve").classList.add("disabled");
          _book_request.querySelector("#book_request_approve").classList.add("theme-success");
          _book_request.querySelector("#book_request_approve").textContent = "Approved!";
        }
   
    })

    accounts.forEach(account => {
      if (account.username === book_req.requested_by){
        _book_request.querySelector("#book_request_acctype").textContent = account.account_type;
      }
    })

    book_request_container.appendChild(_book_request);
  })

}

function deleteAccount(account_to_delete){
  var index = 0;
  accounts.forEach(account =>{
    if (account.username === account_to_delete){
      accounts.splice(index,1);
      localStorage.setItem("accounts", JSON.stringify(accounts));
    }
    index++;
  })
}

function issue_book(){
  const select_book  = document.getElementById("book_to_issue");
  const users        = document.getElementById("book_issue_tab_users");
  const submit_btn   = document.getElementById("book_issue_tab_submit_btn");
  
  books.forEach(book => {
    select_book.add(new Option(book.Title, book.Title));
  })

  accounts.forEach(account => {
    users.add(new Option(account.username, account.username));
  })

  submit_btn.addEventListener("click", () => {
    books.forEach(book =>{
      if (book.Title === select_book.value){
        book.avail_quantity -= 1;
        if (book.avail_quantity <= 0){
          submit_btn.add("theme-danger");
          submit_btn.add("animation-pop");
        }
        else{
          const borrowed_by = {username: users.value, borrowed_date: Date.now()};
          book.BorrowedBy.push(borrowed_by);
          localStorage.setItem("Books", JSON.stringify(books));
          submit_btn.classList.add("theme-success");
          submit_btn.classList.add("animation-pop");
        }

      }
    }) 
  })
}

function book_report(){
  const book_report_template = document.getElementById("book_report_template");
  const book_report_container = document.getElementById("book_report_container");
  book_report_container.replaceChildren();
  let sn = 1;
  books.forEach(book => {
    const _book_report = book_report_template.content.cloneNode(true);
    _book_report.querySelector("#sn").textContent = sn;
    _book_report.querySelector("#book_report_name").textContent = book.Title;
    _book_report.querySelector("#book_report_price").textContent = `Rs ${book.price}`;
    _book_report.querySelector("#book_report_quantity").textContent = book.Quantity;
    _book_report.querySelector("#book_report_available").textContent = book.avail_quantity;
    _book_report.querySelector("#book_report_rent").textContent = `Rs ${book.price * 10/100}`
    
    book_report_container.appendChild(_book_report);
    sn++;
  })
}

function addanewBook(){
  const book_name = document.getElementById("new_book_bookname").value;
  const book_synopsis = document.getElementById("new_book_bookdetail").value;
  const book_author   = document.getElementById("new_book_bookauthor").value;
  const book_genre    = document.getElementById("new_book_genre_selection").value;
  const book_price    = document.getElementById("new_book_bookprice").value;
  const book_quantity = document.getElementById("new_book_bookquantity").value;
  const book_image    = document.getElementById("new_book_bookphoto");
  const addbutton     = document.getElementById("addBook");
  const filename      = "";

  book_image.addEventListener("change", ()=> {
    if (this.files && this.files.length > 0){
      filename = this.files[0].name;
    }
  })
  
  if (filename != ""){
    const book = {Title: book_name, Synopsis: book_synopsis, genre: book_genre, price:book_price, Image_File:`assets/${filename}`, Quantity: book_quantity, avail_quantity: book_quantity, BorrowedBy:[], author: book_author};
    addbutton.addEventListener("click", () => {
      books.forEach(_book => {
        if (_book.Title === book.Title){
          addbutton.classList.add("theme-danger");
          addbutton.classList.add("disabled");
          addbutton.textContent = "Book Already Exists!";
          return;
        }
      })

      addbutton.classList.add("theme-success");
      addbutton.classList.add("disabled");
      addbutton.classList.add("animation-pop");
      addbutton.textContent = "Book Added!";
      books.push(book);
      localStorage.setItem("Books", JSON.stringify(books));  
      return;
    })
  }
  return;
}

function showTab(tabName) {
  const selectedPanel = document.querySelector(`.tab-panel.${tabName}`);

  if (!selectedPanel) {
    return;
  }

  tabPanels.forEach((panel) => {
    panel.style.display = panel === selectedPanel ? "block" : "none";
  });

  tabLinks.forEach((link) => {
    const isActive = link.dataset.tab === tabName;
    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

tabLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showTab(link.dataset.tab);
  });
});

showTab("book-issue-report");
