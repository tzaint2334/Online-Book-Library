const books = [
{id:1,title:"Pride and Prejudice",author:"Jane Austen",category:"Romance",language:"English",year:1813,rating:4.8,pages:432,color:"9b465d",desc:"A character-driven story exploring love, relationships, identity, and the choices that shape a life."},
{id:2,title:"1984",author:"George Orwell",category:"Fiction",language:"English",year:1949,rating:4.7,pages:328,color:"263238",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:3,title:"The Great Gatsby",author:"F. Scott Fitzgerald",category:"Classic",language:"English",year:1925,rating:4.5,pages:180,color:"183b52",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:4,title:"To Kill a Mockingbird",author:"Harper Lee",category:"Classic",language:"English",year:1960,rating:4.8,pages:281,color:"4c3b2d",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:5,title:"Jane Eyre",author:"Charlotte Brontë",category:"Romance",language:"English",year:1847,rating:4.7,pages:532,color:"593443",desc:"A character-driven story exploring love, relationships, identity, and the choices that shape a life."},
{id:6,title:"The Hobbit",author:"J.R.R. Tolkien",category:"Fantasy",language:"English",year:1937,rating:4.8,pages:310,color:"3d4d2a",desc:"An imaginative journey filled with extraordinary worlds, memorable characters, wonder, and adventure."},
{id:7,title:"The Lord of the Rings",author:"J.R.R. Tolkien",category:"Fantasy",language:"English",year:1954,rating:4.9,pages:1178,color:"35442c",desc:"An imaginative journey filled with extraordinary worlds, memorable characters, wonder, and adventure."},
{id:8,title:"Harry Potter and the Philosopher's Stone",author:"J.K. Rowling",category:"Fantasy",language:"English",year:1997,rating:4.9,pages:309,color:"3c315e",desc:"An imaginative journey filled with extraordinary worlds, memorable characters, wonder, and adventure."},
{id:9,title:"The Alchemist",author:"Paulo Coelho",category:"Fiction",language:"English",year:1988,rating:4.7,pages:208,color:"6b421d",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:10,title:"The Kite Runner",author:"Khaled Hosseini",category:"Fiction",language:"English",year:2003,rating:4.7,pages:371,color:"34535a",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:11,title:"Atomic Habits",author:"James Clear",category:"Self-Help",language:"English",year:2018,rating:4.8,pages:320,color:"7d2336",desc:"A practical and inspiring guide to personal growth, better decisions, discipline, and meaningful progress."},
{id:12,title:"Deep Work",author:"Cal Newport",category:"Productivity",language:"English",year:2016,rating:4.6,pages:304,color:"302b52",desc:"Practical ideas for focus, organization, priorities, and doing meaningful work."},
{id:13,title:"The Psychology of Money",author:"Morgan Housel",category:"Finance",language:"English",year:2020,rating:4.7,pages:256,color:"1d5260",desc:"Practical and timeless perspectives on investing, wealth, risk, markets, and financial behavior."},
{id:14,title:"Rich Dad Poor Dad",author:"Robert Kiyosaki",category:"Business",language:"English",year:1997,rating:4.6,pages:336,color:"51321e",desc:"Ideas and lessons about leadership, strategy, entrepreneurship, money, and building lasting value."},
{id:15,title:"Think and Grow Rich",author:"Napoleon Hill",category:"Self-Help",language:"English",year:1937,rating:4.6,pages:238,color:"63481e",desc:"A practical and inspiring guide to personal growth, better decisions, discipline, and meaningful progress."},
{id:16,title:"The 7 Habits of Highly Effective People",author:"Stephen R. Covey",category:"Self-Help",language:"English",year:1989,rating:4.7,pages:464,color:"234b43",desc:"A practical and inspiring guide to personal growth, better decisions, discipline, and meaningful progress."},
{id:17,title:"Steve Jobs",author:"Walter Isaacson",category:"Biography",language:"English",year:2011,rating:4.5,pages:656,color:"252525",desc:"A detailed life story offering insight into a remarkable person's experiences, work, challenges, and legacy."},
{id:18,title:"Sapiens",author:"Yuval Noah Harari",category:"History",language:"English",year:2011,rating:4.6,pages:443,color:"513d35",desc:"A window into people, events, cultures, and ideas that shaped the world."},
{id:19,title:"A Brief History of Time",author:"Stephen Hawking",category:"Science",language:"English",year:1988,rating:4.5,pages:256,color:"252b55",desc:"Accessible ideas and discoveries that explore nature, the universe, technology, and human understanding."},
{id:20,title:"The Intelligent Investor",author:"Benjamin Graham",category:"Finance",language:"English",year:1949,rating:4.6,pages:640,color:"27483d",desc:"Practical and timeless perspectives on investing, wealth, risk, markets, and financial behavior."},
{id:21,title:"Zero to One",author:"Peter Thiel",category:"Technology",language:"English",year:2014,rating:4.5,pages:224,color:"3e2851",desc:"Ideas about technology, innovation, design, systems, and how digital tools shape modern life."},
{id:22,title:"Clean Code",author:"Robert C. Martin",category:"Programming",language:"English",year:2008,rating:4.7,pages:464,color:"283e35",desc:"Principles and techniques for creating reliable, readable, maintainable, and effective software."},
{id:23,title:"Introduction to Algorithms",author:"Thomas H. Cormen",category:"Programming",language:"English",year:2009,rating:4.7,pages:1312,color:"263c55",desc:"Principles and techniques for creating reliable, readable, maintainable, and effective software."},
{id:24,title:"The Design of Everyday Things",author:"Don Norman",category:"Technology",language:"English",year:1988,rating:4.6,pages:368,color:"5a452d",desc:"Ideas about technology, innovation, design, systems, and how digital tools shape modern life."},
{id:25,title:"The Power of Now",author:"Eckhart Tolle",category:"Philosophy",language:"English",year:1997,rating:4.6,pages:236,color:"31524d",desc:"Questions and reflections about meaning, knowledge, ethics, human nature, and how to live."},
{id:26,title:"Meditations",author:"Marcus Aurelius",category:"Philosophy",language:"English",year:180,rating:4.7,pages:254,color:"443a3a",desc:"Questions and reflections about meaning, knowledge, ethics, human nature, and how to live."},
{id:27,title:"The Little Prince",author:"Antoine de Saint-Exupéry",category:"Children",language:"French",year:1943,rating:4.8,pages:96,color:"2d4b63",desc:"A memorable story designed to spark imagination, curiosity, empathy, and wonder in younger readers."},
{id:28,title:"Don Quixote",author:"Miguel de Cervantes",category:"Classic",language:"Spanish",year:1605,rating:4.5,pages:992,color:"60402b",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:29,title:"One Hundred Years of Solitude",author:"Gabriel García Márquez",category:"Classic",language:"Spanish",year:1967,rating:4.6,pages:417,color:"28555a",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:30,title:"The Shadow of the Wind",author:"Carlos Ruiz Zafón",category:"Mystery",language:"Spanish",year:2001,rating:4.6,pages:487,color:"3a3147",desc:"A suspenseful work built around questions, secrets, investigation, and unexpected discoveries."},
{id:31,title:"The Stranger",author:"Albert Camus",category:"Philosophy",language:"French",year:1942,rating:4.5,pages:123,color:"4b3c35",desc:"Questions and reflections about meaning, knowledge, ethics, human nature, and how to live."},
{id:32,title:"Les Misérables",author:"Victor Hugo",category:"Classic",language:"French",year:1862,rating:4.7,pages:1462,color:"47374a",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:33,title:"The Count of Monte Cristo",author:"Alexandre Dumas",category:"Adventure",language:"French",year:1844,rating:4.8,pages:1276,color:"344b59",desc:"A journey filled with challenges, discovery, courage, and memorable encounters."},
{id:34,title:"Madame Bovary",author:"Gustave Flaubert",category:"Classic",language:"French",year:1857,rating:4.4,pages:329,color:"5b443d",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:35,title:"The Name of the Rose",author:"Umberto Eco",category:"Mystery",language:"Italian",year:1980,rating:4.6,pages:536,color:"403e35",desc:"A suspenseful work built around questions, secrets, investigation, and unexpected discoveries."},
{id:36,title:"The Divine Comedy",author:"Dante Alighieri",category:"Poetry",language:"Italian",year:1320,rating:4.7,pages:798,color:"513a32",desc:"A collection or work of poetic language exploring emotion, imagination, beauty, and the human experience."},
{id:37,title:"The Betrothed",author:"Alessandro Manzoni",category:"Classic",language:"Italian",year:1827,rating:4.5,pages:720,color:"3d4a43",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:38,title:"The Trial",author:"Franz Kafka",category:"Fiction",language:"German",year:1925,rating:4.6,pages:255,color:"3b3f52",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:39,title:"Faust",author:"Johann Wolfgang von Goethe",category:"Classic",language:"German",year:1808,rating:4.6,pages:640,color:"5a4033",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:40,title:"The Metamorphosis",author:"Franz Kafka",category:"Fiction",language:"German",year:1915,rating:4.6,pages:96,color:"4b4d43",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:41,title:"The Master and Margarita",author:"Mikhail Bulgakov",category:"Fantasy",language:"Russian",year:1967,rating:4.8,pages:384,color:"49344e",desc:"An imaginative journey filled with extraordinary worlds, memorable characters, wonder, and adventure."},
{id:42,title:"Crime and Punishment",author:"Fyodor Dostoevsky",category:"Classic",language:"Russian",year:1866,rating:4.8,pages:671,color:"4e3535",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:43,title:"War and Peace",author:"Leo Tolstoy",category:"Classic",language:"Russian",year:1869,rating:4.8,pages:1225,color:"3e493e",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:44,title:"Anna Karenina",author:"Leo Tolstoy",category:"Romance",language:"Russian",year:1878,rating:4.7,pages:864,color:"583b45",desc:"A character-driven story exploring love, relationships, identity, and the choices that shape a life."},
{id:45,title:"The Brothers Karamazov",author:"Fyodor Dostoevsky",category:"Philosophy",language:"Russian",year:1880,rating:4.8,pages:824,color:"383b4b",desc:"Questions and reflections about meaning, knowledge, ethics, human nature, and how to live."},
{id:46,title:"Norwegian Wood",author:"Haruki Murakami",category:"Romance",language:"Japanese",year:1987,rating:4.6,pages:298,color:"3b4f59",desc:"A character-driven story exploring love, relationships, identity, and the choices that shape a life."},
{id:47,title:"Kafka on the Shore",author:"Haruki Murakami",category:"Fantasy",language:"Japanese",year:2002,rating:4.7,pages:505,color:"463d52",desc:"An imaginative journey filled with extraordinary worlds, memorable characters, wonder, and adventure."},
{id:48,title:"Kokoro",author:"Natsume Sōseki",category:"Classic",language:"Japanese",year:1914,rating:4.5,pages:248,color:"4a4538",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:49,title:"The Tale of Genji",author:"Murasaki Shikibu",category:"Classic",language:"Japanese",year:1008,rating:4.6,pages:1090,color:"66434b",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:50,title:"The Vegetarian",author:"Han Kang",category:"Fiction",language:"Korean",year:2007,rating:4.4,pages:188,color:"3c5148",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:51,title:"Pachinko",author:"Min Jin Lee",category:"Fiction",language:"Korean",year:2017,rating:4.7,pages:496,color:"584536",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:52,title:"Please Look After Mom",author:"Shin Kyung-sook",category:"Fiction",language:"Korean",year:2008,rating:4.5,pages:272,color:"4b3d46",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:53,title:"The Three-Body Problem",author:"Liu Cixin",category:"Science Fiction",language:"Chinese",year:2008,rating:4.6,pages:400,color:"30465c",desc:"A speculative story exploring science, technology, future societies, and the possibilities of human progress."},
{id:54,title:"To Live",author:"Yu Hua",category:"Fiction",language:"Chinese",year:1993,rating:4.7,pages:191,color:"5b4139",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:55,title:"Journey to the West",author:"Wu Cheng'en",category:"Fantasy",language:"Chinese",year:1592,rating:4.7,pages:1215,color:"58472d",desc:"An imaginative journey filled with extraordinary worlds, memorable characters, wonder, and adventure."},
{id:56,title:"Dream of the Red Chamber",author:"Cao Xueqin",category:"Classic",language:"Chinese",year:1791,rating:4.7,pages:944,color:"633f4b",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:57,title:"The Prophet",author:"Kahlil Gibran",category:"Poetry",language:"Arabic",year:1923,rating:4.7,pages:128,color:"5a3b55",desc:"A collection or work of poetic language exploring emotion, imagination, beauty, and the human experience."},
{id:58,title:"Season of Migration to the North",author:"Tayeb Salih",category:"Classic",language:"Arabic",year:1966,rating:4.6,pages:169,color:"594334",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:59,title:"Men in the Sun",author:"Ghassan Kanafani",category:"Fiction",language:"Arabic",year:1962,rating:4.5,pages:128,color:"3f4c51",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:60,title:"The Yacoubian Building",author:"Alaa Al Aswany",category:"Fiction",language:"Arabic",year:2002,rating:4.4,pages:304,color:"60483c",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:61,title:"The Conference of the Birds",author:"Attar of Nishapur",category:"Poetry",language:"Persian",year:1177,rating:4.7,pages:300,color:"4c3b54",desc:"A collection or work of poetic language exploring emotion, imagination, beauty, and the human experience."},
{id:62,title:"The Blind Owl",author:"Sadegh Hedayat",category:"Fiction",language:"Persian",year:1937,rating:4.5,pages:144,color:"3d4650",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:63,title:"The Forty Rules of Love",author:"Elif Shafak",category:"Romance",language:"Turkish",year:2009,rating:4.6,pages:368,color:"69404a",desc:"A character-driven story exploring love, relationships, identity, and the choices that shape a life."},
{id:64,title:"My Name Is Red",author:"Orhan Pamuk",category:"Mystery",language:"Turkish",year:1998,rating:4.5,pages:417,color:"4b3d2d",desc:"A suspenseful work built around questions, secrets, investigation, and unexpected discoveries."},
{id:65,title:"The Book of Disquiet",author:"Fernando Pessoa",category:"Philosophy",language:"Portuguese",year:1982,rating:4.5,pages:320,color:"3c4651",desc:"Questions and reflections about meaning, knowledge, ethics, human nature, and how to live."},
{id:66,title:"Blindness",author:"José Saramago",category:"Fiction",language:"Portuguese",year:1995,rating:4.6,pages:326,color:"51413b",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:67,title:"The Home and the World",author:"Rabindranath Tagore",category:"Classic",language:"Bengali",year:1916,rating:4.5,pages:224,color:"5a4638",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:68,title:"Gitanjali",author:"Rabindranath Tagore",category:"Poetry",language:"Bengali",year:1910,rating:4.7,pages:104,color:"4d5360",desc:"A collection or work of poetic language exploring emotion, imagination, beauty, and the human experience."},
{id:69,title:"Godaan",author:"Munshi Premchand",category:"Classic",language:"Hindi",year:1936,rating:4.7,pages:368,color:"654633",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:70,title:"Raag Darbari",author:"Shrilal Shukla",category:"Satire",language:"Hindi",year:1968,rating:4.5,pages:320,color:"4c4840",desc:"A sharp and often humorous look at society, institutions, habits, and human behavior."},
{id:71,title:"Malgudi Days",author:"R.K. Narayan",category:"Fiction",language:"English",year:1943,rating:4.6,pages:256,color:"38514c",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:72,title:"Train to Pakistan",author:"Khushwant Singh",category:"History",language:"English",year:1956,rating:4.6,pages:192,color:"584039",desc:"A window into people, events, cultures, and ideas that shaped the world."},
{id:73,title:"Aag Ka Darya",author:"Qurratulain Hyder",category:"Classic",language:"Urdu",year:1959,rating:4.8,pages:520,color:"5e3d4e",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:74,title:"Raja Gidh",author:"Bano Qudsia",category:"Urdu Literature",language:"Urdu",year:1981,rating:4.7,pages:352,color:"4a4540",desc:"A celebrated Urdu literary work exploring culture, relationships, society, identity, and human experience."},
{id:75,title:"Peer-e-Kamil",author:"Umera Ahmed",category:"Romance",language:"Urdu",year:2004,rating:4.7,pages:520,color:"5a3544",desc:"A character-driven story exploring love, relationships, identity, and the choices that shape a life."},
{id:76,title:"Mushaf",author:"Nimra Ahmed",category:"Fiction",language:"Urdu",year:2011,rating:4.6,pages:480,color:"3f4d55",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:77,title:"The Old Man and the Sea",author:"Ernest Hemingway",category:"Classic",language:"English",year:1952,rating:4.7,pages:127,color:"3d4d43",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:78,title:"Moby-Dick",author:"Herman Melville",category:"Adventure",language:"English",year:1851,rating:4.4,pages:720,color:"3f4752",desc:"A journey filled with challenges, discovery, courage, and memorable encounters."},
{id:79,title:"The Picture of Dorian Gray",author:"Oscar Wilde",category:"Classic",language:"English",year:1890,rating:4.7,pages:254,color:"553d4c",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:80,title:"Dracula",author:"Bram Stoker",category:"Mystery",language:"English",year:1897,rating:4.6,pages:418,color:"472e35",desc:"A suspenseful work built around questions, secrets, investigation, and unexpected discoveries."},
{id:81,title:"Frankenstein",author:"Mary Shelley",category:"Science Fiction",language:"English",year:1818,rating:4.7,pages:280,color:"37494a",desc:"A speculative story exploring science, technology, future societies, and the possibilities of human progress."},
{id:82,title:"The Catcher in the Rye",author:"J.D. Salinger",category:"Fiction",language:"English",year:1951,rating:4.4,pages:277,color:"4c4438",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:83,title:"The Road",author:"Cormac McCarthy",category:"Fiction",language:"English",year:2006,rating:4.5,pages:287,color:"4b3f38",desc:"A compelling work of fiction exploring people, choices, relationships, conflict, and the world around them."},
{id:84,title:"Dune",author:"Frank Herbert",category:"Science Fiction",language:"English",year:1965,rating:4.8,pages:688,color:"62502e",desc:"A speculative story exploring science, technology, future societies, and the possibilities of human progress."},
{id:85,title:"The Martian",author:"Andy Weir",category:"Science Fiction",language:"English",year:2011,rating:4.7,pages:369,color:"394d5a",desc:"A speculative story exploring science, technology, future societies, and the possibilities of human progress."},
{id:86,title:"Educated",author:"Tara Westover",category:"Biography",language:"English",year:2018,rating:4.7,pages:334,color:"4b5540",desc:"A detailed life story offering insight into a remarkable person's experiences, work, challenges, and legacy."},
{id:87,title:"Becoming",author:"Michelle Obama",category:"Biography",language:"English",year:2018,rating:4.8,pages:448,color:"704154",desc:"A detailed life story offering insight into a remarkable person's experiences, work, challenges, and legacy."},
{id:88,title:"Man's Search for Meaning",author:"Viktor E. Frankl",category:"Psychology",language:"English",year:1946,rating:4.8,pages:184,color:"4b4540",desc:"Insights into thought, behavior, decision-making, emotion, and the human mind."},
{id:89,title:"Thinking, Fast and Slow",author:"Daniel Kahneman",category:"Psychology",language:"English",year:2011,rating:4.6,pages:499,color:"3e4c58",desc:"Insights into thought, behavior, decision-making, emotion, and the human mind."},
{id:90,title:"The 48 Laws of Power",author:"Robert Greene",category:"Business",language:"English",year:1998,rating:4.5,pages:452,color:"4c3039",desc:"Ideas and lessons about leadership, strategy, entrepreneurship, money, and building lasting value."},
{id:91,title:"Start with Why",author:"Simon Sinek",category:"Business",language:"English",year:2009,rating:4.6,pages:256,color:"31534c",desc:"Ideas and lessons about leadership, strategy, entrepreneurship, money, and building lasting value."},
{id:92,title:"The Lean Startup",author:"Eric Ries",category:"Business",language:"English",year:2011,rating:4.5,pages:336,color:"4d4734",desc:"Ideas and lessons about leadership, strategy, entrepreneurship, money, and building lasting value."},
{id:93,title:"Can't Hurt Me",author:"David Goggins",category:"Biography",language:"English",year:2018,rating:4.7,pages:364,color:"3b3e46",desc:"A detailed life story offering insight into a remarkable person's experiences, work, challenges, and legacy."},
{id:94,title:"Ikigai",author:"Héctor García",category:"Philosophy",language:"English",year:2016,rating:4.5,pages:208,color:"6a3b4b",desc:"Questions and reflections about meaning, knowledge, ethics, human nature, and how to live."},
{id:95,title:"The Art of War",author:"Sun Tzu",category:"History",language:"English",year:-500,rating:4.6,pages:273,color:"41352a",desc:"A window into people, events, cultures, and ideas that shaped the world."},
{id:96,title:"The Republic",author:"Plato",category:"Philosophy",language:"English",year:-380,rating:4.5,pages:416,color:"4c4637",desc:"Questions and reflections about meaning, knowledge, ethics, human nature, and how to live."},
{id:97,title:"The Iliad",author:"Homer",category:"Classic",language:"Greek",year:-750,rating:4.6,pages:704,color:"4b4038",desc:"A celebrated literary work that continues to influence readers and culture across generations."},
{id:98,title:"The Odyssey",author:"Homer",category:"Adventure",language:"Greek",year:-700,rating:4.7,pages:541,color:"3b4b58",desc:"A journey filled with challenges, discovery, courage, and memorable encounters."},
{id:99,title:"The Epic of Gilgamesh",author:"Anonymous",category:"Classic",language:"Sumerian",year:-1000,rating:4.5,pages:120,color:"5a4938",desc:"A celebrated literary work that continues to influence readers and culture across generations."}
];

const categories = [["📚","Adventure"],["💼","Biography"],["🧠","Business"],["💻","Children"],["🔬","Classic"],["🏛️","Fantasy"],["❤️","Fiction"],["🐉","Finance"],["👤","History"],["💰","Mystery"],["🧭","Philosophy"],["🪶","Poetry"],["🕵️","Productivity"],["🚀","Programming"],["🎯","Psychology"],["🌙","Romance"],["🎨","Satire"],["🧸","Science"],["⚔️","Science Fiction"],["🌍","Self-Help"],["☕","Technology"],["📝","Urdu Literature"]];
const authors = [...new Map(books.map(b=>[b.author,b])).values()].slice(0,6);

let favorites = JSON.parse(localStorage.getItem("zainverseFavorites") || "[]");
let recent = JSON.parse(localStorage.getItem("zainverseRecent") || "[]");
let visibleCount = 20;
let currentCategory = "all";

const $ = id => document.getElementById(id);
const cover = b => `https://placehold.co/500x700/${b.color}/F5EFE5?text=${encodeURIComponent(b.title.replace(/\'/g,"").slice(0,22)+"%0A"+b.language)}`;
const unique = key => [...new Set(books.map(b=>b[key]))].sort();

function setupFilters(){
  unique("category").forEach(v=>$("categoryFilter").insertAdjacentHTML("beforeend",`<option>${v}</option>`));
  unique("language").forEach(v=>$("languageFilter").insertAdjacentHTML("beforeend",`<option>${v}</option>`));
  $("quickCategories").innerHTML = `<button class="pill active" data-cat="all">All</button>` + categories.map(c=>`<button class="pill" data-cat="${c[1]}">${c[1]}</button>`).join("");
  $("categoryGrid").innerHTML = categories.map(c=>`<div class="category-tile" data-cat="${c[1]}"><div class="cat-icon">${c[0]}</div><h3>${c[1]}</h3><span>${books.filter(b=>b.category===c[1]).length} books</span></div>`).join("");
  $("authorsGrid").innerHTML = authors.map(a=>`<div class="author-card"><div class="author-avatar">${a.author.split(" ").map(x=>x[0]).slice(0,2).join("")}</div><h3>${a.author}</h3><p>${books.filter(b=>b.author===a.author).length} books in library</p></div>`).join("");
  $("heroBookCount").textContent = `${books.length}+`;
}

function filteredBooks(){
  const q=$("bookSearch").value.toLowerCase().trim();
  const cat=$("categoryFilter").value;
  const lang=$("languageFilter").value;
  let arr=books.filter(b=>(!q || `${b.title} ${b.author} ${b.category}`.toLowerCase().includes(q))&&(cat==="all"||b.category===cat)&&(lang==="all"||b.language===lang)&&(currentCategory==="all"||b.category===currentCategory));
  const sort=$("sortFilter").value;
  if(sort==="rating") arr.sort((a,b)=>b.rating-a.rating);
  if(sort==="title") arr.sort((a,b)=>a.title.localeCompare(b.title));
  if(sort==="year") arr.sort((a,b)=>b.year-a.year);
  return arr;
}

function renderBooks(){
  const arr=filteredBooks(), visible=arr.slice(0,visibleCount);
  $("resultCount").textContent=`Showing ${visible.length} of ${arr.length} books`;
  $("booksGrid").innerHTML=visible.map(bookCard).join("");
  $("emptyState").classList.toggle("hidden",arr.length>0);
  $("loadMore").classList.toggle("hidden",visible.length>=arr.length);
  updateLibrary();
}

function bookCard(b){
  const saved=favorites.includes(b.id);
  return `<article class="book-card">
    <div class="cover-wrap"><img loading="lazy" src="${cover(b)}" alt="${b.title} book cover"><button class="fav-btn ${saved?"saved":""}" onclick="toggleFavorite(${b.id})">${saved?"♥":"♡"}</button></div>
    <h3 title="${b.title}">${b.title}</h3><p class="author">${b.author}</p>
    <div class="book-meta"><span>${b.category}</span><span class="rating">★ ${b.rating}</span></div>
    <button class="details-btn" onclick="openBook(${b.id})">View Details</button>
  </article>`;
}

function openBook(id){
  const b=books.find(x=>x.id===id); if(!b)return;
  recent=[id,...recent.filter(x=>x!==id)].slice(0,10); localStorage.setItem("zainverseRecent",JSON.stringify(recent));
  $("modalContent").innerHTML=`<div class="modal-book"><img class="modal-cover" src="${cover(b)}" alt="${b.title}">
  <div class="modal-info"><p class="eyebrow">${b.category.toUpperCase()}</p><h2>${b.title}</h2><p class="modal-author">by ${b.author}</p>
  <p class="modal-desc">${b.desc}</p><div class="modal-details"><div>Rating<strong>★ ${b.rating} / 5</strong></div><div>Published<strong>${b.year<0?Math.abs(b.year)+" BCE":b.year}</strong></div><div>Language<strong>${b.language}</strong></div><div>Pages<strong>${b.pages}</strong></div></div>
  <button class="hero-search button-modal" style="margin-top:18px;width:100%;justify-content:center;border:0;color:#fff;background:var(--burg);cursor:pointer" onclick="toggleFavorite(${b.id});openBook(${b.id})">${favorites.includes(b.id)?"♥ Remove from My Library":"♡ Add to My Library"}</button></div></div>`;
  $("bookModal").classList.remove("hidden");
}
function toggleFavorite(id){
  if(favorites.includes(id)){favorites=favorites.filter(x=>x!==id);toast("Removed from My Library");}
  else{favorites.push(id);toast("Added to My Library ♥");}
  localStorage.setItem("zainverseFavorites",JSON.stringify(favorites)); renderBooks();
}
function updateLibrary(){
  $("favCount").textContent=favorites.length;$("recentCount").textContent=recent.length;
  const favBooks=books.filter(b=>favorites.includes(b.id));
  $("favoriteGrid").innerHTML=favBooks.map(bookCard).join("");
  $("noFavorites").classList.toggle("hidden",favBooks.length>0);
}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),1800)}
function applyCategory(cat){
  currentCategory=cat;$("categoryFilter").value=cat==="all"?"all":cat;
  document.querySelectorAll(".pill").forEach(p=>p.classList.toggle("active",p.dataset.cat===cat));
  visibleCount=20; renderBooks(); $("books").scrollIntoView({behavior:"smooth"});
}

$("bookSearch").addEventListener("input",()=>{visibleCount=20;renderBooks()});
$("categoryFilter").addEventListener("change",e=>{currentCategory="all";document.querySelectorAll(".pill").forEach(p=>p.classList.remove("active"));visibleCount=20;renderBooks()});
$("languageFilter").addEventListener("change",renderBooks);$("sortFilter").addEventListener("change",renderBooks);
$("quickCategories").addEventListener("click",e=>{if(e.target.dataset.cat)applyCategory(e.target.dataset.cat)});
$("categoryGrid").addEventListener("click",e=>{const tile=e.target.closest(".category-tile");if(tile)applyCategory(tile.dataset.cat)});
$("loadMore").addEventListener("click",()=>{visibleCount+=10;renderBooks()});
$("heroSearchBtn").addEventListener("click",()=>{$("bookSearch").value=$("heroSearch").value;visibleCount=20;renderBooks();$("books").scrollIntoView({behavior:"smooth"})});
$("heroSearch").addEventListener("keydown",e=>{if(e.key==="Enter")$("heroSearchBtn").click()});
$("closeModal").addEventListener("click",()=>$("bookModal").classList.add("hidden"));
$("bookModal").addEventListener("click",e=>{if(e.target.id==="bookModal")$("bookModal").classList.add("hidden")});
$("themeBtn").addEventListener("click",()=>{document.body.classList.toggle("light");localStorage.setItem("zainverseTheme",document.body.classList.contains("light")?"light":"dark")});
if(localStorage.getItem("zainverseTheme")==="light")document.body.classList.add("light");
$("menuBtn").addEventListener("click",()=>{const n=document.querySelector("nav");n.style.display=n.style.display==="flex"?"none":"flex";n.style.position="absolute";n.style.top="78px";n.style.left="0";n.style.right="0";n.style.padding="20px";n.style.background="var(--panel)";n.style.flexDirection="column";n.style.textAlign="center"});
setupFilters();
$("heroCategoryCount").textContent = `${new Set(books.map(b => b.category)).size}+`;
$("heroAuthorCount").textContent = `${new Set(books.map(b => b.author)).size}+`;
renderBooks();
