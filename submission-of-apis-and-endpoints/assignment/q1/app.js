$(function () {
  let request;
  $("#search").on("input", function () {
    const query = $(this).val().trim();
    if (request) request.abort();
    $("#loading").prop("hidden", false);
    $("#message").removeClass("error").text("");
    request = $.ajax({
      url: "http://localhost:3001/products",
      method: "GET",
      data: { q: query },
      dataType: "json"
    }).done(function (products) {
      const results = $("#results").empty();
      if (products.length === 0) {
        $("#message").text("No products found.");
        return;
      }
      products.forEach(function (product) {
        const card = $("<article>").addClass("card row");
        $("<img>").addClass("product-image").attr({ src: product.image, alt: product.name }).appendTo(card);
        $("<div>").append($("<h2>").text(product.name), $("<p>").text(`$${Number(product.price).toFixed(2)}`)).appendTo(card);
        results.append(card);
      });
    }).fail(function (xhr, status) {
      if (status !== "abort") $("#message").addClass("error").text("Could not load products. Is JSON Server running on port 3001?");
    }).always(function () {
      $("#loading").prop("hidden", true);
    });
  });
  $("#search").trigger("input");
});
