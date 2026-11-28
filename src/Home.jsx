import React, { useRef, useState } from "react";

const Home = () => {
  let x = useRef();
  let y = useRef();
  let z = useRef();

  const [arr, setArr] = useState([
    { id: 1, expenseName: "zoo", price: 300, date: "24-08-26" },
    { id: 2, expenseName: "dinner", price: 100, date: "25-08-26" },
    { id: 3, expenseName: "parking", price: 200, date: "26-08-26" },
    { id: 4, expenseName: "petrol", price: 400, date: "27-08-26" },
    { id: 5, expenseName: "movies", price: 500, date: "28-08-26" },
  ]);

  function handleAddExpense(e) {
    e.preventDefault();

    let obj = {
      id: arr.length + 1,
      expenseName: x.current.value,
      price: y.current.value,
      date: z.current.value,
    };

    console.log(obj);

    setArr([...arr, obj]);

    x.current.value = "";
    y.current.value = "";
    z.current.value = "";
  }

  function handleDelete(obj, i) {
    let copyArr = [...arr];
    copyArr.splice(i, 1);
    setArr(copyArr);
  }

  return (
    <>
      <form>
        <input ref={x} placeholder="enter expense name" type="text" />

        <input ref={y} placeholder="enter price" type="number" />

        <input ref={z} type="date" />

        <button onClick={handleAddExpense}>Add Expense</button>
      </form>

      <table border={3} style={{ margin: "30px auto" }}>
        <thead>
          <tr>
            <th>S.no</th>
            <th>Expense Name</th>
            <th>Price</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {arr.map((val, i) => {
            return (
              <tr key={val.id}>
                <td>{val.id}</td>
                                <td>{val.expenseName}</td>
                <td>{val.price}</td>
                <td>{val.date}</td>
                <td>
                  <button onClick={() => handleDelete(val, i)}>Delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
};

export default Home;

