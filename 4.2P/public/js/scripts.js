const addCards = (items) => {
    $("#card-section").empty();

    items.forEach((item) => {
        const card = `
            <div class="col s12 m4 center-align">
                <div class="card medium">
                    <div class="card-image waves-effect waves-block waves-light">
                        <img class="activator" src="${item.imageUrl}">
                    </div>
                    <div class="card-content">
                        <span class="card-title activator grey-text text-darken-4">
                            ${item.recipeName}<i class="material-icons right">more_vert</i>
                        </span>
                        <p>
                            <a href="#">${item.linkText}</a>
                            <a href="#!" class="delete-recipe right" data-id="${item._id}">
                                <i class="material-icons">delete</i>
                            </a>
                        </p>
                    </div>
                    <div class="card-reveal">
                        <span class="card-title grey-text text-darken-4">
                            ${item.recipeName}<i class="material-icons right">close</i>
                        </span>
                        <p class="card-text">${item.summary}</p>
                        <p class="card-meta">Cook time: ${item.cookTime} mins · Serves ${item.servings}</p>
                    </div>
                </div>
            </div>`;
        $("#card-section").append(card);
    });
};

// GET all recipes from the database
const getRecipes = () => {
    $.get("/api/recipes", (response) => {
        if (response.statusCode === 200) {
            addCards(response.data);
        }
    });
};

// POST the form data and save a new recipe
const submitForm = () => {
    let formData = {};
    formData.recipeName = $("#recipe_name").val();
    formData.cookTime = $("#cook_time").val();
    formData.servings = $("#servings").val();
    formData.imageUrl = $("#image_url").val();
    formData.summary = $("#recipe_summary").val();

    $.ajax({
        url: "/api/recipes",
        type: "POST",
        contentType: "application/json",
        data: JSON.stringify(formData),
        success: () => {
            M.toast({ html: "Recipe saved!" });
            $("#recipe-form")[0].reset();
            $(".modal").modal("close");
            getRecipes();
        },
        error: (xhr) => {
            const message = xhr.responseJSON ? xhr.responseJSON.message : "Something went wrong";
            M.toast({ html: message });
        }
    });
};

// DELETE a recipe by id
const deleteRecipe = (id) => {
    if (!confirm("Delete this recipe?")) return;

    $.ajax({
        url: "/api/recipes/" + id,
        type: "DELETE",
        success: () => {
            M.toast({ html: "Recipe deleted" });
            getRecipes();
        }
    });
};

$(document).ready(function () {
    $(".materialboxed").materialbox();
    $(".modal").modal();
    $("#formSubmit").click(() => {
        submitForm();
    });
    $("#card-section").on("click", ".delete-recipe", function () {
        deleteRecipe($(this).data("id"));
    });
    getRecipes();
});
