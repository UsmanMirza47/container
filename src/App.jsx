import React, { useState } from "react";

const App = () => {
  const [data, setData] = useState({ address: "" });
  const [loading, setLoading] = useState(false);
  const handleFormSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const url =
      "https://script.google.com/macros/s/AKfycbxNAOOEmB_gUnhSYfTP1FVOlWNcJV8Ta4q_kOj6wMqYiiccrf6FcPSqnBbTl-Ia63ddXQ/exec";

    const formData = new URLSearchParams();
    formData.append("Address", data.address);

    fetch(url, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData.toString(),
    })
      .then(() => {
        setData({
          address: "",
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error:", err);
      });
  };

  return (
    <div className="container mt-5">
      <form className="" onSubmit={handleFormSubmit}>
        <div className="mb-3">
          <input
            type="text"
            required
            placeholder="Enter the details"
            value={data.address}
            onChange={(e) => setData({ address: e.target.value })}
            className="form-control"
            aria-describedby="emailHelp"
          />
        </div>
        <button
          type="submit"
          className="submit-btn btn-primary"
          disabled={loading}
        >
          {loading ? <div className={`loader`}></div> : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default App;
