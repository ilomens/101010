$("#changeBtn").click(function() {
    $("#title").text("новые задачки");
    $("#taskList li:odd").css("background-color", "gray");

    if ($("#taskList li").filter(function() {
    return $(this).text() === "изучить jQuery";
}).length === 0) {
    $("#taskList").append("<li>изучить jQuery</li>");
}
});

$("#name").blur(function() {
    if ($("#name").val() === "") {
        $("#name").css("border", "2px solid red");
    } else {
        $("#name").css("border", "");
    }
});


$("#myForm").submit(function(event) {
    event.preventDefault();
    let name = $("#name").val();
    if (name === "") {
        $("#name").css("border", "2px solid red");
        return;
    }
    $("#result").text("Привет, " + name);
});