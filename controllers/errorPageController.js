exports.errorPageController = (req, res, next) => {
  res.status(404).render("page404", { titleName: "404 page" });
};
