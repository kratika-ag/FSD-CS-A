function Book(props) {
  const image = React.createElement("img", {
    src: props.image,
    width: 200,
    height: 200,
    alt: "Book Image"
  });

  const h3 = React.createElement("h3", {}, `Title: ${props.title}`);
  const h4 = React.createElement("h4", {}, `Price: ₹${props.price}/-`);
  const btn = React.createElement("button", {}, "Add to Cart");

  return React.createElement("div", { className: "card" }, image, h3, h4, btn);
}

const books = [
  { image: "download.jpeg", title: "Physics", price: 341 },
  { image: "chem.jpeg", title: "Chemistry", price: 345 },
  { image: "maths.jpeg", title: "Maths", price: 445 }
];

const bookele = books.map(b =>
    React.createElement(Book, {
        image: b.image,
        title: b.title,
        price: b.price
    }, null)
);

const booklist = React.createElement("div", {className:"booklist"},bookele);
const parent = document.getElementById("root");
const root = ReactDOM.createRoot(parent);
root.render(booklist);
