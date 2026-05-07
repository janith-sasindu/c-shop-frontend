export default function ProductCard(props) {
  // firts latter of the function must be capital letter
  return (
    <div>
      <h1>{props.name}</h1>
      <img src="https://picsum.photos/id/1/200/300" alt="" />
      <p>Price : LKR {props.price}</p>
    </div>
  );
}
