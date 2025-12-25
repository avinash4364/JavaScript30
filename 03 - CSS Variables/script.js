const spacing = document.getElementById("spacing");
const blurValue = document.getElementById("blur");
const baseColor = document.getElementById("base");

function updateVariables(propertyName, value, suffix) {
    // documentElement returns the html element and setProperty method is set inline styles on html element which can be used to update css variables value set on root element
    document.documentElement.style.setProperty(
        `--${propertyName}`,
        value + suffix
    );
}

spacing.addEventListener("input", (e) => {
    updateVariables(e.target.name, e.target.value, "px");
});

blurValue.addEventListener("input", (e) => {
    updateVariables(e.target.name, e.target.value, "px");
});

baseColor.addEventListener("change", (e) => {
    updateVariables(e.target.name, e.target.value, "");
});
