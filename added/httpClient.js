fetch("http://localhost:3005/test", {
  method: "POST",
  body: JSON.stringify({ name: "Mario" }),
  headers: {
    "content-type": "application/json",
  },
})
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.error("Error:", error));
