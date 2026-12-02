(function () {
  try {
    var match = document.cookie
      .split("; ")
      .find(function (row) {
        return row.indexOf("stratos-theme=") === 0;
      });
    var saved = match ? match.split("=")[1] : null;
    var theme =
      saved === "light" || saved === "dark"
        ? saved
        : window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark";
    document.documentElement.setAttribute("data-theme", theme);
  } catch {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
