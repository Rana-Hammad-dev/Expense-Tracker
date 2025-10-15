import React, { useState } from 'react'
import './expenseTracker.css'
import { number } from 'mathjs'

const ExpenseTracker = () => {

  const [error, setError] = useState("")
  const [amount, setAmount] = useState("")
  const [description, setDescription] = useState("")
  const [transaction, setTransaction] = useState([])

  function handleSubmition(e) {

    e.preventDefault();

    if (amount === "" || isNaN(amount) || Number(amount) === 0) {
      setError("Amount must not be 0 or empty")
      return;
    }

    setError("");

    const newTransction = {
      id: Date.now(),
      text: description,
      amt: Number(amount)
    }

    setTransaction([newTransction, ...transaction])
    setAmount("")
    setDescription("")
  }

  const income = transaction
    .filter((e) => e.amt > 0)
    .reduce((acc, e) => acc + e.amt, 0)

  const expense = transaction
    .filter((e) => e.amt < 0)
    .reduce((acc, e) => acc + e.amt, 0);

  const balance = income + expense;


  return (
    <div className='expensetracker'>
      <h1>Expense Tracker</h1>
      <div className='main'>
        <div className="left">
          <form onSubmit={handleSubmition}>
            <input type="number" required name="amount" placeholder='Enter Amount' value={amount} onChange={(e) => setAmount(e.target.value)} />
            <input type="text" required name="description" placeholder='Enter Description' value={description} onChange={(e) => setDescription(e.target.value)} />
            <p>{error}</p>
            <button>Add</button>
          </form>
        </div>
        <div className="right">
          <div className="total">
            <h2>Balance:{balance}</h2>
            <h2>Income:{income}</h2>
            <h2>  Expense:{expense}</h2>
          </div>
          <div className="table">
            <h3>History</h3>
            <table border="1" width="100%">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {transaction.map((e) => (
                  <tr key={e.id}>
                    <td>{e.text}</td>
                    <td style={{ color: e.amt < 0 ? "red" : "green" }}>
                      {e.amt}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExpenseTracker
