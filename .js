<DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Add to List</title>
</head>
<body>

  <h2>Enter Product Details</h2>

  <!-- Input Field -->
  <input type="text" id="itemInput" placeholder="Enter product with KG">
  
  <!-- Button to trigger adding -->
  <button onclick="addToList()">Add</button>

  <!-- Where the list items will appear -->
  <h3>Product List:</h3>
  <ul id="itemList"></ul>

  <!-- JavaScript Function -->
  <script>
    function addToList() {
      const input = document.getElementById("itemInput");    // Get the input element
      const value = input.value.trim();                      // Get the text and trim whitespace

      if (value !== "") {                                    // Check if not empty
        const list = document.getElementById("itemList");    // Get the <ul> element
        const li = document.createElement("li");             // Create a new <li>
        li.textContent = value;                              // Set the text of <li>
        list.appendChild(li);                                // Add the <li> to the <ul>
        input.value = "";                                    // Clear the input
      }
    }
  </script>

</body>
</html>
