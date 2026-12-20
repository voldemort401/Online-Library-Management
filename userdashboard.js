const tabLinks = document.querySelectorAll(".nav-link[data-tab]");
const tabPanels = document.querySelectorAll(".tab-panel");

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
                                quest; several chapters introduce a new type of monster or threat as Bilbo progresses through the landscape", genre:"Fantasy",price: 350,Image_File:"assets/TheHobbit.jpg", Quantity:2, avail_quantity:2, BorrowedBy:[],author: "J. R. R. Tolkien"},

    {Title:"Concept Of Physics", Synopsis:"A deep dive into conceptual and differential physics" , genre: "Educational", price: 300,Image_File: "assets/concept-of-physics.webp", Quantity: 16, avail_quantity:16,BorrowedBy:[], author: "HC Verma"},
];

if (! localStorage.getItem("Books")){
    localStorage.setItem("Books", JSON.stringify(defaultBooks));
}
const books = JSON.parse(localStorage.getItem("Books"));
const book_container = document.getElementById("book-container")
const book_template = document.getElementById("books-template");
const borrowed_books_template = document.getElementById("borrowed_books");
const borrowed_book_container = document.getElementById("borrowed_books_container")

const current_user = localStorage.getItem("loggedInAs");
const accounts = JSON.parse(localStorage.getItem("accounts"));

accounts.forEach(user => {
  if (user.username === current_user){
    document.getElementById("current_user_name").textContent = current_user;
    document.getElementById("current_account_type").textContent = user.account_type;
  }
})


books.forEach(books => {
  
    // Populate the Books Avaialbe tab
    const card = book_template.content.cloneNode(true);
    const synopsis = card.querySelector(".synopsis");
    const readmore_button = card.querySelector(".readmore");
    const borrow_button = card.querySelector(".borrow-btn");
    const quantity = card.querySelector(".quantity_left");

    card.querySelector(".title").textContent = books.Title;
    card.querySelector(".synopsis").textContent = books.Synopsis;
    card.querySelector(".book-img").src = books.Image_File;
    card.querySelector(".quantity_left").textContent = `Quantity Left ${books.avail_quantity}`;
    card.querySelector(".genre").textContent = `Genre: ${books.genre}`;
    synopsis.textContent = books.Synopsis;


    // Attach the borrow functionality
    if (books.avail_quantity <= 0){
      borrow_button.classList.add("disabled");
      borrow_button.textContent = "Unavailable";
      borrow_button.classList.add("theme-danger");
    }
    borrow_button.addEventListener("click", () => {
        borrow(books.Title, borrow_button, quantity);
    });

    readmore_button.addEventListener("click", ()=> {
      if (synopsis.classList.contains("expanded")){
        synopsis.classList.remove("expanded");
      }
      else{
        synopsis.classList.add("expanded");
      }
    })

    books.BorrowedBy.forEach(user=>{
      if (current_user === user.username ){
        borrow_button.classList.add("disabled");
        borrow_button.textContent = "Borrowed";
        borrow_button.classList.add("theme-success");
      }
    })

    // Append the card to the container
    book_container.appendChild(card);

    const observer = new ResizeObserver(() => {
      if (synopsis.offsetHeight > 0) {
        const shortened_height = synopsis.offsetHeight;
        synopsis.classList.add("expanded");
        const expanded_height = synopsis.offsetHeight;
        synopsis.classList.remove("expanded");

        if (shortened_height >= expanded_height) {
          readmore_button.style.display = "none";
        }

        observer.disconnect();
      }
    });
    observer.observe(synopsis);
});

function logout(){
  localStorage.setItem("loggedInAs", "");
  window.location.href="index.html";
}

function borrow(title, borrow_button, quantity){
  books.forEach(book => {
    if (book.Title == title){
      const borrowed_data = {username: current_user, borrowed_date: Date.now()}
      book.avail_quantity -= 1;
      book.BorrowedBy.push(borrowed_data);
      quantity.textContent = `Quantity Left: ${book.avail_quantity}`;
      
      
      book.BorrowedBy.forEach(user=>{
      if (current_user === user.username ){
        borrow_button.classList.add("disabled");
        borrow_button.textContent = "Borrowed";
        borrow_button.classList.add("theme-success");
      }
      })
    }
  })

  localStorage.setItem("Books", JSON.stringify(books));
  return;
}

function show_borrowed_books(){
  borrowed_book_container.replaceChildren();
  var _book_count = 1;
  books.forEach(book => {
    // Populate the My accounts tab
    book.BorrowedBy.forEach(entry => {
      if (entry.username === current_user){
        const borrowed_books_tmplate = borrowed_books_template.content.cloneNode(true);
        borrowed_books_tmplate.querySelector("#borrowed_books_sn").textContent = _book_count;
        borrowed_books_tmplate.querySelector("#borrowed_book_name").textContent = book.Title;

        const years =  new Date(entry.borrowed_date).getFullYear();
        const months = new Date(entry.borrowed_date).getMonth()+1; // MONTHS 0-11
        const day    = new Date(entry.borrowed_date).getDate();

        // 1209600000miliseconds ~~ 14 days
        const return_date = entry.borrowed_date+1209600000;
        const remaining = return_date - Date.now();
        

        const return_year =  new Date(return_date).getFullYear();
        const return_month = new Date(return_date).getMonth()+1; // MONTHS 0-11
        const return_day    = new Date(return_date).getDate();

        borrowed_books_tmplate.querySelector("#borrowed_book_date").textContent = `${years}-${months}-${day}`;
        borrowed_books_tmplate.querySelector("#borrowed_book_return_date").textContent = `${return_year}-${return_month}-${return_day}`;

        // if return date has not passed
        if (remaining > 0){
          borrowed_books_tmplate.querySelector("#borrowed_book_fine").textContent = "Rs 0";
          borrowed_books_tmplate.querySelector("#borrowed_book_return_days_rem").textContent = `${new Date(remaining).getDate()}`;
        }        
        else{
          const fine = Math.floor(Math.abs(remaining) / 86400000) * 10;
          borrowed_books_tmplate.querySelector("#borrowed_book_fine").textContent = `Rs ${fine}`;
          borrowed_books_tmplate.querySelector("#borrowed_book_return_days_rem").textContent = `Return ASAP!`;
        }

        borrowed_book_container.appendChild(borrowed_books_tmplate);
        _book_count++;
      }
    })
  })
}

function book_request_submit(){
  if (!localStorage.getItem("BookRequests")){
    const BookRequests=[];
  }
  else{
    const BookRequests = JSON.parse(localStorage.getItem("BookRequests"));
  }

  const book =  {Title: "", synopis:"", genre:"", author:"", publisher:"", requested_by:""};
  book.Title = document.getElementById("bookname").value;
  book.synopis = document.getElementById("bookdetail").value;
  book.genre = document.getElementById("genre-selection").value;
  book.author = document.getElementById("bookauthor").value;
  book.publisher = document.getElementById("bookpub").value;
  book.requestedBy = current_user;
  BookRequests.push(book);
  localStorage.setItem("BookRequests", JSON.stringify(BookRequests));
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

showTab("book-available");