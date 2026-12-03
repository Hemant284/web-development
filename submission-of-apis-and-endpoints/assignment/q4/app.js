(function () {
  const base = "http://localhost:3004";
  const countNodes = ["users", "orders", "products"].map(function (key) {
    return document.getElementById(key);
  });

  // Promise.all requests all three collections concurrently; a failure leaves skeleton values visible.
  Promise.all([
    fetch(`${base}/users`),
    fetch(`${base}/orders`),
    fetch(`${base}/products`)
  ]).then(function (responses) {
    const failed = responses.some(function (response) { return !response.ok; });
    if (failed) throw new Error("One or more dashboard endpoints returned an error.");
    return Promise.all(responses.map(function (response) { return response.json(); }));
  }).then(function (collections) {
    collections.forEach(function (collection, index) {
      countNodes[index].className = "";
      countNodes[index].textContent = collection.length;
    });
  }).catch(function () {
    document.getElementById("warning").textContent = "Some data could not be loaded.";
    countNodes.forEach(function (node) {
      node.className = "";
      node.textContent = "Unavailable";
    });
  });
}());
